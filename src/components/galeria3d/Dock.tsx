import { NavLink } from "react-router-dom";
import { Home, Images, MessageCircle, Phone } from "lucide-react";
import { motion } from "motion/react";
import styles from "./galeria3d.module.css";

const itens = [
  { rotulo: "Início", url: "/", Icone: Home },
  { rotulo: "Galerias", url: "/galerias", Icone: Images },
  { rotulo: "Orçamento", url: "/pedir-orcamento", Icone: MessageCircle },
  { rotulo: "Contato", url: "/contato", Icone: Phone },
];

// Atalhos em forma de dock, na parte de baixo do celular. Os ícones crescem ao toque.
export function Dock() {
  return (
    <nav className={styles.dock} aria-label="Atalhos">
      {itens.map(({ rotulo, url, Icone }) => (
        <NavLink
          key={url}
          to={url}
          end={url === "/"}
          aria-label={rotulo}
          className={({ isActive }) => `${styles.dockItem} ${isActive ? styles.dockAtivo : ""}`}
        >
          <motion.span whileTap={{ scale: 0.86 }} whileHover={{ scale: 1.12 }} style={{ display: "flex" }}>
            <Icone size={22} aria-hidden="true" />
          </motion.span>
          <span className={styles.dockRotulo}>{rotulo}</span>
        </NavLink>
      ))}
    </nav>
  );
}
