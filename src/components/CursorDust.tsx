"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
};

const colors = ["#ffd6e7", "#e7d8ff", "#d4f4e4", "#fff0c9"];

export default function CursorDust() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (
      !canvas ||
      !context ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let previousFrame = 0;
    let lastSpawn = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const draw = (timestamp: number) => {
      frameId = 0;
      const step = previousFrame ? Math.min(timestamp - previousFrame, 32) / 16.67 : 1;
      previousFrame = timestamp;
      context.clearRect(0, 0, width, height);

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.life -= step * 16.67;
        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }

        particle.x += particle.vx * step;
        particle.y += particle.vy * step;
        particle.vy += 0.008 * step;
        const opacity = (particle.life / particle.maxLife) ** 1.6;
        context.globalAlpha = opacity * 0.72;
        context.fillStyle = particle.color;
        context.shadowColor = particle.color;
        context.shadowBlur = particle.size * 4;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
      context.shadowBlur = 0;
      if (particles.length) {
        frameId = window.requestAnimationFrame(draw);
      } else {
        previousFrame = 0;
      }
    };

    const requestDraw = () => {
      if (!frameId) frameId = window.requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const timestamp = performance.now();
      if (timestamp - lastSpawn < 24) return;
      lastSpawn = timestamp;

      for (let index = 0; index < 2; index += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.15 + Math.random() * 0.55;
        const life = 420 + Math.random() * 260;
        particles.push({
          x: event.clientX + (Math.random() - 0.5) * 8,
          y: event.clientY + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.16,
          size: 1.2 + Math.random() * 2,
          life,
          maxLife: life,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      if (particles.length > 72) particles.splice(0, particles.length - 72);
      requestDraw();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      if (frameId) window.cancelAnimationFrame(frameId);
      context.clearRect(0, 0, width, height);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-dust" aria-hidden="true" />;
}
