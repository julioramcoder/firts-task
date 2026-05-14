import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type Theme = "light" | "dark";

type ThemeCtx = { theme: Theme; toggle: () => void };

const ThemeContext = createContext<ThemeCtx | null>(null);

function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme debe usarse dentro del proveedor.");
  return ctx;
}

function ThemeBanner() {
  const { theme } = useTheme();
  return (
    <p>
      Tema actual: <strong>{theme === "light" ? "Claro" : "Oscuro"}</strong>
    </p>
  );
}

function ThemeCard() {
  const { theme } = useTheme();
  const style =
    theme === "light"
      ? { background: "#f4f3ec", color: "#08060d", padding: 12 }
      : { background: "#2e303a", color: "#f3f4f6", padding: 12 };
  return <div style={style}>Tarjeta que sigue el tema.</div>;
}

function ThemeToolbar() {
  const { theme, toggle } = useTheme();
  return (
    <button type="button" onClick={toggle}>
      Cambiar a tema {theme === "light" ? "oscuro" : "claro"}
    </button>
  );
}

function ThemeContextApp() {
  const [theme, setTheme] = useState<Theme>("light");

  const toggle = useCallback(() => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);

  const pageStyle =
    theme === "light"
      ? { background: "#fff", color: "#08060d", padding: 16 }
      : { background: "#16171d", color: "#e5e7eb", padding: 16 };

  return (
    <ThemeContext.Provider value={value}>
      <section style={pageStyle}>
        <h1>Tema con Context</h1>
        <ThemeBanner />
        <ThemeToolbar />
        <ThemeCard />
      </section>
    </ThemeContext.Provider>
  );
}

export default ThemeContextApp;
