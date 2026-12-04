import { useEffect, useState } from "react";
import SpotlightFrames from "./efeitos/SpotlightFrames";
import { useRevelado } from "./efeitos/useRevelado";
import { fotos } from "../helpers/fotos";

/** Todas as fotos de procedimentos do site, na ordem em que aparecem nas páginas. */
const procedimentos: string[] = [
  ...fotos.tatuagens.map((f) => f.src),
  ...fotos.piercing.filter((s): s is string => !!s),
  ...fotos.camuflagem.map((f) => f.src),
  ...fotos.remocao.map((f) => f.src),
  ...fotos.furinhoDetalhe.filter((s): s is string => !!s),
  ...(fotos.furinhoHero ? [fotos.furinhoHero] : []),
  ...fotos.familias.map((f) => f.src),
];

/** No celular, poucas fatias cabem com legibilidade: 12 fotos espalhadas por todos os procedimentos. */
const amostraCelular: string[] = Array.from({ length: 12 }, (_, i) => {
  const passo = procedimentos.length / 12;
  return procedimentos[Math.floor(i * passo)];
});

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

/** Faixa de fotos dos procedimentos. Só monta quando se aproxima da tela, para não carregar tudo de uma vez. */
export function FaixaProcedimentos() {
  const { ref, visto } = useRevelado<HTMLDivElement>();
  const pequeno = usePequeno();
  const altura = pequeno ? 380 : 460;

  return (
    <div ref={ref} style={{ width: "100%", height: altura }}>
      {visto && (
        <SpotlightFrames
          images={pequeno ? amostraCelular : procedimentos}
          background="transparent"
          panel={{ height: altura, radius: 6, dim: 3 }}
          selector={{ color: "#fffefa" }}
          track={pequeno ? { collapsedWidth: 28, expandedWidth: 300, gap: 2 } : undefined}
        />
      )}
    </div>
  );
}
