import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};

const PRODUCTS: Product[] = [
  { id: 1, name: "Laptop", category: "Tecnología", price: 2500, stock: 5 },
  { id: 2, name: "Auriculares", category: "Tecnología", price: 80, stock: 0 },
  { id: 3, name: "Escritorio", category: "Oficina", price: 320, stock: 12 },
  { id: 4, name: "Silla", category: "Oficina", price: 190, stock: 3 },
  { id: 5, name: "Monitor", category: "Tecnología", price: 410, stock: 0 },
];

function ProductFilter() {
  const [nameQuery, setNameQuery] = useState("");
  const [category, setCategory] = useState<string>("todas");
  const [sort, setSort] = useState<"asc" | "desc">("asc");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const categories = useMemo(() => {
    const set = new Set(PRODUCTS.map((p) => p.category));
    return ["todas", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    const q = nameQuery.trim().toLowerCase();
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
    if (category !== "todas")
      list = list.filter((p) => p.category === category);
    if (onlyInStock) list = list.filter((p) => p.stock > 0);
    list.sort((a, b) =>
      sort === "asc" ? a.price - b.price : b.price - a.price,
    );
    return list;
  }, [nameQuery, category, sort, onlyInStock]);

  return (
    <section>
      <h1>Filtro de productos</h1>
      <div>
        <label htmlFor="pf-name">Nombre</label>
        <input
          id="pf-name"
          type="search"
          value={nameQuery}
          onChange={(e) => setNameQuery(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="pf-cat">Categoría</label>
        <select
          id="pf-cat"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "todas" ? "Todas" : c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="pf-sort">Orden por precio</label>
        <select
          id="pf-sort"
          value={sort}
          onChange={(e) => setSort(e.target.value as "asc" | "desc")}
        >
          <option value="asc">Menor a mayor</option>
          <option value="desc">Mayor a menor</option>
        </select>
      </div>
      <label>
        <input
          type="checkbox"
          checked={onlyInStock}
          onChange={(e) => setOnlyInStock(e.target.checked)}
        />
        Solo con stock
      </label>
      <p>Productos que cumplen los filtros: {filtered.length}</p>
      {filtered.length === 0 ? (
        <p>No hay productos con los filtros seleccionados.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.price}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default ProductFilter;
