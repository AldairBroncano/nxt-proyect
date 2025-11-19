// frontend/pages/index.tsx
import { useEffect } from "react";
import { useRouter } from "next/router";
import { isAuthenticated } from "../lib/auth";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace(isAuthenticated() ? "/cases" : "/login");
  }, []);
  return <p>Redirigiendo...</p>;
}
