"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number };

export function HeroCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reducedMotion) return;

    let width = 0, height = 0, raf = 0;
    let pointer = { x: -100, y: -100, active: false, lastX: -100, lastY: -100 };
    const particles: Particle[] = [];
    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const move = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      const dx = pointer.x - pointer.lastX;
      const dy = pointer.y - pointer.lastY;
      const distance = Math.hypot(dx, dy);
      if (distance > 4) {
        const count = Math.min(3, Math.floor(distance / 9) + 1);
        for (let i = 0; i < count; i++) {
          const spread = (Math.random() - 0.5) * 0.8;
          const speed = 0.7 + Math.random() * 1.4;
          particles.push({
            x: pointer.x, y: pointer.y,
            vx: (-dx / distance + spread) * speed,
            vy: (-dy / distance + spread) * speed,
            life: 1, size: 1 + Math.random() * 1.8
          });
        }
      }
      pointer.lastX = pointer.x;
      pointer.lastY = pointer.y;
    };
    const leave = () => { pointer.active = false; pointer.lastX = -100; pointer.lastY = -100; };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(hero);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      context.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        p.vx *= 0.985; p.vy *= 0.985;
        p.life -= 0.018;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        context.beginPath();
        context.fillStyle = `rgba(171, 137, 255, ${p.life * 0.7})`;
        context.shadowBlur = 12;
        context.shadowColor = "rgba(115, 224, 255, .8)";
        context.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        context.fill();
      }
      context.shadowBlur = 0;
      if (pointer.active) {
        context.beginPath();
        context.strokeStyle = "rgba(191, 167, 255, .55)";
        context.lineWidth = 1;
        context.arc(pointer.x, pointer.y, 8, 0, Math.PI * 2);
        context.stroke();
        context.beginPath();
        context.fillStyle = "rgba(119, 231, 255, .95)";
        context.shadowBlur = 14;
        context.shadowColor = "rgba(119, 231, 255, .9)";
        context.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      }
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-cursor-trail" aria-hidden="true" />;
}
