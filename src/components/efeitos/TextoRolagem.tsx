import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import styles from "./efeitos.module.css";

interface TextoRolagemProps {
  linhas: string[];
  className?: string;
}

// Cada linha clareia e sobe conforme ela atravessa a tela, uma depois da outra.
// Cada linha é medida pela própria posição, então a última também chega ao fim, mesmo no fim da seção.
// Para quem prefere menos movimento, o texto aparece inteiro e parado.
export function TextoRolagem({ linhas, className }: TextoRolagemProps) {
  const reduzido = useReducedMotion();
  return (
    <div className={className}>
      {linhas.map((linha) =>
        reduzido ? (
          <p key={linha} className={styles.linhaRolagem}>
            {linha}
          </p>
        ) : (
          <Linha key={linha} texto={linha} />
        ),
      )}
    </div>
  );
}

function Linha({ texto }: { texto: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  // Começa a aparecer quando a linha entra quase toda na tela e chega ao cheio logo acima do meio da tela.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.96", "center 0.72"] });
  const opacidade = useTransform(scrollYProgress, [0, 1], [0.18, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);
  return (
    <motion.p ref={ref} className={styles.linhaRolagem} style={{ opacity: opacidade, y }}>
      {texto}
    </motion.p>
  );
}
