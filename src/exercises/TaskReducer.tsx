import { useReducer, useState, type FormEvent } from "react";

type Task = { id: string; title: string; completed: boolean };

type Action =
  | { type: "ADD_TASK"; title: string }
  | { type: "TOGGLE_TASK"; id: string }
  | { type: "EDIT_TASK"; id: string; title: string }
  | { type: "DELETE_TASK"; id: string }
  | { type: "CLEAR_COMPLETED" };

function taskReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD_TASK": {
      const title = action.title.trim();
      if (!title) return state;
      return [
        ...state,
        { id: crypto.randomUUID(), title, completed: false },
      ];
    }
    case "TOGGLE_TASK":
      return state.map((t) =>
        t.id === action.id ? { ...t, completed: !t.completed } : t,
      );
    case "EDIT_TASK": {
      const title = action.title.trim();
      if (!title) return state;
      return state.map((t) =>
        t.id === action.id ? { ...t, title } : t,
      );
    }
    case "DELETE_TASK":
      return state.filter((t) => t.id !== action.id);
    case "CLEAR_COMPLETED":
      return state.filter((t) => !t.completed);
  }
}

function TaskReducer() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");

  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    dispatch({ type: "ADD_TASK", title: newTitle });
    setNewTitle("");
  }

  return (
    <section>
      <h1>Tareas con useReducer</h1>
      <form onSubmit={add}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button type="submit">Agregar</button>
      </form>
      <button
        type="button"
        onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}
      >
        Borrar completadas
      </button>
      <ul style={{ listStyle: "none", padding: 0, textAlign: "left" }}>
        {tasks.map((t) => (
          <li key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() =>
                  dispatch({ type: "TOGGLE_TASK", id: t.id })
                }
              />
            </label>
            {editingId === t.id ? (
              <>
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => {
                    dispatch({
                      type: "EDIT_TASK",
                      id: t.id,
                      title: editValue,
                    });
                    setEditingId(null);
                  }}
                >
                  Guardar
                </button>
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                >
                  Cancelar
                </button>
              </>
            ) : (
              <>
                <span>{t.title}</span>
                <button
                  type="button"
                  onClick={() => {
                    setEditValue(t.title);
                    setEditingId(t.id);
                  }}
                >
                  Editar
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => dispatch({ type: "DELETE_TASK", id: t.id })}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TaskReducer;
