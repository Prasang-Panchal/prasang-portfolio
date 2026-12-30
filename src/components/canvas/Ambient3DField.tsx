"use client";

import React, { useEffect, useRef } from "react";

/**
 * Organic 3D undulating dot-wave topographic mesh on warm editorial paper (Carmelo Bisignano-inspired).
 */
export default function Ambient3DField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let targetMx = 0;
    let targetMy = 0;
    let currentMx = 0;
    let currentMy = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMx = (e.clientX / width - 0.5) * 2;
      targetMy = (e.clientY / height - 0.5) * 2;
    };

    const onScroll = () => {
      const nowY = window.scrollY;
      scrollVelocity = Math.max(-20, Math.min(20, (nowY - lastScrollY) * 0.3));
      lastScrollY = nowY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.007;
      currentMx += (targetMx - currentMx) * 0.05;
      currentMy += (targetMy - currentMy) * 0.05;
      scrollVelocity *= 0.92;

      ctx.clearRect(0, 0, width, height);

      const cols = width < 768 ? 22 : 38;
      const rows = 14;
      const fov = 460;

      for (let r = 0; r < rows; r++) {
        const zDepth = 200 + r * 72;
        const perspective = fov / (fov + zDepth);
        const alpha = (1 - r / rows) * 0.16;

        for (let c = 0; c < cols; c++) {
          const normX = c / (cols - 1) - 0.5;
          const worldX = normX * width * 1.95 + currentMx * 42 * (1 - r / rows);
          const wave =
            Math.sin(normX * 4.8 + time * 1.2 + r * 0.42) * 24 +
            Math.cos(r * 0.58 - time * 0.9) * 16 +
            scrollVelocity * 0.85 * Math.sin(normX * 2.8);

          const worldY = height * 0.5 + wave - currentMy * 26 + r * 30;
          const sx = width * 0.5 + worldX * perspective;
          const sy = height * 0.3 + worldY * perspective;

          if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) continue;

          const dotSize = Math.max(0.8, 2.2 * perspective);
          ctx.fillStyle = `rgba(20, 20, 19, ${alpha})`;
          ctx.beginPath();
          ctx.arc(sx, sy, dotSize, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 w-full h-full opacity-80"
    />
  );
}
