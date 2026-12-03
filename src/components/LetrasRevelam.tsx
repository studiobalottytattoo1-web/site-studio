import { motion, useReducedMotion } from "motion/react";

// Cada letra gira em 3D e se assenta no lugar, uma após a outra. Sem animação para quem prefere menos movimento.
export function LetrasRevelam({ texto, atraso = 0.03 }: { texto: string; atraso?: number }) {
  const reduzido = useReducedMotion();
  const palavras = texto.split(" ");
  let indice = 0;

  // Cada palavra fica num bloco que não quebra no meio; as quebras de linha acontecem entre as palavras.
  return (
    <span aria-label={texto} role="text">
      {palavras.map((palavra, p) => (
        <span key={p}>
          <span aria-hidden="true" style={{ display: "inline-block", whiteSpace: "nowrap", perspective: 800 }}>
            {Array.from(palavra).map((letra) => {
              const i = indice++;
              return (
                <motion.span
                  key={i}
                  style={{ display: "inline-block", transformOrigin: "50% 100%" }}
                  initial={reduzido ? false : { opacity: 0, rotateX: -90, y: 18 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 + i * atraso, ease: [0.22, 1, 0.36, 1] }}
                >
                  {letra}
                </motion.span>
              );
            })}
          </span>
          {p < palavras.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
