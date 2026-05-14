import { useEffect, useState } from "react";

type ApiUser = {
  id: number;
  name: string;
  email: string;
  address: { city: string };
};

function UserList() {
  const [users, setUsers] = useState<ApiUser[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar usuarios");
        return res.json() as Promise<ApiUser[]>;
      })
      .then((data) => {
        if (!cancelled) setUsers(data);
      })
      .catch(() => {
        if (!cancelled) setError("Error al cargar usuarios");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p>Cargando usuarios...</p>;
  if (error) return <p>{error}</p>;
  if (!users) return null;

  return (
    <section>
      <h1>Usuarios (API)</h1>
      <ul style={{ listStyle: "none", padding: 0, textAlign: "left" }}>
        {users.map((u) => (
          <li key={u.id}>
            <strong>{u.name}</strong> — {u.email} — {u.address.city}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default UserList;
