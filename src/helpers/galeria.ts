import { fotos } from "./fotos";

export type Foto = { src: string; alt: string };

// Trabalhos com foto, na ordem em que aparecem em helpers/fotos.tsx.
export const trabalhos: Foto[] = fotos.tatuagens
  .filter((t) => Boolean(t.src))
  .map((t) => ({ src: t.src, alt: t.alt }));
