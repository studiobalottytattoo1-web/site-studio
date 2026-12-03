import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Foto } from "../../helpers/galeria";
import styles from "./galeria3d.module.css";

// Pilha de fotos: um monte inclinado que se espalha numa grade. Clique numa foto para ampliar;
// use as setas do teclado para passar de uma à outra, e Esc para fechar.
export function PilhaLightbox({ itens }: { itens: Foto[] }) {
  const [espalhada, setEspalhada] = useState(false);
  const [aberta, setAberta] = useState<number | null>(null);
  const reduzido = useReducedMotion();
  const pilha = itens.slice(0, 5);
  const meio = (pilha.length - 1) / 2;

  useEffect(() => {
    if (aberta === null) return;
    const aoTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberta(null);
      if (e.key === "ArrowRight") setAberta((a) => (a === null ? a : (a + 1) % itens.length));
      if (e.key === "ArrowLeft") setAberta((a) => (a === null ? a : (a - 1 + itens.length) % itens.length));
    };
    window.addEventListener("keydown", aoTecla);
    return () => window.removeEventListener("keydown", aoTecla);
  }, [aberta, itens.length]);

  if (itens.length === 0) return null;

  return (
    <div className={styles.pilhaArea}>
      {!espalhada ? (
        <>
          {pilha.map((foto, i) => (
            <motion.button
              key={foto.src + i}
              type="button"
              className={styles.pilhaCarta}
              aria-label="Espalhar as fotos"
              initial={false}
              animate={{ rotate: (i - meio) * 7, x: (i - meio) * 26, y: Math.abs(i - meio) * 6 }}
              transition={reduzido ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 24 }}
              onClick={() => setEspalhada(true)}
              style={{ zIndex: i }}
            >
              <img src={foto.src} alt="" draggable={false} />
            </motion.button>
          ))}
          <div className={styles.pilhaAcoes}>
            <button type="button" className={styles.botao} onClick={() => setEspalhada(true)}>
              Espalhar as fotos
            </button>
          </div>
        </>
      ) : (
        <motion.div
          className={styles.grade3}
          initial={reduzido ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          {itens.map((foto, i) => (
            <button key={foto.src + i} type="button" onClick={() => setAberta(i)} aria-label={`Ampliar: ${foto.alt}`}>
              <img src={foto.src} alt="" draggable={false} />
            </button>
          ))}
          <div className={styles.grade3Acoes}>
            <button type="button" className={`${styles.botao} ${styles.botaoLinha}`} onClick={() => setEspalhada(false)}>
              Juntar de novo
            </button>
          </div>
        </motion.div>
      )}

      {aberta !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={() => setAberta(null)}>
          <img
            className={styles.lightboxImg}
            src={itens[aberta].src}
            alt={itens[aberta].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <p className={styles.lightboxLegenda}>{itens[aberta].alt}</p>
          <button type="button" className={styles.lightboxFechar} onClick={() => setAberta(null)} aria-label="Fechar">
            ×
          </button>
        </div>
      )}
    </div>
  );
}
