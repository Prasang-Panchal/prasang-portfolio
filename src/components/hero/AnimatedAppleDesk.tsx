"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

const STEAM_WISPS = [
  {
    id: "wisp-1",
    path: "M22 72 Q15 52 24 34 Q31 18 23 4",
    stroke: "rgba(255,255,255,0.62)",
    strokeWidth: 3.2,
    animClass: "steam-wisp-a",
    delay: "0s",
  },
  {
    id: "wisp-2",
    path: "M32 74 Q40 54 30 35 Q24 20 33 4",
    stroke: "rgba(255,255,255,0.54)",
    strokeWidth: 2.8,
    animClass: "steam-wisp-b",
    delay: "-1.4s",
  },
  {
    id: "wisp-3",
    path: "M27 72 Q20 50 29 32 Q34 18 27 6",
    stroke: "rgba(255,255,255,0.46)",
    strokeWidth: 2.6,
    animClass: "steam-wisp-a",
    delay: "-2.6s",
  },
  {
    id: "wisp-4",
    path: "M35 72 Q28 52 36 36 Q40 22 33 8",
    stroke: "rgba(255,255,255,0.4)",
    strokeWidth: 2.4,
    animClass: "steam-wisp-b",
    delay: "-3.5s",
  },
];

export default function AnimatedAppleDesk() {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const rotateXTo = useRef<gsap.QuickToFunc | null>(null);
  const rotateYTo = useRef<gsap.QuickToFunc | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Catch cached images that finished loading before React hydration
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const ctx = gsap.context(() => {
      gsap.set(frame, { transformPerspective: 1200 });
      rotateXTo.current = gsap.quickTo(frame, "rotateX", {
        duration: 0.5,
        ease: "power2.out",
      });
      rotateYTo.current = gsap.quickTo(frame, "rotateY", {
        duration: 0.5,
        ease: "power2.out",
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
        {!imageLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 animate-pulse"
          />
        )}

        <Image
          ref={imgRef}
          src="/images/prasang-cartoon.jpg"
          alt="Prasang seated at his studio desk in a black gaming chair with Apple Studio Display, MacBook Pro, iPad Pro, iPhone Pro, AirPods Max, AirPods, Apple Vision Pro, Magic Keyboard, and Apple Watch"
          fill
          priority
          loading="eager"
          fetchPriority="high"
          quality={100}
          sizes="(max-width: 1024px) 100vw, 58vw"
          onLoad={() => setImageLoaded(true)}
          className={`object-cover object-center transition-opacity duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Render monitor glow & mug steam only once the image finishes loading */}
        {imageLoaded && (
          <>
            <div
              className="monitor-ambient-glow pointer-events-none absolute rounded-xl blur-xl"
              style={{
                left: "24%",
                top: "31%",
                width: "21%",
                height: "24%",
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.22), transparent 70%)",
              }}
            />

            <div
              className="pointer-events-none absolute w-14 h-24"
              style={{
                left: "31.2%",
                top: "64%",
                maskImage:
                  "linear-gradient(to top, transparent 0%, black 22%, black 75%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to top, transparent 0%, black 22%, black 75%, transparent 100%)",
              }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 60 84"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <filter
                    id="steamBlur"
                    x="-40%"
                    y="-40%"
                    width="180%"
                    height="180%"
                  >
                    <feGaussianBlur stdDeviation="2.2" />
                  </filter>
                </defs>
                <g filter="url(#steamBlur)">
                  {STEAM_WISPS.map((w) => (
                    <path
                      key={w.id}
                      d={w.path}
                      fill="none"
                      stroke={w.stroke}
                      strokeWidth={w.strokeWidth}
                      strokeLinecap="round"
                      className={w.animClass}
                      style={{
                        animationDelay: w.delay,
                        transformOrigin: "50% 80%",
                      }}
                    />
                  ))}
                </g>
              </svg>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
