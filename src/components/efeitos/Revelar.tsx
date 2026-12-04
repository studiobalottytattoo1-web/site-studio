import type { CSSProperties, ReactNode } from "react";
import { useRevelado } from "./useRevelado";
import styles from "./efeitos.module.css";

interface RevelarProps {
  atraso?: number; // ms de espera antes de subir
  className?: string;
  children: ReactNode;
}

// Entrada em sequência: o item sobe e aparece quando chega na tela, com um pequeno atraso por posição.
export function Revelar({ atraso = 0, className, children }: RevelarProps) {
  const { ref, visto } = useRevelado<HTMLDivElement>();
  const estilo = { ["--atraso"]: `${atraso}ms` } as CSSProperties;
  return (
    <div
      ref={ref}
      className={`${styles.revelarItem} ${visto ? styles.revelarItemVisto : ""} ${className ?? ""}`}
      style={estilo}
    >
      {children}
    </div>
  );
}
