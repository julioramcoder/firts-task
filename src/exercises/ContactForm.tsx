import { useState, type FormEvent } from "react";
import { useForm } from "../hooks/useForm";

const CONTACT_INITIAL = {
  name: "",
  email: "",
  message: "",
};

function ContactForm() {
  const { values, setField, reset, errors, validateRequired } =
    useForm(CONTACT_INITIAL);
  const [sent, setSent] = useState<typeof CONTACT_INITIAL | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validateRequired(["name", "email", "message"])) return;
    setSent({ ...values });
  }

  return (
    <section>
      <h1>Formulario de contacto</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="cf-name">Nombre</label>
          <input
            id="cf-name"
            value={values.name}
            onChange={(e) => setField("name", e.target.value)}
          />
          {errors.name && <p role="alert">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="cf-email">Email</label>
          <input
            id="cf-email"
            type="email"
            value={values.email}
            onChange={(e) => setField("email", e.target.value)}
          />
          {errors.email && <p role="alert">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="cf-msg">Mensaje</label>
          <textarea
            id="cf-msg"
            value={values.message}
            onChange={(e) => setField("message", e.target.value)}
          />
          {errors.message && <p role="alert">{errors.message}</p>}
        </div>
        <button type="submit">Enviar</button>
        <button
          type="button"
          onClick={() => {
            reset();
            setSent(null);
          }}
        >
          Limpiar
        </button>
      </form>
      {sent && (
        <div>
          <h2>Datos enviados</h2>
          <p>Nombre: {sent.name}</p>
          <p>Email: {sent.email}</p>
          <p>Mensaje: {sent.message}</p>
        </div>
      )}
    </section>
  );
}

export default ContactForm;
