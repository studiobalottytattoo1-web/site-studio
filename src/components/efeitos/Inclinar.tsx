import type { PointerEvent, ReactNode } from "react";
import styles from "./efeitos.module.css";

interface InclinarProps {
  className?: string;
  children: ReactNode;
}

// Foto que inclina na direção do cursor. O movimento só acontece com mouse e sem pedido de pouco movimento (o CSS decide).
export function Inclinar({ className, children }: InclinarProps) {
  const mover = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  };
  const sair = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };
  return (
    <div className={`${styles.inclinar} ${className ?? ""}`} onPointerMove={mover} onPointerLeave={sair}>
      {children}
    </div>
  );
}
