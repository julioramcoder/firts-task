import { useState, type ComponentType } from "react";
import "./App.css";
import SmartCounter from "./exercises/SmartCounter";
import RegisterForm from "./exercises/RegisterForm";
import UserSearch from "./exercises/UserSearch";
import TodoApp from "./exercises/TodoApp";
import UserList from "./exercises/UserList";
import Timer from "./exercises/Timer";
import ShoppingCart from "./exercises/ShoppingCart";
import ProductFilter from "./exercises/ProductFilter";
import FocusInput from "./exercises/FocusInput";
import TaskReducer from "./exercises/TaskReducer";
import ThemeContextApp from "./exercises/ThemeContextApp";
import AuthContextApp from "./exercises/AuthContextApp";
import ContactForm from "./exercises/ContactForm";
import UserDashboard from "./exercises/UserDashboard";

type ExerciseId =
  | "counter"
  | "register"
  | "search"
  | "todos"
  | "users-api"
  | "timer"
  | "cart"
  | "products"
  | "focus"
  | "tasks-reducer"
  | "theme"
  | "auth"
  | "contact"
  | "dashboard";

type Item = { id: ExerciseId; label: string; Component: ComponentType };

const EXERCISES: Item[] = [
  { id: "counter", label: "1. Contador", Component: SmartCounter },
  { id: "register", label: "2. Registro", Component: RegisterForm },
  { id: "search", label: "3. Buscador usuarios", Component: UserSearch },
  { id: "todos", label: "4. Tareas + storage", Component: TodoApp },
  { id: "users-api", label: "5. Lista API", Component: UserList },
  { id: "timer", label: "6. Temporizador", Component: Timer },
  { id: "cart", label: "7. Carrito", Component: ShoppingCart },
  { id: "products", label: "8. Filtro productos", Component: ProductFilter },
  { id: "focus", label: "9. Foco input", Component: FocusInput },
  { id: "tasks-reducer", label: "10. Tareas reducer", Component: TaskReducer },
  { id: "theme", label: "11. Tema context", Component: ThemeContextApp },
  { id: "auth", label: "12. Auth context", Component: AuthContextApp },
  { id: "contact", label: "13. useForm", Component: ContactForm },
  { id: "dashboard", label: "14. Dashboard", Component: UserDashboard },
];

function App() {
  const [active, setActive] = useState<ExerciseId>("counter");
  const current = EXERCISES.find((e) => e.id === active)!;
  const { Component } = current;

  return (
    <div className="exercise-app">
      <nav className="exercise-nav" aria-label="Ejercicios">
        {EXERCISES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={item.id === active ? "is-active" : ""}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <main className="exercise-main">
        <Component />
      </main>
    </div>
  );
}

export default App;
