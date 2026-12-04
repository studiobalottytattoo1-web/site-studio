import type { ReactNode } from "react";
import styles from "./efeitos.module.css";

// Cartão com brilho que segue o cursor. Só aparece com mouse; no toque, o cartão fica igual.
export function BrilhoCartao({
  como = "div",
  className,
  id,
  children,
}: {
  como?: "div" | "article";
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const Tag = como;
  return (
    <Tag
      id={id}
      className={`${styles.brilho} ${className ?? ""}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--bx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--by", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </Tag>
  );
}
