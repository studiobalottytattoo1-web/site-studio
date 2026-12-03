import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Foto } from "../../helpers/galeria";
import styles from "./galeria3d.module.css";

// Cover flow: uma fila em loop de cards de retrato. O card em destaque fica de frente,
// e os vizinhos giram para trás e diminuem. Arraste para os lados, use as setas ou clique num card.
export function CoverFlow({ itens, rotulo = "Trabalhos em cover flow" }: { itens: Foto[]; rotulo?: string }) {
  const [ativo, setAtivo] = useState(0);
  const reduzido = useReducedMotion();
  const n = itens.length;
  if (n === 0) return null;

  const mover = (passo: number) => setAtivo((a) => (((a + passo) % n) + n) % n);

  return (
    <div
      className={styles.coverflow}
      tabIndex={0}
      role="region"
      aria-roledescription="carrossel"
      aria-label={rotulo}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") mover(1);
        if (e.key === "ArrowLeft") mover(-1);
      }}
    >
      <motion.div
        className={styles.palco}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60 || info.velocity.x < -400) mover(1);
          else if (info.offset.x > 60 || info.velocity.x > 400) mover(-1);
        }}
      >
        {itens.map((foto, i) => {
          let rel = i - ativo;
          if (rel > n / 2) rel -= n;
          if (rel < -n / 2) rel += n;
          const distancia = Math.abs(rel);
          const destaque = rel === 0;
          return (
            <motion.button
              key={foto.src + i}
              type="button"
              className={styles.coverCard}
              aria-label={destaque ? `${foto.alt} (em destaque)` : foto.alt}
              onClick={() => (destaque ? undefined : setAtivo(i))}
              initial={false}
              animate={{
                x: rel * 190,
                z: -distancia * 140,
                rotateY: -rel * 44,
                scale: destaque ? 1 : 0.84,
                opacity: distancia > 3 ? 0 : destaque ? 1 : 0.55,
              }}
              transition={reduzido ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 28 }}
              style={{ zIndex: 100 - distancia, pointerEvents: distancia > 3 ? "none" : "auto" }}
            >
              <img src={foto.src} alt="" draggable={false} />
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
