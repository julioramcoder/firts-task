import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type FormEvent,
} from "react";

type AuthCtx = {
  userName: string | null;
  login: (name: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthCtx | null>(null);

function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro del proveedor.");
  return ctx;
}

function LoginScreen() {
  const { login } = useAuth();
  const [name, setName] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    login(trimmed);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Iniciar sesión</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tu nombre"
      />
      <button type="submit">Entrar</button>
    </form>
  );
}

function ProfileHeader() {
  const { userName } = useAuth();
  return <p>Usuario: {userName}</p>;
}

function LogoutBar() {
  const { logout } = useAuth();
  return (
    <button type="button" onClick={logout}>
      Cerrar sesión
    </button>
  );
}

function ProfileScreen() {
  return (
    <div>
      <h2>Perfil</h2>
      <ProfileHeader />
      <LogoutBar />
    </div>
  );
}

function AuthContextApp() {
  const [userName, setUserName] = useState<string | null>(null);

  const login = useCallback((name: string) => {
    setUserName(name);
  }, []);

  const logout = useCallback(() => {
    setUserName(null);
  }, []);

  const value = useMemo(
    () => ({ userName, login, logout }),
    [userName, login, logout],
  );

  return (
    <AuthContext.Provider value={value}>
      <section>
        <h1>Autenticación simulada</h1>
        {userName ? <ProfileScreen /> : <LoginScreen />}
      </section>
    </AuthContext.Provider>
  );
}

export default AuthContextApp;
