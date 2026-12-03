import styles from "./efeitos.module.css";

const servicos = [
  "Tatuagem",
  "Cobertura de tatuagem",
  "Camuflagem de cicatrizes",
  "Piercing",
  "Furinho humanizado",
  "Remoção de tatuagem",
  "Despigmentação de sobrancelhas",
];

// Faixa decorativa com os serviços do estúdio, em movimento contínuo. Para quem prefere menos movimento, fica parada.
export function FaixaRolagem() {
  const frases = servicos.map((s) => (
    <span key={s} className={styles.frase}>
      {s}
    </span>
  ));
  return (
    <div className={styles.faixa} aria-hidden="true">
      <div className={styles.trilho}>
        {frases}
        {frases}
      </div>
    </div>
  );
}
