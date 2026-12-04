import type { ReactNode } from "react";
import { contatos } from "../helpers/contatos";
import { whatsappLink } from "../helpers/whatsappLink";
import { Botao } from "./Botao";
import { BrilhoCartao } from "./efeitos/BrilhoCartao";
import styles from "./ContatoCartoes.module.css";

// Cartão com brilho opcional: só a página de contato liga o brilho, para a home continuar igual.
function Cartao({ brilho, children }: { brilho: boolean; children: ReactNode }) {
  return brilho ? (
    <BrilhoCartao className={styles.cartao}>{children}</BrilhoCartao>
  ) : (
    <div className={styles.cartao}>{children}</div>
  );
}

// Dois cartões de WhatsApp: Tales (tatuagem) e Naju (piercing, furinho, remoção).
export function ContatoCartoes({ brilho = false }: { brilho?: boolean }) {
  return (
    <div className={styles.grade}>
      <Cartao brilho={brilho}>
        <span className={styles.funcao}>Tatuagem, cobertura e camuflagem</span>
        <h3 className={styles.nome}>Tales</h3>
        <span className={styles.numero}>{contatos.tatuagem.numeroExibicao}</span>
        <Botao
          variant="claro"
          href={whatsappLink(contatos.tatuagem.numero, "Olá, Tales! Vim pelo site do Studio Balotty.")}
        >
          Chamar o Tales no WhatsApp
        </Botao>
      </Cartao>
      <Cartao brilho={brilho}>
        <span className={styles.funcao}>Piercing, furinho humanizado, remoção e despigmentação</span>
        <h3 className={styles.nome}>Naju</h3>
        <span className={styles.numero}>{contatos.piercing.numeroExibicao}</span>
        <Botao
          variant="claro"
          href={whatsappLink(contatos.piercing.numero, "Olá, Naju! Vim pelo site do Studio Balotty.")}
        >
          Chamar a Naju no WhatsApp
        </Botao>
      </Cartao>
    </div>
  );
}
