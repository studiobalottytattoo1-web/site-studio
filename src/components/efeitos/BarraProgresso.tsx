import { useEffect, useRef } from "react";
import styles from "./efeitos.module.css";

// Linha no topo da tela que cresce conforme a página é rolada.
export function BarraProgresso() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const atualizar = () => {
      const altura = document.documentElement.scrollHeight - window.innerHeight;
      const progresso = altura > 0 ? window.scrollY / altura : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${progresso})`;
    };
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  return <div ref={ref} className={styles.barra} aria-hidden="true" />;
}
