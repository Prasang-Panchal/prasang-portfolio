"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

const STEAM_WISPS = [
  {
    id: "wisp-1",
    path: "M22 68 Q15 50 24 34 Q31 20 23 8",
    stroke: "rgba(255,255,255,0.68)",
    strokeWidth: 2.6,
    fromY: 6,
    toY: -26,
    toX: 5,
    fromOpacity: 0.72,
    toScale: 1.15,
    duration: 2.4,
    delay: 0,
  },
  {
    id: "wisp-2",
    path: "M32 70 Q40 52 30 35 Q24 22 33 6",
    stroke: "rgba(255,255,255,0.58)",
    strokeWidth: 2.4,
    fromY: 6,
    toY: -30,
    toX: -6,
    fromOpacity: 0.65,
    toScale: 1.2,
    duration: 2.9,
    delay: 0.8,
  },
  {
    id: "wisp-3",
    path: "M27 68 Q20 48 29 32 Q34 20 27 10",
    stroke: "rgba(255,255,255,0.48)",
    strokeWidth: 2,
    fromY: 4,
    toY: -24,
    toX: 3,
    fromOpacity: 0.55,
    toScale: 1.12,
    duration: 2.6,
    delay: 1.6,
  },
];

export default function AnimatedAppleDesk() {
  const frameRef = useRef<HTMLDivElement>(null);
  const rotateXTo = useRef<gsap.QuickToFunc | null>(null);
  const rotateYTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const ctx = gsap.context(() => {
      gsap.set(frame, { transformPerspective: 1200 });
      rotateXTo.current = gsap.quickTo(frame, "rotateX", { duration: 0.5, ease: "power2.out" });
      rotateYTo.current = gsap.quickTo(frame, "rotateY", { duration: 0.5, ease: "power2.out" });

      gsap.to(".monitor-ambient-glow", {
        opacity: 0.42,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      STEAM_WISPS.forEach((w) => {
        gsap.fromTo(
          `.${w.id}`,
          { y: w.fromY, x: 0, opacity: w.fromOpacity, scale: 0.9 },
          {
            y: w.toY,
            x: w.toX,
            opacity: 0,
            scale: w.toScale,
            duration: w.duration,
            delay: w.delay,
            repeat: -1,
            ease: "power1.out",
          }
        );
      });
    }, frameRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYTo.current?.(nx * 4);
    rotateXTo.current?.(ny * -3);
  };

  const handleMouseLeave = () => {
    rotateYTo.current?.(0);
    rotateXTo.current?.(0);
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="liquid-glass rounded-3xl p-2 sm:p-2.5 overflow-hidden select-none"
    >
      <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden bg-zinc-950">
        <Image
          src="/images/studio-workspace-v2.jpg"
          alt="Prasang seated at his studio desk with Apple Studio Display, MacBook Pro, iPad Pro, iPhone Pro, AirPods Max, AirPods, Apple Vision Pro, Magic Keyboard, and Apple Watch"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-center"
        />

        {/* Subtle Monitor Glow */}
        <div
          className="monitor-ambient-glow pointer-events-none absolute opacity-20 rounded-xl blur-xl"
          style={{
            left: "24%",
            top: "31%",
            width: "21%",
            height: "24%",
            background: "radial-gradient(circle, rgba(255,255,255,0.22), transparent 70%)",
          }}
        />

        {/* Rising Steam Animation over the Stoneware Coffee Mug */}
        <svg
          viewBox="0 0 60 80"
          className="pointer-events-none absolute w-14 h-20 overflow-visible"
          style={{ left: "31.2%", top: "67.5%" }}
          aria-hidden="true"
        >
          <defs>
            <filter id="steamBlur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="1.4" />
            </filter>
          </defs>
          <g filter="url(#steamBlur)">
            {STEAM_WISPS.map((w) => (
              <path
                key={w.id}
                className={w.id}
                d={w.path}
                fill="none"
                stroke={w.stroke}
                strokeWidth={w.strokeWidth}
                strokeLinecap="round"
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
