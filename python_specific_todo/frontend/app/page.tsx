"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

import {
  createTodo,
  deleteTodo,
  fetchTodos,
  Todo,
  updateTodo,
} from "@/lib/api";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load todos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setSubmitting(true);
    setError(null);
    try {
      const created = await createTodo(trimmed);
      setTodos((prev) => [created, ...prev]);
      setTitle("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add todo");
    } finally {
      setSubmitting(false);
    }
  }

  async function toggle(todo: Todo) {
    setError(null);
    try {
      const updated = await updateTodo(todo.id, { completed: !todo.completed });
      setTodos((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update todo");
    }
  }

  async function remove(id: number) {
    setError(null);
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete todo");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <main className="mx-auto flex max-w-lg flex-col gap-6 px-4 py-12">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight">Todos</h1>
          <p className="mt-1 text-sm text-zinc-600">
            Simple list backed by FastAPI and PostgreSQL.
          </p>
        </header>

        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs doing?"
            className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none ring-zinc-400 focus:ring-2"
            disabled={submitting}
          />
          <button
            type="submit"
            disabled={submitting || !title.trim()}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            Add
          </button>
        </form>

        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-sm text-zinc-500">Loading…</p>
        ) : todos.length === 0 ? (
          <p className="text-sm text-zinc-500">No todos yet. Add one above.</p>
        ) : (
          <ul className="divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 px-3 py-3 text-sm"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => void toggle(todo)}
                  className="h-4 w-4 rounded border-zinc-300"
                  aria-label={`Mark "${todo.title}" complete`}
                />
                <span
                  className={`flex-1 ${
                    todo.completed ? "text-zinc-400 line-through" : ""
                  }`}
                >
                  {todo.title}
                </span>
                <button
                  type="button"
                  onClick={() => void remove(todo.id)}
                  className="text-zinc-500 hover:text-red-600"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
