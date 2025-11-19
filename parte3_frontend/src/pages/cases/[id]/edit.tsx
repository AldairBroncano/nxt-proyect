import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { updateCase, getAuthHeaders } from "../../../lib/api";
import styles from "../../../styles/edit.module.css";

export default function EditCase() {
  const router = useRouter();
  const { id } = router.query;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    async function load() {
      setLoading(true);
      const res = await fetch(`http://localhost:8090/cases/${id}`, {
        headers: getAuthHeaders(),
      });
      if (res.ok) setData(await res.json());
      else setError("No encontrado");
      setLoading(false);
    }
    load();
  }, [id]);

  async function onSubmit(e: any) {
    e.preventDefault();
    if (!data) return;
    const res = await updateCase(id as string, data);
    if (res.ok) router.push("/cases");
    else setError("Error actualizando");
  }

  if (loading) return <p>Cargando...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!data) return null;

  return (
    <div className={styles.container}>
      <h2>Editar expediente</h2>
      <form onSubmit={onSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Nombre</label>
          <input
            className={styles.input}
            value={data.nombre}
            onChange={(e) => setData({ ...data, nombre: e.target.value })}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Descripción</label>
          <textarea
            className={styles.textarea}
            value={data.descripcion}
            onChange={(e) => setData({ ...data, descripcion: e.target.value })}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Estado</label>
          <select
            className={styles.select}
            value={data.estado}
            onChange={(e) => setData({ ...data, estado: e.target.value })}
          >
            <option value="abierto">abierto</option>
            <option value="en_proceso">en_proceso</option>
            <option value="cerrado">cerrado</option>
          </select>
        </div>

        <button className={styles.button} type="submit">
          Guardar
        </button>
      </form>
    </div>
  );
}
