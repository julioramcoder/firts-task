import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "user-dashboard-users";

export type DashUser = {
  id: number;
  name: string;
  email: string;
  role: string;
  active: boolean;
};

const SEED: DashUser[] = [
  {
    id: 1,
    name: "Ana Pérez",
    email: "ana@email.com",
    role: "admin",
    active: true,
  },
  {
    id: 2,
    name: "Luis Gómez",
    email: "luis@email.com",
    role: "user",
    active: true,
  },
  {
    id: 3,
    name: "María Ruiz",
    email: "maria@email.com",
    role: "admin",
    active: false,
  },
];

function loadUsers(): DashUser[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return SEED;
    return parsed as DashUser[];
  } catch {
    return SEED;
  }
}

type Stats = {
  total: number;
  active: number;
  inactive: number;
  admins: number;
};

function UserStats({ stats }: { stats: Stats }) {
  return (
    <ul style={{ textAlign: "left" }}>
      <li>Total: {stats.total}</li>
      <li>Activos: {stats.active}</li>
      <li>Inactivos: {stats.inactive}</li>
      <li>Administradores: {stats.admins}</li>
    </ul>
  );
}

type FiltersProps = {
  search: string;
  onSearchChange: (v: string) => void;
  role: string;
  onRoleChange: (v: string) => void;
  activeFilter: "all" | "active" | "inactive";
  onActiveFilterChange: (v: "all" | "active" | "inactive") => void;
  roles: string[];
};

function UserFilters({
  search,
  onSearchChange,
  role,
  onRoleChange,
  activeFilter,
  onActiveFilterChange,
  roles,
}: FiltersProps) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
      <label>
        Buscar (nombre o correo)
        <input
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>
      <label>
        Rol
        <select value={role} onChange={(e) => onRoleChange(e.target.value)}>
          {roles.map((r) => (
            <option key={r} value={r}>
              {r === "all" ? "Todos" : r}
            </option>
          ))}
        </select>
      </label>
      <label>
        Estado
        <select
          value={activeFilter}
          onChange={(e) =>
            onActiveFilterChange(e.target.value as "all" | "active" | "inactive")
          }
        >
          <option value="all">Todos</option>
          <option value="active">Activos</option>
          <option value="inactive">Inactivos</option>
        </select>
      </label>
    </div>
  );
}

type TableProps = {
  users: DashUser[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function UserTable({ users, onToggle, onDelete }: TableProps) {
  if (users.length === 0) return <p>No hay usuarios con estos filtros.</p>;
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Rol</th>
          <th>Activo</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.role}</td>
            <td>
              <button type="button" onClick={() => onToggle(u.id)}>
                {u.active ? "Desactivar" : "Activar"}
              </button>
            </td>
            <td>
              <button type="button" onClick={() => onDelete(u.id)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function UserDashboard() {
  const [users, setUsers] = useState<DashUser[]>(() => loadUsers());
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [activeFilter, setActiveFilter] = useState<
    "all" | "active" | "inactive"
  >("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  const roles = useMemo(() => {
    const set = new Set(users.map((u) => u.role));
    return ["all", ...Array.from(set)];
  }, [users]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchText =
        q === "" ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);
      const matchRole = role === "all" || u.role === role;
      const matchActive =
        activeFilter === "all" ||
        (activeFilter === "active" ? u.active : !u.active);
      return matchText && matchRole && matchActive;
    });
  }, [users, search, role, activeFilter]);

  const stats = useMemo<Stats>(() => {
    const total = users.length;
    const active = users.filter((u) => u.active).length;
    const inactive = total - active;
    const admins = users.filter((u) => u.role === "admin").length;
    return { total, active, inactive, admins };
  }, [users]);

  function toggleActive(id: number) {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, active: !u.active } : u,
      ),
    );
  }

  function removeUser(id: number) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  return (
    <section style={{ textAlign: "left" }}>
      <h1>Dashboard de usuarios</h1>
      <h2>Estadísticas</h2>
      <UserStats stats={stats} />
      <h2>Filtros</h2>
      <UserFilters
        search={search}
        onSearchChange={setSearch}
        role={role}
        onRoleChange={setRole}
        activeFilter={activeFilter}
        onActiveFilterChange={setActiveFilter}
        roles={roles}
      />
      <h2>Listado</h2>
      <UserTable
        users={filtered}
        onToggle={toggleActive}
        onDelete={removeUser}
      />
    </section>
  );
}

export default UserDashboard;
