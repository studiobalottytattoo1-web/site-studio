import { FotoSlot } from "./FotoSlot";
import { Revelar } from "./efeitos/Revelar";
import { TextoRolagem } from "./efeitos/TextoRolagem";
import { fotos } from "../helpers/fotos";
import styles from "./SobreEstudio.module.css";

// Abertura da home: o nome do estúdio fica atrás de uma foto em arco, que sobe por cima das letras.
// Abaixo, as linhas do texto clareiam conforme a rolagem. Usa só o texto que já está no site.
const linhas = [
  "Tatuagem com o Tales e piercing com a Naju, em Guanhães (MG).",
  "Projetos autorais em vários estilos, cobertura de tatuagem antiga e camuflagem de cicatrizes.",
  "Joias premium e avaliação da sua anatomia antes de qualquer aplicação.",
  "Atendemos de segunda a sábado, com horário agendado, sem pressa.",
];

export function SobreEstudio() {
  return (
    <section className={styles.sobre} aria-labelledby="sobre-estudio-titulo">
      <div className={styles.dentro}>
        <Revelar>
          <span className={styles.rotulo}>Sobre o estúdio</span>
        </Revelar>

        <div className={styles.palco}>
          <h2 id="sobre-estudio-titulo" className={styles.titulo}>
            Tales <em>e</em> Naju
          </h2>
          <Revelar variante="escala" atraso={150} className={styles.arcoEnvolve}>
            <div className={styles.arco}>
              <FotoSlot src={fotos.casal3} alt="Tales e Naju no estúdio" posicao="50% 25%" />
            </div>
          </Revelar>
        </div>

        <TextoRolagem linhas={linhas} className={styles.texto} />
      </div>
    </section>
  );
}
