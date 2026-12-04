import { useRef, useState, type KeyboardEvent } from "react";
import styles from "./AbasCuidados.module.css";

export interface ItemCuidado {
  t: string;
  d: string;
}

// Cuidados por serviço: uma aba por vez, em vez de quatro cartões de uma vez.
// Segue o padrão de abas do WAI-ARIA: setas trocam de aba, Tab entra no painel.
export function AbasCuidados({ itens }: { itens: ItemCuidado[] }) {
  const [ativa, setAtiva] = useState(0);
  const botoes = useRef<(HTMLButtonElement | null)[]>([]);

  const trocar = (i: number, focar = false) => {
    setAtiva(i);
    if (focar) botoes.current[i]?.focus();
  };

  const teclar = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const passo = e.key === "ArrowRight" ? 1 : -1;
    trocar((ativa + passo + itens.length) % itens.length, true);
  };

  const atual = itens[ativa];

  return (
    <div className={styles.raiz}>
      <div role="tablist" aria-label="Cuidados por serviço" className={styles.abas} onKeyDown={teclar}>
        {itens.map((c, i) => (
          <button
            key={c.t}
            ref={(el) => {
              botoes.current[i] = el;
            }}
            id={`cuidado-aba-${i}`}
            type="button"
            role="tab"
            aria-selected={i === ativa}
            aria-controls="cuidado-painel"
            tabIndex={i === ativa ? 0 : -1}
            className={`${styles.aba} ${i === ativa ? styles.abaAtiva : ""}`}
            onClick={() => trocar(i)}
          >
            <i aria-hidden="true" />
            {c.t}
          </button>
        ))}
      </div>
      <div
        id="cuidado-painel"
        role="tabpanel"
        aria-labelledby={`cuidado-aba-${ativa}`}
        className={styles.painel}
        key={ativa}
      >
        <h3 className={styles.titulo}>{atual.t}</h3>
        <p className={styles.texto}>{atual.d}</p>
      </div>
    </div>
  );
}
