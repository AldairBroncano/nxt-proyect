// frontend/pages/cases/index.tsx
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchCases, deleteCase } from "../../lib/api";
import { logout } from "../../lib/auth";
import styles from "../../styles/Home.module.css"; // estilos CSS MODULE

type CaseType = {
  id: number;
  nombre: string;
  descripcion: string;
  estado: string;
};

export default function CasesPage() {
  const [cases, setCases] = useState<CaseType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    const res = await fetchCases();
    if (res.ok) {
      const data = await res.json();
      setCases(data);
    } else if (res.status === 401) {
      logout();
    } else {
      setError("Error cargando expedientes");
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function onDelete(id: number) {
    if (!confirm("¿Eliminar expediente?")) return;
    const res = await deleteCase(id);
    if (res.status === 204 || res.ok) load();
    else alert("Error al eliminar");
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Expedientes</h2>

      <div className={styles.actions}>
        <Link href="/cases/new">
          <button className={styles.btn}>Nuevo expediente</button>
        </Link>
        <button className={styles.btnLogout} onClick={() => logout()}>
          Cerrar sesión
        </button>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p className={styles.error}>{error}</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.nombre}</td>
                <td>{c.estado}</td>
                <td>
                  <Link href={`/cases/${c.id}/edit`}>
                    <button className={styles.btnSmall}>Editar</button>
                  </Link>
                  <button
                    className={styles.btnDelete}
                    onClick={() => onDelete(c.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
