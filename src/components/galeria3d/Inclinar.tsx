import type { ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

// Inclina o conteúdo na direção do cursor, com profundidade 3D. Sem movimento para quem prefere menos.
export function Inclinar({ children, forca = 8, className }: { children: ReactNode; forca?: number; className?: string }) {
  const reduzido = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotX = useSpring(useTransform(y, [-0.5, 0.5], [forca, -forca]), { stiffness: 180, damping: 22 });
  const rotY = useSpring(useTransform(x, [-0.5, 0.5], [-forca, forca]), { stiffness: 180, damping: 22 });

  return (
    <motion.div
      className={className}
      style={{
        rotateX: reduzido ? 0 : rotX,
        rotateY: reduzido ? 0 : rotY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      onPointerMove={(e) => {
        if (reduzido) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
