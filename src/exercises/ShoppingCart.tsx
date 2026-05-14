import { useMemo, useState } from "react";

type CartItem = { id: number; name: string; price: number; quantity: number };

const INITIAL: CartItem[] = [
  { id: 1, name: "Teclado", price: 120, quantity: 1 },
  { id: 2, name: "Ratón", price: 45, quantity: 1 },
];

function ShoppingCart() {
  const [items, setItems] = useState<CartItem[]>(INITIAL);

  const { lineTotals, grandTotal, itemCount } = useMemo(() => {
    const lineTotals = items.map((p) => ({
      id: p.id,
      subtotal: p.price * p.quantity,
    }));
    const grandTotal = items.reduce(
      (sum, p) => sum + p.price * p.quantity,
      0,
    );
    const itemCount = items.reduce((sum, p) => sum + p.quantity, 0);
    return { lineTotals, grandTotal, itemCount };
  }, [items]);

  const subtotalById = useMemo(() => {
    const map = new Map<number, number>();
    for (const lt of lineTotals) map.set(lt.id, lt.subtotal);
    return map;
  }, [lineTotals]);

  function inc(id: number) {
    setItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p)),
    );
  }

  function dec(id: number) {
    setItems((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, quantity: Math.max(1, p.quantity - 1) }
          : p,
      ),
    );
  }

  function remove(id: number) {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <section>
      <h1>Carrito de compras</h1>
      {items.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, textAlign: "left" }}>
          {items.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> — {p.price}€ × {p.quantity} ={" "}
              {subtotalById.get(p.id)}€
              <button type="button" onClick={() => inc(p.id)}>
                +
              </button>
              <button type="button" onClick={() => dec(p.id)}>
                −
              </button>
              <button type="button" onClick={() => remove(p.id)}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
      <p>Total artículos: {itemCount}</p>
      <p>Total general: {grandTotal}€</p>
    </section>
  );
}

export default ShoppingCart;
