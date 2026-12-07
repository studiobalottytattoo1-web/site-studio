import { useEffect, useState } from "react";
import { CoverflowGaleria, type FotoGaleria } from "./efeitos/CoverflowGaleria";
import { fotos } from "../helpers/fotos";

const foto = (src: string | null | undefined, alt: string): FotoGaleria | null => (src ? { src, alt } : null);

/** Fotos variadas do site: procedimentos, equipe e espaço, misturados. */
const galeria: FotoGaleria[] = [
  foto(fotos.talesEspaco, "Tales no estúdio"),
  foto(fotos.tatuagens[0]?.src, "Cobertura de tatuagem antiga"),
  foto(fotos.piercing[1], "Piercing aplicado pela Naju"),
  foto(fotos.espaco[1]?.src, "Naju na sala de piercing do estúdio"),
  foto(fotos.camuflagem[1]?.src, "Antebraço com cicatriz camuflada por tatuagem de flores"),
  foto(fotos.casal2, "Tales e Naju sorrindo"),
  foto(fotos.remocao[0]?.src, "Resultado de remoção de pigmento de sobrancelha"),
  foto(fotos.furinhoHero, "Furinho humanizado em bebê"),
  foto(fotos.tatuagens[9]?.src, "Tatuagem feita pelo Tales"),
  foto(fotos.familias[0]?.src, "Família com o bebê após o furinho humanizado"),
  foto(fotos.naju, "Naju, body piercer"),
  foto(fotos.tatuagens[14]?.src, "Tatuagem feita pelo Tales"),
  foto(fotos.piercing[4], "Joia aplicada na orelha"),
  foto(fotos.espaco[3]?.src, "Sala do estúdio com prateleiras e quadro"),
  foto(fotos.tatuagens[20]?.src, "Tatuagem feita pelo Tales"),
  foto(fotos.casal3, "Tales e Naju no estúdio"),
].filter((f): f is FotoGaleria => f !== null);

function usePequeno(): boolean {
  const [pequeno, setPequeno] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 640px)");
    const ler = () => setPequeno(query.matches);
    ler();
    query.addEventListener("change", ler);
    return () => query.removeEventListener("change", ler);
  }, []);
  return pequeno;
}

// Carrossel horizontal com cartas em arco, como janelas que se revezam em perspectiva.
export function CoverflowFotos() {
  const pequeno = usePequeno();
  return pequeno ? (
    <CoverflowGaleria fotos={galeria} cardWidth={240} cardHeight={300} altura={380} forma="arco" />
  ) : (
    <CoverflowGaleria fotos={galeria} cardWidth={400} cardHeight={400} altura={480} forma="arco" />
  );
}
