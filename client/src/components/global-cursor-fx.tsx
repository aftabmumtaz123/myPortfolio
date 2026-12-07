"use client";

import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; size: number };

export function GlobalCursorFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || reducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let raf = 0;
    let running = false;
    let visible = false;
    let pointerX = -100;
    let pointerY = -100;
    let smoothX = -100;
    let smoothY = -100;
    let previousX = -100;
    let previousY = -100;
    let lastSpawn = 0;
    const sparks: Spark[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawnTrail = (x: number, y: number, vx: number, vy: number, count = 2) => {
      for (let index = 0; index < count; index++) {
        const spread = (Math.random() - 0.5) * 1.25;
        const speed = 0.45 + Math.random() * 1.35;
        sparks.push({
          x: x + (Math.random() - 0.5) * 3,
          y: y + (Math.random() - 0.5) * 3,
          vx: -vx * 0.035 * speed + spread,
          vy: -vy * 0.035 * speed + spread,
          life: 0.72 + Math.random() * 0.28,
          size: 0.7 + Math.random() * 1.55,
        });
      }
      if (sparks.length > 110) sparks.splice(0, sparks.length - 110);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      visible = true;
      startLoop();
      const dx = pointerX - previousX;
      const dy = pointerY - previousY;
      const distance = Math.hypot(dx, dy);
      const now = performance.now();
      if (distance > 5 && now - lastSpawn > 12) {
        spawnTrail(pointerX, pointerY, dx, dy, Math.min(3, Math.ceil(distance / 18)));
        lastSpawn = now;
      }
      previousX = pointerX;
      previousY = pointerY;
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const x = event.clientX, y = event.clientY;
      startLoop();
      for (let index = 0; index < 15; index++) {
        const angle = (Math.PI * 2 * index) / 15 + Math.random() * 0.2;
        const speed = 1.1 + Math.random() * 3.2;
        sparks.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.8 + Math.random() * 0.2,
          size: 1 + Math.random() * 1.8,
        });
      }
    };
    const onLeave = () => { visible = false; };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") visible = true;
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      smoothX += (pointerX - smoothX) * 0.34;
      smoothY += (pointerY - smoothY) * 0.34;

      for (let index = sparks.length - 1; index >= 0; index--) {
        const spark = sparks[index];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vx *= 0.975;
        spark.vy *= 0.975;
        spark.life -= 0.022;
        if (spark.life <= 0) {
          sparks.splice(index, 1);
          continue;
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(173, 145, 255, ${spark.life * 0.72})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(87, 220, 255, .85)";
        ctx.arc(spark.x, spark.y, spark.size * spark.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      if (visible) {
        // Soft trailing reticle with a small center point and four aiming ticks.
        ctx.save();
        ctx.translate(smoothX, smoothY);
        ctx.strokeStyle = "rgba(190, 169, 255, .58)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "rgba(117, 225, 255, .72)";
        ctx.beginPath();
        ctx.moveTo(-15, 0); ctx.lineTo(-11, 0);
        ctx.moveTo(15, 0); ctx.lineTo(11, 0);
        ctx.moveTo(0, -15); ctx.lineTo(0, -11);
        ctx.moveTo(0, 15); ctx.lineTo(0, 11);
        ctx.stroke();
        ctx.beginPath();
        ctx.fillStyle = "rgba(123, 234, 255, .98)";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "rgba(123, 234, 255, .95)";
        ctx.arc(0, 0, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (visible || sparks.length > 0) {
        raf = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    };
    const startLoop = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerenter", onEnter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerenter", onEnter);
    };
  }, []);

  return <canvas ref={canvasRef} className="global-cursor-fx" aria-hidden="true" />;
}
