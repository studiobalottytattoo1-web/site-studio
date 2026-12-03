import { useEffect, useRef, useState } from "react";

// Marca a seção como vista quando ela entra na tela. Depois disso, não volta a esconder.
export function useRevelado<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visto) return;
    if (!("IntersectionObserver" in window)) {
      setVisto(true);
      return;
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisto(true);
          observador.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [visto]);

  return { ref, visto };
}
