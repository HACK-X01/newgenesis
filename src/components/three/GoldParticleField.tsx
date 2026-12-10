"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
  isStar: boolean;
}

const GOLD_PALETTE = ["#FFF7D6", "#F5D76E", "#D4AF37", "#BF953F"];

export function GoldParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let isHidden = document.hidden;

    const createParticle = (randomY: boolean): Particle => {
      const isStar = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + 10,
        size: isStar ? 2.1 + Math.random() * 2.5 : 0.8 + Math.random() * 1.6,
        speedY: 0.14 + Math.random() * 0.36,
        speedX: (Math.random() - 0.5) * 0.2,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.02 + Math.random() * 0.04,
        color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
        isStar,
      };
    };

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = isMobile
        ? 38
        : Math.min(75, Math.max(40, Math.floor((width * height) / 26000)));
      particles = Array.from({ length: targetCount }, () =>
        createParticle(true)
      );
    };

    const drawStar = (
      x: number,
      y: number,
      r: number,
      alpha: number,
      color: string
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      const inner = r * 0.25;
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        const rad = i % 2 === 0 ? r : inner;
        const px = Math.cos(angle) * rad;
        const py = Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      if (!isHidden) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y -= p.speedY;
          p.x += p.speedX;
          p.phase += p.twinkleSpeed;

          if (p.y < -12) particles[i] = createParticle(false);
          if (p.x < -10) p.x = width + 8;
          if (p.x > width + 10) p.x = -8;

          const twinkle =
            0.25 + 0.75 * Math.pow((Math.sin(p.phase) + 1) / 2, 2);
          const alpha = twinkle * 0.75;

          if (p.isStar) {
            drawStar(p.x, p.y, p.size * (0.7 + twinkle * 0.45), alpha, p.color);
          } else {
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }
      rafId = window.requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-80"
      aria-hidden="true"
    />
  );
}
