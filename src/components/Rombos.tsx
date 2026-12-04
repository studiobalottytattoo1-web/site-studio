import { FotoSlot } from "./FotoSlot";
import { AmpliavelFoto } from "./AmpliavelFoto";
import styles from "./Rombos.module.css";

interface RombosProps {
  fotos: (string | null)[];
  alts: string[];
  ampliavel?: boolean; // abre a foto em tamanho maior ao clicar
}

// Galeria em losangos (o losango vem da logo do estúdio).
export function Rombos({ fotos, alts, ampliavel = false }: RombosProps) {
  return (
    <div className={styles.fila}>
      {fotos.map((src, i) => {
        const alt = alts[i] ?? "Piercing aplicado no estúdio";
        return (
          <div key={i} className={styles.rombo}>
            <AmpliavelFoto src={ampliavel ? src : null} alt={alt}>
              <FotoSlot src={src} alt={alt} rotulo="Adicionar foto" />
            </AmpliavelFoto>
          </div>
        );
      })}
    </div>
  );
}
