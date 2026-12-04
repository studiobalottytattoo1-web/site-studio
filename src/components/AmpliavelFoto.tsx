import { useState, type ReactNode } from "react";
import { Modal } from "./Modal";
import styles from "./AmpliavelFoto.module.css";

interface AmpliavelFotoProps {
  src?: string | null;
  alt: string;
  children: ReactNode;
}

// Abre a foto em tamanho maior numa janela. Sem foto, mostra só o espaço reservado, sem botão.
export function AmpliavelFoto({ src, alt, children }: AmpliavelFotoProps) {
  const [aberta, setAberta] = useState(false);
  if (!src) return <>{children}</>;
  return (
    <>
      <button
        type="button"
        className={styles.botao}
        onClick={() => setAberta(true)}
        aria-label={`Ampliar foto: ${alt}`}
        aria-haspopup="dialog"
      >
        {children}
      </button>
      <Modal aberto={aberta} onFechar={() => setAberta(false)} titulo={alt} largo>
        <div className={styles.fundo}>
          <img src={src} alt={alt} className={styles.ampliada} />
        </div>
      </Modal>
    </>
  );
}
