import { useState, type ReactNode } from "react";
import styles from "./efeitos/efeitos.module.css";

const LUPA = 170;
const ZOOM = 2.1;

type Lupa = { left: number; top: number; src: string; tamanho: string; posicao: string };

// Topo da página que reage ao cursor: a foto se desloca levemente em profundidade, uma luz suave
// acompanha o mouse e, com mouse, uma lupa amplia o ponto onde ele está.
export function HeroInterativo({ className, children }: { className?: string; children: ReactNode }) {
  const [lupa, setLupa] = useState<Lupa | null>(null);

  return (
    <section
      className={className}
      onPointerMove={(e) => {
        const secao = e.currentTarget;
        const r = secao.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const estilo = secao.style;
        estilo.setProperty("--mx", (px - 0.5).toFixed(3));
        estilo.setProperty("--my", (py - 0.5).toFixed(3));
        estilo.setProperty("--sx", `${(px * 100).toFixed(1)}%`);
        estilo.setProperty("--sy", `${(py * 100).toFixed(1)}%`);

        const comMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const img = secao.querySelector("img");
        if (!comMouse || reduzido || !img || !img.naturalWidth) {
          setLupa(null);
          return;
        }
        // Posição e tamanho reais da foto na tela, já com o deslocamento do topo.
        const f = img.getBoundingClientRect();
        const w = f.width;
        const h = f.height;
        const escala = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const dw = img.naturalWidth * escala;
        const dh = img.naturalHeight * escala;
        const ox = (w - dw) / 2;
        const oy = (h - dh) * 0.22; // object-position: 50% 22%, como no topo
        const x = e.clientX - f.left;
        const y = e.clientY - f.top;
        setLupa({
          left: e.clientX - r.left - LUPA / 2,
          top: e.clientY - r.top - LUPA / 2,
          src: img.currentSrc || img.src,
          tamanho: `${dw * ZOOM}px ${dh * ZOOM}px`,
          posicao: `${LUPA / 2 - (x - ox) * ZOOM}px ${LUPA / 2 - (y - oy) * ZOOM}px`,
        });
      }}
      onPointerLeave={(e) => {
        setLupa(null);
        e.currentTarget.style.setProperty("--mx", "0");
        e.currentTarget.style.setProperty("--my", "0");
      }}
    >
      {children}
      {lupa && (
        <div
          className={styles.lupa}
          aria-hidden="true"
          style={{
            left: lupa.left,
            top: lupa.top,
            width: LUPA,
            height: LUPA,
            backgroundImage: `url("${lupa.src}")`,
            backgroundSize: lupa.tamanho,
            backgroundPosition: lupa.posicao,
          }}
        />
      )}
    </section>
  );
}
