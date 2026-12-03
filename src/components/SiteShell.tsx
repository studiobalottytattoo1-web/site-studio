import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { Dock } from "./galeria3d/Dock";
import styles from "./SiteShell.module.css";

// Moldura de todas as páginas: menu flutuante no topo, rodapé no fim e dock de atalhos no celular.
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <SiteHeader />
      <main className={styles.main}>{children}</main>
      <SiteFooter />
      <Dock />
    </div>
  );
}

