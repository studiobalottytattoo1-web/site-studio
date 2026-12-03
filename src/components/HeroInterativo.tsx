import type { ReactNode } from "react";

// Topo da página que reage ao cursor: a foto se desloca levemente em profundidade e uma luz suave
// acompanha o mouse. Os valores vão para variáveis CSS (--mx, --my, --sx, --sy), lidas em _index.module.css.
export function HeroInterativo({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section
      className={className}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const estilo = e.currentTarget.style;
        estilo.setProperty("--mx", (px - 0.5).toFixed(3));
        estilo.setProperty("--my", (py - 0.5).toFixed(3));
        estilo.setProperty("--sx", `${(px * 100).toFixed(1)}%`);
        estilo.setProperty("--sy", `${(py * 100).toFixed(1)}%`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--mx", "0");
        e.currentTarget.style.setProperty("--my", "0");
      }}
    >
      {children}
    </section>
  );
}
