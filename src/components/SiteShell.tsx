import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { BarraProgresso } from "./efeitos/BarraProgresso";
import { FaixaRolagem } from "./efeitos/FaixaRolagem";
import { FundoPontos } from "./efeitos/FundoPontos";
import styles from "./SiteShell.module.css";

// Moldura de todas as páginas: fundo de pontos, barra de progresso no topo, menu flutuante, faixa de serviços e rodapé no fim.
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <FundoPontos />
      <BarraProgresso />
      <SiteHeader />
      <main className={styles.main}>{children}</main>
      <FaixaRolagem />
      <SiteFooter />
    </div>
  );
}
