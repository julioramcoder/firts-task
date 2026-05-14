import { useState, useCallback } from "react";

export function useForm<T extends Record<string, string>>(initial: T) {
  const [values, setValues] = useState<T>(() => ({ ...initial }));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setField = useCallback((name: keyof T, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    const key = String(name);
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setValues({ ...initial });
    setErrors({});
  }, [initial]);

  const validateRequired = useCallback(
    (fields: (keyof T)[]) => {
      const next: Record<string, string> = {};
      let ok = true;
      for (const field of fields) {
        const v = values[field];
        if (typeof v !== "string" || v.trim() === "") {
          next[String(field)] = "Este campo es obligatorio.";
          ok = false;
        }
      }
      setErrors(next);
      return ok;
    },
    [values],
  );

  return { values, setField, reset, errors, validateRequired };
}
