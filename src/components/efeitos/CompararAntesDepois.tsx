import { useState, type KeyboardEvent } from "react";
import styles from "./efeitos.module.css";

// Antes e depois: arraste a linha (ou use as setas do teclado) para comparar as duas fotos.
export function CompararAntesDepois({ antes, depois }: { antes: string; depois: string }) {
  const [pos, setPos] = useState(50);
  const [arrastando, setArrastando] = useState(false);

  const ajustar = (clientX: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  const aoTecla = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  return (
    <div
      className={styles.comparar}
      role="slider"
      tabIndex={0}
      aria-label="Comparar antes e depois"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setArrastando(true);
        ajustar(e.clientX, e.currentTarget);
      }}
      onPointerMove={(e) => {
        if (arrastando) ajustar(e.clientX, e.currentTarget);
      }}
      onPointerUp={() => setArrastando(false)}
      onPointerCancel={() => setArrastando(false)}
      onKeyDown={aoTecla}
    >
      <img src={depois} alt="" draggable={false} />
      <img src={antes} alt="" draggable={false} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className={`${styles.rotulo} ${styles.rotuloAntes}`} aria-hidden="true">Antes</span>
      <span className={`${styles.rotulo} ${styles.rotuloDepois}`} aria-hidden="true">Depois</span>
      <div className={styles.comparaLinha} style={{ left: `${pos}%` }} aria-hidden="true" />
      <div className={styles.comparaPino} aria-hidden="true">‹ ›</div>
    </div>
  );
}
