import { useEffect, useMemo, useState, type FormEvent } from "react";

const STORAGE_KEY = "todo-app-tasks";

type Task = { id: string; title: string; completed: boolean };

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t): t is Task =>
        t &&
        typeof t === "object" &&
        typeof (t as Task).id === "string" &&
        typeof (t as Task).title === "string" &&
        typeof (t as Task).completed === "boolean",
    );
  } catch {
    return [];
  }
}

function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "completed">(
    "all",
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const visible = useMemo(() => {
    if (filter === "pending") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  function addTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: trimmed, completed: false },
    ]);
    setTitle("");
  }

  function toggle(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    );
  }

  function remove(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <section>
      <h1>Lista de tareas</h1>
      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button type="submit">Agregar</button>
      </form>
      <div>
        <button
          type="button"
          onClick={() => setFilter("all")}
          disabled={filter === "all"}
        >
          Todas
        </button>
        <button
          type="button"
          onClick={() => setFilter("pending")}
          disabled={filter === "pending"}
        >
          Pendientes
        </button>
        <button
          type="button"
          onClick={() => setFilter("completed")}
          disabled={filter === "completed"}
        >
          Completadas
        </button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {visible.map((t) => (
          <li key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggle(t.id)}
              />
              {t.title}
            </label>
            <button type="button" onClick={() => remove(t.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TodoApp;
