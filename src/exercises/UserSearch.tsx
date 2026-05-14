import { useState, useEffect } from "react";

const USERS = [
  { id: 1, name: "Ana", role: "Frontend" },
  { id: 2, name: "Luis", role: "Backend" },
  { id: 3, name: "María", role: "Frontend" },
  { id: 4, name: "Carlos", role: "DevOps" },
];

function UserSearch() {
  const [nameQuery, setNameQuery] = useState("");
  const [roleQuery, setRoleQuery] = useState("");

  const byName = nameQuery.trim().toLowerCase();
  const byRole = roleQuery.trim().toLowerCase();
  const filtered = USERS.filter((u) => {
    const nameOk = byName === "" || u.name.toLowerCase().includes(byName);
    const roleOk = byRole === "" || u.role.toLowerCase().includes(byRole);
    return nameOk && roleOk;
  });

  useEffect(() => {
    const n = filtered.length;
    const title =
      n === 1 ? "1 usuario encontrado" : `${n} usuarios encontrados`;
    document.title = title;
    return () => {
      document.title = "react-hook-practice";
    };
  }, [filtered.length]);

  return (
    <section>
      <h1>Buscador de usuarios</h1>
      <div>
        <label htmlFor="user-search-name">Buscar por nombre</label>
        <input
          id="user-search-name"
          type="search"
          value={nameQuery}
          onChange={(e) => setNameQuery(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="user-search-role">Buscar por rol</label>
        <input
          id="user-search-role"
          type="search"
          value={roleQuery}
          onChange={(e) => setRoleQuery(e.target.value)}
        />
      </div>
      {filtered.length === 0 ? (
        <p>No hay usuarios que coincidan.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filtered.map((u) => (
            <li key={u.id}>
              <strong>{u.name}</strong> — {u.role}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default UserSearch;
