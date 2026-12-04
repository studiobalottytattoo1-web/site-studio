import { useEffect, useState } from "react";
import styles from "./AberturaFotos.module.css";

const CHAVE = "abertura-vista";
const ATRASO = 380; // ms entre o início de uma foto e a próxima
const DURACAO = 2200; // ms que cada foto leva para atravessar a tela
const FIM = 4200; // ms até a abertura sumir por completo

// Abertura do cabeçalho: as fotos surgem ao fundo, vêm para frente e passam pela câmera, uma após a outra.
// Roda só na primeira visita da sessão e fica de fora para quem pede menos movimento.
export function AberturaFotos({ fotos }: { fotos: string[] }) {
  const [ativa, setAtiva] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(CHAVE)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      sessionStorage.setItem(CHAVE, "1");
    } catch {
      // Sem sessionStorage (navegação privada, bloqueio): a abertura roda normalmente.
    }
    if (fotos.length === 0) return;
    setAtiva(true);
    // Sem limpeza do timer de propósito: no modo de desenvolvimento o React repete o efeito,
    // e o timer precisa continuar para a abertura sumir.
    window.setTimeout(() => setAtiva(false), FIM);
  }, [fotos.length]);

  if (!ativa) return null;

  return (
    <div className={styles.abertura} aria-hidden="true">
      {fotos.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={styles.foto}
          style={{ animationDelay: `${i * ATRASO}ms`, animationDuration: `${DURACAO}ms` }}
        />
      ))}
    </div>
  );
}
