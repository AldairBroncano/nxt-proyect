// frontend/pages/login.tsx
import { useState } from "react";
import { useRouter } from "next/router";
import { loginRequest } from "../lib/api";
import { saveToken } from "../lib/auth";
import styles from "../styles/login.module.css"; // 👈 IMPORTANTE

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e: any) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await loginRequest(username, password);
      const data = await res.json().catch(() => ({}));
      setLoading(false);
      if (res.ok && data.token) {
        saveToken(data.token);
        router.push("/cases");
      } else {
        setError(data?.error || "Credenciales inválidas");
      }
    } catch (err) {
      setLoading(false);
      setError("Error de conexión");
    }
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Iniciar sesión</h2>
      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.formGroup}>
          <label>Usuario</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className={styles.btn} type="submit" disabled={loading}>
          {loading ? "Cargando..." : "Entrar"}
        </button>

        {error && <p className={styles.error}>{error}</p>}

        <p className={styles.demo}>
          Demo: usuario <b>user</b> / contraseña <b>password</b>
        </p>
      </form>
    </div>
  );
}
