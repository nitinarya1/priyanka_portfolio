"use client";
import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; size: number };

// A short trail of gold sparks behind the pointer. Mouse/trackpad only, and off for reduced motion.
export default function WandTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let color = "#e9c766";
    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue("--metal-light").trim() || color;
    };
    readColor();
    const mo = new MutationObserver(readColor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-house"] });

    const sparks: Spark[] = [];
    let raf = 0;
    let running = false;

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.03;
        s.life -= 0.025;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;
        // four-point star
        const r = s.size * s.life;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - r * 2);
        ctx.lineTo(s.x + r * 0.5, s.y - r * 0.5);
        ctx.lineTo(s.x + r * 2, s.y);
        ctx.lineTo(s.x + r * 0.5, s.y + r * 0.5);
        ctx.lineTo(s.x, s.y + r * 2);
        ctx.lineTo(s.x - r * 0.5, s.y + r * 0.5);
        ctx.lineTo(s.x - r * 2, s.y);
        ctx.lineTo(s.x - r * 0.5, s.y - r * 0.5);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (sparks.length) raf = requestAnimationFrame(tick);
      else running = false;
    };

    let last = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < 28) return;
      last = now;
      for (let k = 0; k < 2; k++) {
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.9,
          vy: Math.random() * 0.6 - 0.2,
          life: 1,
          size: 1.4 + Math.random() * 1.8,
        });
      }
      if (sparks.length > 80) sparks.splice(0, sparks.length - 80);
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="fixed inset-0 w-full h-full pointer-events-none z-[60]" />;
}
