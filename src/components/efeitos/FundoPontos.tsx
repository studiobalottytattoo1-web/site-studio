import { useEffect, useRef } from "react";
import styles from "./FundoPontos.module.css";

// Fundo de todas as páginas: uma grade de pontos que respira, com anéis saindo do centro.
// No computador, os pontos perto do cursor acendem. A camada não recebe cliques e fica por cima do conteúdo,
// com opacidade baixa, para aparecer nas seções claras e escuras sem atrapalhar a leitura.
// Escrito do zero, a partir da ideia do Breathing Dots e do Cursor Ring Field (Originkit).

const COR = "165, 121, 81"; // tom madeira: aparece em fundo claro e escuro
const QUADROS_POR_SEGUNDO = 30;

export function FundoPontos() {
  const tela = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = tela.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let largura = 0;
    let altura = 0;
    let espaco = 26;
    let pontos: { x: number; y: number }[] = [];
    let rato = { x: -9999, y: -9999 };
    let quadro = 0;
    let rodando = false;
    let ultimo = 0;

    const dimensionar = () => {
      const escala = Math.min(window.devicePixelRatio || 1, 2);
      largura = window.innerWidth;
      altura = window.innerHeight;
      el.width = Math.round(largura * escala);
      el.height = Math.round(altura * escala);
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      espaco = largura < 640 ? 22 : 26;
      pontos = [];
      for (let y = espaco / 2; y < altura + espaco; y += espaco) {
        for (let x = espaco / 2; x < largura + espaco; x += espaco) {
          pontos.push({ x, y });
        }
      }
    };

    const desenhar = (t: number) => {
      ctx.clearRect(0, 0, largura, altura);
      const cx = largura / 2;
      const cy = altura * 0.4;
      for (const p of pontos) {
        const d = Math.hypot(p.x - cx, p.y - cy);
        // Anéis que saem do centro: cada anel é uma faixa de pontos que acende e apaga.
        let forca = (Math.sin(t * 0.0011 - d / 42) + 1) / 2;
        if (fino) {
          const dr = Math.hypot(p.x - rato.x, p.y - rato.y);
          forca = Math.min(1, forca + Math.max(0, 1 - dr / 140) * 0.9);
        }
        ctx.fillStyle = `rgba(${COR}, ${(0.06 + forca * 0.34).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 0.6 + forca * 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const passo = (agora: number) => {
      quadro = requestAnimationFrame(passo);
      if (agora - ultimo < 1000 / QUADROS_POR_SEGUNDO) return;
      ultimo = agora;
      desenhar(agora);
    };

    const iniciar = () => {
      if (reduzir || rodando) return;
      rodando = true;
      quadro = requestAnimationFrame(passo);
    };
    const parar = () => {
      rodando = false;
      cancelAnimationFrame(quadro);
    };

    const aoRedimensionar = () => {
      dimensionar();
      if (reduzir) desenhar(0);
    };
    const aoVisibilidade = () => (document.hidden ? parar() : iniciar());
    const aoMover = (e: PointerEvent) => {
      rato = { x: e.clientX, y: e.clientY };
    };
    const aoSairDaJanela = (e: PointerEvent) => {
      if (!e.relatedTarget) rato = { x: -9999, y: -9999 };
    };

    dimensionar();
    if (reduzir) desenhar(0);
    else iniciar();

    window.addEventListener("resize", aoRedimensionar);
    document.addEventListener("visibilitychange", aoVisibilidade);
    if (fino) {
      window.addEventListener("pointermove", aoMover, { passive: true });
      document.addEventListener("pointerout", aoSairDaJanela);
    }

    return () => {
      parar();
      window.removeEventListener("resize", aoRedimensionar);
      document.removeEventListener("visibilitychange", aoVisibilidade);
      window.removeEventListener("pointermove", aoMover);
      document.removeEventListener("pointerout", aoSairDaJanela);
    };
  }, []);

  return <canvas ref={tela} className={styles.tela} aria-hidden="true" />;
}
