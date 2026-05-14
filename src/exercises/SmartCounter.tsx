import { useState } from "react";

function SmartCounter() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((c) => c + 1);
  }

  function decrease() {
    setCount((c) => (c > 0 ? c - 1 : 0));
  }

  function reset() {
    setCount(0);
  }

  return (
    <div>
      <h1>Contador inteligente</h1>
      <p>{count}</p>
      <button type="button" onClick={decrease}>
        Disminuir
      </button>
      <button type="button" onClick={increase}>
        Incrementar
      </button>
      <button type="button" onClick={reset}>
        Reiniciar
      </button>
      {count >= 10 && <p>Has llegado al límite recomendado</p>}
    </div>
  );
}

export default SmartCounter;
