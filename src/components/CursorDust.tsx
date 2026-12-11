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
    let targetX = 0;
    let targetY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let cursorOpacity = 0;
    let targetOpacity = 0;
    let cursorRadius = 13;
    let targetRadius = 13;
    let clickTime = 0;
    let accent = "#a6ee61";
    let accentSoft = "#70dc69";
    let accentBright = "#d3ef75";

    const updatePalette = () => {
      const styles = getComputedStyle(document.documentElement);
      accent = styles.getPropertyValue("--a1").trim() || accent;
      accentSoft = styles.getPropertyValue("--a2").trim() || accentSoft;
      accentBright = styles.getPropertyValue("--a3").trim() || accentBright;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      updatePalette();
    };

    const draw = (timestamp: number) => {
      frameId = 0;
      const step = previousFrame ? Math.min(timestamp - previousFrame, 32) / 16.67 : 1;
      previousFrame = timestamp;
      context.clearRect(0, 0, width, height);

      cursorX += (targetX - cursorX) * 0.24;
      cursorY += (targetY - cursorY) * 0.24;
      cursorOpacity += (targetOpacity - cursorOpacity) * 0.2;
      cursorRadius += (targetRadius - cursorRadius) * 0.2;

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

      if (cursorOpacity > 0.01) {
        const pulse = clickTime ? Math.max(0, 1 - (timestamp - clickTime) / 360) : 0;
        const radius = cursorRadius + pulse * 12;
        const glow = context.createRadialGradient(cursorX, cursorY, 0, cursorX, cursorY, radius * 2.5);
        glow.addColorStop(0, `${accent}35`);
        glow.addColorStop(0.45, `${accentSoft}18`);
        glow.addColorStop(1, `${accent}00`);

        context.save();
        context.globalAlpha = cursorOpacity;
        context.fillStyle = glow;
        context.beginPath();
        context.arc(cursorX, cursorY, radius * 2.5, 0, Math.PI * 2);
        context.fill();

        context.strokeStyle = `${accent}99`;
        context.lineWidth = 1;
        context.beginPath();
        context.arc(cursorX, cursorY, radius + 4 + pulse * 5, 0, Math.PI * 2);
        context.stroke();

        context.strokeStyle = accentBright;
        context.lineWidth = 1.5;
        context.beginPath();
        context.arc(cursorX, cursorY, radius, -0.8, 0.8);
        context.arc(cursorX, cursorY, radius, Math.PI - 0.8, Math.PI + 0.8);
        context.stroke();

        context.fillStyle = accentBright;
        context.shadowColor = accent;
        context.shadowBlur = 10;
        context.beginPath();
        context.arc(cursorX, cursorY, 2.2 + pulse, 0, Math.PI * 2);
        context.fill();
        context.restore();
      }

      const cursorSettled = Math.abs(targetX - cursorX) < 0.25 && Math.abs(targetY - cursorY) < 0.25;
      const opacitySettled = Math.abs(targetOpacity - cursorOpacity) < 0.01;
      const radiusSettled = Math.abs(targetRadius - cursorRadius) < 0.2;
      if (particles.length || !cursorSettled || !opacitySettled || !radiusSettled || (clickTime && timestamp - clickTime < 360)) {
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
      if (!targetOpacity) {
        cursorX = event.clientX;
        cursorY = event.clientY;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      targetOpacity = 1;
      const target = event.target instanceof Element ? event.target : null;
      targetRadius = target?.closest("a, button, input, textarea, select, [role='button']") ? 20 : 13;

      const timestamp = performance.now();
      if (timestamp - lastSpawn >= 24) {
        lastSpawn = timestamp;
        for (let index = 0; index < 2; index += 1) {
          const life = 420 + Math.random() * 260;
          particles.push({
            x: event.clientX + (Math.random() - 0.5) * 8,
            y: event.clientY + (Math.random() - 0.5) * 8,
            vx: -event.movementX * 0.035 + (Math.random() - 0.5) * 0.55,
            vy: -event.movementY * 0.035 + (Math.random() - 0.5) * 0.55,
            size: 1.2 + Math.random() * 2,
            life,
            maxLife: life,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }

      if (particles.length > 72) particles.splice(0, particles.length - 72);
      requestDraw();
    };

    const onPointerLeave = (event: PointerEvent) => {
      if (!event.relatedTarget) {
        targetOpacity = 0;
        targetRadius = 13;
        requestDraw();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      clickTime = performance.now();
      requestDraw();
    };

    resize();
    const themeObserver = new MutationObserver(() => {
      updatePalette();
      requestDraw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      themeObserver.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
      context.clearRect(0, 0, width, height);
    };
  }, []);

  return <canvas ref={canvasRef} className="cursor-dust" aria-hidden="true" />;
}
