import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Foto } from "../../helpers/galeria";
import styles from "./galeria3d.module.css";

// Anel 3D: as fotos formam um anel que gira sozinho. Ao passar o mouse, o anel pausa
// e se inclina na direção do cursor. Quem prefere menos movimento vê o anel parado.
export function AnelGiratorio({ itens }: { itens: Foto[] }) {
  const reduzido = useReducedMotion();
  const n = itens.length;
  const inclinacao = useMotionValue(0);
  const rotX = useSpring(useTransform(inclinacao, [-0.5, 0.5], [14, -14]), { stiffness: 120, damping: 18 });
  if (n === 0) return null;

  const raio = 340;

  return (
    <div
      className={styles.anel}
      role="region"
      aria-label="Trabalhos em anel"
      onPointerMove={(e) => {
        if (reduzido) return;
        const r = e.currentTarget.getBoundingClientRect();
        inclinacao.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => inclinacao.set(0)}
    >
      <motion.div className={styles.anelInclinacao} style={{ rotateX: reduzido ? 0 : rotX }}>
        <div className={styles.anelRoda}>
          {itens.map((foto, i) => (
            <div
              key={foto.src + i}
              className={styles.anelCard}
              style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(${raio}px)` }}
            >
              <img src={foto.src} alt={foto.alt} draggable={false} />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
