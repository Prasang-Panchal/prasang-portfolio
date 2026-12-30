"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  variant?: "paper" | "dark";
  tilt?: boolean;
  tiltIntensity?: number;
}

/**
 * Tactile 3D-tilting surface with zero-rerender pointer spotlight.
 */
export default function LiquidGlassCard({
  children,
  className = "",
  spotlightColor,
  variant = "paper",
  tilt = true,
  tiltIntensity = 3.5,
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateXTo = useRef<gsap.QuickToFunc | null>(null);
  const rotateYTo = useRef<gsap.QuickToFunc | null>(null);

  const resolvedSpotlight =
    spotlightColor ??
    (variant === "dark" ? "rgba(255, 255, 255, 0.06)" : "rgba(20, 20, 19, 0.045)");

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !tilt) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.set(el, { transformPerspective: 1100, transformStyle: "preserve-3d" });
      rotateXTo.current = gsap.quickTo(el, "rotateX", { duration: 0.45, ease: "power2.out" });
      rotateYTo.current = gsap.quickTo(el, "rotateY", { duration: 0.45, ease: "power2.out" });
    }, cardRef);

    return () => ctx.revert();
  }, [tilt]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty("--mx", `${px}px`);
    el.style.setProperty("--my", `${py}px`);
    el.style.setProperty("--spotlight-opacity", "1");

    if (tilt) {
      const nx = px / rect.width - 0.5;
      const ny = py / rect.height - 0.5;
      rotateYTo.current?.(nx * tiltIntensity);
      rotateXTo.current?.(ny * -tiltIntensity);
    }
  };

  const handleMouseLeave = () => {
    cardRef.current?.style.setProperty("--spotlight-opacity", "0");
    if (tilt) {
      rotateYTo.current?.(0);
      rotateXTo.current?.(0);
    }
  };

  const surfaceClass = variant === "dark" ? "dark-studio-card" : "paper-card";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${surfaceClass} rounded-2xl overflow-hidden will-change-transform ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--spotlight-opacity, 0)",
          background: `radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), ${resolvedSpotlight}, transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
