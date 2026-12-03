import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Foto } from "../../helpers/galeria";
import styles from "./galeria3d.module.css";

// Espiral 3D: as fotos se enrolam num cilindro que sobe. O destaque fica na frente,
// e as outras encolhem e desfocam conforme se afastam. Use as setas, o teclado ou clique numa foto.
export function Espiral({ itens }: { itens: Foto[] }) {
  const [ativo, setAtivo] = useState(0);
  const reduzido = useReducedMotion();
  const n = itens.length;
  if (n === 0) return null;

  const mover = (passo: number) => setAtivo((a) => (((a + passo) % n) + n) % n);

  return (
    <div
      className={styles.espiral}
      tabIndex={0}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Trabalhos em espiral"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") mover(1);
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") mover(-1);
      }}
    >
      {itens.map((foto, i) => {
        let rel = i - ativo;
        if (rel > n / 2) rel -= n;
        if (rel < -n / 2) rel += n;
        const distancia = Math.abs(rel);
        const destaque = rel === 0;
        const angulo = rel * 38;
        const rad = (angulo * Math.PI) / 180;
        return (
          <motion.button
            key={foto.src + i}
            type="button"
            className={styles.espiralCard}
            aria-label={destaque ? `${foto.alt} (em destaque)` : foto.alt}
            onClick={() => (destaque ? undefined : setAtivo(i))}
            initial={false}
            animate={{
              x: Math.sin(rad) * 300,
              y: rel * 46,
              z: Math.cos(rad) * 260 - 260,
              rotateY: -angulo,
              scale: destaque ? 1 : Math.max(0.55, 1 - distancia * 0.1),
              opacity: distancia > 4 ? 0 : 1 - distancia * 0.14,
              filter: `blur(${destaque ? 0 : Math.min(distancia, 4) * 1.2}px)`,
            }}
            transition={reduzido ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 26 }}
            style={{ zIndex: 100 - distancia }}
          >
            <img src={foto.src} alt="" draggable={false} />
          </motion.button>
        );
      })}
    </div>
  );
}
