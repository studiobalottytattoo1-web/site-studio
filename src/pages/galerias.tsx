import { useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "motion/react";
import { HeroInterno } from "../components/HeroInterno";
import { CoverFlow } from "../components/galeria3d/CoverFlow";
import { Espiral } from "../components/galeria3d/Espiral";
import { AnelGiratorio } from "../components/galeria3d/AnelGiratorio";
import { PilhaLightbox } from "../components/galeria3d/PilhaLightbox";
import { GradeExpansiva } from "../components/galeria3d/GradeExpansiva";
import { trabalhos } from "../helpers/galeria";
import styles from "./galerias.module.css";

type Variante = "coverflow" | "espiral" | "anel" | "pilha" | "grade";

const variantes: { id: Variante; rotulo: string; descricao: string }[] = [
  { id: "coverflow", rotulo: "Cover flow", descricao: "Cards de retrato em fila. O destaque fica de frente e os vizinhos giram para trás." },
  { id: "espiral", rotulo: "Espiral", descricao: "As fotos se enrolam num espiral 3D. Use as setas ou o teclado para girar." },
  { id: "anel", rotulo: "Anel", descricao: "Um anel de fotos que gira sozinho. Passe o mouse para inclinar e pausar." },
  { id: "pilha", rotulo: "Pilha e ampliar", descricao: "Um monte de fotos. Espalhe para ver todas e clique numa foto para ampliar." },
  { id: "grade", rotulo: "Grade", descricao: "A foto sob o cursor se abre na grade. No celular, toque para abrir." },
];

function Galeria({ variante }: { variante: Variante }) {
  switch (variante) {
    case "coverflow":
      return <CoverFlow itens={trabalhos} />;
    case "espiral":
      return <Espiral itens={trabalhos} />;
    case "anel":
      return <AnelGiratorio itens={trabalhos.slice(0, 8)} />;
    case "pilha":
      return <PilhaLightbox itens={trabalhos} />;
    case "grade":
      return <GradeExpansiva itens={trabalhos} />;
  }
}

// Vitrine com cinco galerias diferentes, para comparar. Todas usam as fotos de helpers/fotos.tsx.
export default function GaleriasPage() {
  const [aba, setAba] = useState<Variante>("coverflow");
  const atual = variantes.find((v) => v.id === aba) ?? variantes[0];

  return (
    <div>
      <Helmet>
        <title>Galerias 3D | Studio Balotty Tattoo e Naju Piercer</title>
        <meta name="description" content="Trabalhos do estúdio em galerias 3D interativas: cover flow, espiral, anel, pilha e grade." />
      </Helmet>

      <HeroInterno titulo="Trabalhos em 3D." texto="Cinco jeitos de ver os trabalhos do estúdio. Escolha um e explore." />

      <div className={styles.fundo}>
        <div className={styles.bloco}>
          <div className={styles.abas} role="tablist" aria-label="Tipo de galeria">
            {variantes.map((v) => {
              const ativa = aba === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={ativa}
                  className={`${styles.aba} ${ativa ? styles.abaAtiva : ""}`}
                  onClick={() => setAba(v.id)}
                >
                  {ativa && (
                    <motion.span
                      layoutId="abaAtiva"
                      className={styles.abaPonto}
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className={styles.abaTexto}>{v.rotulo}</span>
                </button>
              );
            })}
          </div>

          <p className={styles.descricao}>{atual.descricao}</p>

          <div className={styles.palco}>
            {trabalhos.length === 0 ? (
              <p className={styles.vazio}>Ainda não há fotos de trabalhos para mostrar.</p>
            ) : (
              <Galeria variante={aba} />
            )}
          </div>

          <p className={styles.dica}>Arraste, use as setas do teclado ou toque nas fotos.</p>
        </div>
      </div>
    </div>
  );
}
