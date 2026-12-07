// Coverflow Gallery — Originkit, adaptada ao site: sem títulos e sem troca automática.

import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

export interface FotoGaleria {
  src: string;
  alt: string;
}

export interface CoverflowGaleriaProps {
  fotos: FotoGaleria[];
  cardWidth: number;
  cardHeight: number;
  /** Altura da área onde a galeria aparece. */
  altura: number;
  /** "arco": cada carta tem topo redondo, como uma janela em arco. */
  forma?: "padrao" | "arco";
}

/* Valores fixos do componente original. */
const PERSPECTIVE = 1600;
const SCALE_STEP = 0.16;
const MAX_VISIBLE = 2;
const PROFUNDIDADE = 240;
const GAP = 8;
const INCLINACAO = 12;
const INCLINACAO_LATERAL = 8;
const RAIO = 3;
const OPACIDADE = 60;
const DURACAO = 0.6;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Carta em destaque fica de frente; as vizinhas recuam em perspectiva. Clique em qualquer carta para centralizá-la. */
export function CoverflowGaleria({ fotos, cardWidth, cardHeight, altura, forma = "padrao" }: CoverflowGaleriaProps) {
  const n = fotos.length;
  const [ativa, setAtiva] = useState(0);
  const travadoRef = useRef(false);

  const travar = useCallback(() => {
    travadoRef.current = true;
    window.setTimeout(() => {
      travadoRef.current = false;
    }, DURACAO * 1000);
  }, []);

  const passo = useCallback(
    (direcao: number) => {
      if (travadoRef.current || n === 0) return;
      travar();
      setAtiva((a) => (((a + direcao) % n) + n) % n);
    },
    [n, travar]
  );

  const clicar = useCallback(
    (i: number) => {
      if (travadoRef.current) return;
      travar();
      setAtiva((a) => (i === a ? (a + 1) % n : i));
    },
    [n, travar]
  );

  const teclar = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        passo(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        passo(-1);
      }
    },
    [passo]
  );

  if (n === 0) return null;

  // Com "reduzir movimento" ligado no aparelho, as trocas acontecem sem animação.
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raioEfetivo = (RAIO / 20) * (Math.min(cardWidth, cardHeight) / 2);
  const escurecer = 1 - OPACIDADE / 100;
  const transicao = reduzir ? "none" : `transform ${DURACAO}s ${EASE}, opacity ${DURACAO}s ${EASE}`;

  const raiz: CSSProperties = {
    position: "relative",
    width: "100%",
    height: altura,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    perspective: `${PERSPECTIVE}px`,
    /* `clip` (e não `hidden`) impede que a área seja rolada por código ou pelo foco. */
    overflow: "clip",
    outline: "none",
  };

  return (
    <div
      style={raiz}
      tabIndex={0}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Fotos do estúdio"
      onKeyDown={teclar}
    >
      <div style={{ position: "relative", width: cardWidth, height: cardHeight, transformStyle: "preserve-3d" }}>
        {fotos.map((foto, i) => {
          let rel = i - ativa;
          if (rel > n / 2) rel -= n;
          if (rel < -n / 2) rel += n;
          const ax = Math.abs(rel);
          const visivel = ax <= MAX_VISIBLE;
          const central = rel === 0;
          const escala = Math.max(0.4, 1 - ax * SCALE_STEP);
          const tx = rel * (GAP * 30);
          const tz = -ax * PROFUNDIDADE;
          const ry = -rel * INCLINACAO;
          const rz = rel * INCLINACAO_LATERAL;

          const carta: CSSProperties = {
            position: "absolute",
            left: "50%",
            top: "50%",
            width: cardWidth,
            height: cardHeight,
            borderRadius: forma === "arco" ? `${cardWidth / 2}px ${cardWidth / 2}px 0 0` : raioEfetivo,
            overflow: "hidden",
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
            transform: `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${escala})`,
            transition: transicao,
            opacity: visivel ? 1 : 0,
            cursor: central ? "default" : "pointer",
            pointerEvents: visivel ? "auto" : "none",
            backgroundColor: "#1a1a1a",
          };

          return (
            <div key={i} style={carta} onClick={() => clicar(i)} aria-label={foto.alt} aria-hidden={!visivel}>
              <img
                src={foto.src}
                alt={foto.alt}
                draggable={false}
                loading="lazy"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  userSelect: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "#000000",
                  opacity: central ? 0 : escurecer,
                  transition: reduzir ? "none" : `opacity ${DURACAO}s ${EASE}`,
                  pointerEvents: "none",
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
