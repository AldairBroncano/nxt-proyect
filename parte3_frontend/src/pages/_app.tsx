import "../styles/Home.module.css"; // estilos globales aquí
import "../styles/login.module.css";
import "../styles/newCase.module.css";
import "../styles/edit.module.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
