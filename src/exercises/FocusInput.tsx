import { useEffect, useRef, useState } from "react";

function FocusInput() {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <section>
      <h1>Búsqueda con foco</h1>
      <input
        ref={inputRef}
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Campo de búsqueda"
      />
      <button type="button" onClick={() => inputRef.current?.focus()}>
        Enfocar buscador
      </button>
      <p>Texto: {text || "(vacío)"}</p>
    </section>
  );
}

export default FocusInput;
