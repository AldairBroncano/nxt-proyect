// frontend/pages/cases/new.tsx
import { useState } from "react";
import { createCase } from "../../lib/api";
import { useRouter } from "next/router";
import styles from "../../styles/newCase.module.css"; // ← IMPORTAMOS CSS

export default function NewCase() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState("abierto");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e: any) {
    e.preventDefault();
    if (!nombre) {
      setError("Nombre requerido");
      return;
    }
    setLoading(true);
    const res = await createCase({ nombre, descripcion, estado });
    setLoading(false);
    if (res.ok) router.push("/cases");
    else setError("Error creando expediente");
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Nuevo expediente</h2>

      <form onSubmit={onSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Nombre</label>
          <input
            className={styles.input}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Descripción</label>
          <textarea
            className={styles.textarea}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Estado</label>
          <select
            className={styles.select}
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="abierto">abierto</option>
            <option value="en_proceso">en_proceso</option>
            <option value="cerrado">cerrado</option>
          </select>
        </div>

        <div className={styles.actions}>
          <button className={styles.btn} type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Crear"}
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}
      </form>
    </div>
  );
}
