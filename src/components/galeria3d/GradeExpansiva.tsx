import { useState } from "react";
import { motion } from "motion/react";
import type { Foto } from "../../helpers/galeria";
import { useMediaQuery } from "../../helpers/useMediaQuery";
import styles from "./galeria3d.module.css";

// Grade que se abre: a foto sob o cursor cresce e as outras encolhem. No celular, a grade
// fica em coluna e a foto se abre ao toque.
export function GradeExpansiva({ itens }: { itens: Foto[] }) {
  const [ativo, setAtivo] = useState<number | null>(null);
  const vertical = useMediaQuery("(max-width: 700px)");
  const lista = itens.slice(0, 6);
  if (lista.length === 0) return null;

  return (
    <div className={styles.grade} style={{ flexDirection: vertical ? "column" : "row", height: vertical ? 620 : 440 }}>
      {lista.map((foto, i) => (
        <motion.button
          key={foto.src + i}
          type="button"
          className={styles.gradeItem}
          aria-label={foto.alt}
          aria-pressed={ativo === i}
          onHoverStart={() => {
            if (!vertical) setAtivo(i);
          }}
          onHoverEnd={() => {
            if (!vertical) setAtivo(null);
          }}
          onTap={() => {
            if (vertical) setAtivo(ativo === i ? null : i);
          }}
          animate={{ flexGrow: ativo === i ? 4 : 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
        >
          <img src={foto.src} alt="" draggable={false} />
          <motion.span
            className={styles.gradeLegenda}
            animate={{ opacity: ativo === i ? 1 : 0, y: ativo === i ? 0 : 10 }}
            transition={{ duration: 0.3 }}
          >
            {foto.alt}
          </motion.span>
        </motion.button>
      ))}
    </div>
  );
}
