import type { CSSProperties, ReactNode } from "react";
import { useRevelado } from "./useRevelado";
import styles from "./efeitos.module.css";

interface RevelarProps {
  atraso?: number; // ms de espera antes de subir
  variante?: "subir" | "escala"; // "escala" cresce de leve até o tamanho certo, bom para fotos
  className?: string;
  children: ReactNode;
}

// Entrada em sequência: o item sobe (ou cresce) e aparece quando chega na tela, com um pequeno atraso por posição.
export function Revelar({ atraso = 0, variante = "subir", className, children }: RevelarProps) {
  const { ref, visto } = useRevelado<HTMLDivElement>();
  const estilo = { ["--atraso"]: `${atraso}ms` } as CSSProperties;
  const base = variante === "escala" ? styles.revelarEscala : styles.revelarItem;
  const vista = variante === "escala" ? styles.revelarEscalaVista : styles.revelarItemVisto;
  return (
    <div ref={ref} className={`${base} ${visto ? vista : ""} ${className ?? ""}`} style={estilo}>
      {children}
    </div>
  );
}
