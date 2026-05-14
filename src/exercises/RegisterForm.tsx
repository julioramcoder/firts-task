import { useState, type FormEvent } from "react";

function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
  } | null>(null);

  const nameOk = name.trim() !== "";
  const emailOk = email.trim() !== "" && email.includes("@");
  const passwordOk = password.length >= 8;
  const confirmOk =
    password === confirmPassword && confirmPassword !== "";
  const isFormValid = nameOk && emailOk && passwordOk && confirmOk;

  const hints: string[] = [];
  if (!nameOk) hints.push("El nombre es obligatorio.");
  if (email.trim() === "") hints.push("El correo es obligatorio.");
  else if (!email.includes("@")) hints.push("El correo debe contener @.");
  if (password.length === 0) hints.push("La contraseña es obligatoria.");
  else if (password.length < 8) {
    hints.push("La contraseña debe tener al menos 8 caracteres.");
  }
  if (confirmPassword === "") hints.push("Debes confirmar la contraseña.");
  else if (password !== confirmPassword) {
    hints.push("Las contraseñas no coinciden.");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isFormValid) return;
    setSubmittedData({ name: name.trim(), email: email.trim() });
  }

  return (
    <section>
      <h1>Formulario de registro</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="register-name">Nombre</label>
          <input
            id="register-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>

        <div>
          <label htmlFor="register-email">Correo electrónico</label>
          <input
            id="register-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>

        <div>
          <label htmlFor="register-password">Contraseña</label>
          <input
            id="register-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
        </div>

        <div>
          <label htmlFor="register-confirm">Confirmar contraseña</label>
          <input
            id="register-confirm"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
          />
        </div>

        {!isFormValid && hints.length > 0 && (
          <div role="status">
            <p>Falta corregir lo siguiente:</p>
            <ul>
              {hints.map((text, i) => (
                <li key={i}>{text}</li>
              ))}
            </ul>
          </div>
        )}

        <button type="submit" disabled={!isFormValid}>
          Enviar registro
        </button>
      </form>

      {submittedData && (
        <div>
          <h2>Resumen del registro</h2>
          <p>
            <strong>Nombre:</strong> {submittedData.name}
          </p>
          <p>
            <strong>Correo electrónico:</strong> {submittedData.email}
          </p>
        </div>
      )}
    </section>
  );
}

export default RegisterForm;
