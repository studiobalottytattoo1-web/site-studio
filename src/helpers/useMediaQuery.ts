import { useEffect, useState } from "react";

// Diz se a tela combina com a consulta (ex.: "(max-width: 700px)"), e acompanha quando ela muda.
export function useMediaQuery(consulta: string): boolean {
  const [combina, setCombina] = useState(() => window.matchMedia(consulta).matches);

  useEffect(() => {
    const mq = window.matchMedia(consulta);
    const aoMudar = () => setCombina(mq.matches);
    aoMudar();
    mq.addEventListener("change", aoMudar);
    return () => mq.removeEventListener("change", aoMudar);
  }, [consulta]);

  return combina;
}
