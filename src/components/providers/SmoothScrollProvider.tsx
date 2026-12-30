"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenisInstance } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      lerp: prefersReduced ? 1 : 0.085,
      smoothWheel: !prefersReduced,
      wheelMultiplier: 0.95,
    });

    setLenisInstance(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    if (prefersReduced) {
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenisInstance(undefined);
      };
    }

    const ctx = gsap.context(() => {
      // Immediate, fluid hero entrance choreography
      gsap.from(".hero-mask-line", {
        yPercent: 105,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-desk-reveal", {
        clipPath: "inset(8% 0% 8% 0% round 28px)",
        scale: 0.96,
        opacity: 0,
        duration: 1,
        delay: 0.1,
        ease: "power3.out",
        clearProps: "clipPath,transform,opacity",
      });

      // Subtle scroll-linked parallax on studio portrait
      const deskParallax = document.querySelector(".hero-desk-parallax");
      if (deskParallax) {
        gsap.to(deskParallax, {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      // Scroll-scrubbed vertical progress line inside Experience section
      const expLine = document.querySelector(".exp-progress-line");
      if (expLine) {
        gsap.to(expLine, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#experience",
            start: "top 62%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".reveal-card").forEach((el) => {
        gsap.from(el, {
          y: 36,
          scale: 0.98,
          rotateX: 6,
          transformPerspective: 1000,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenisInstance(undefined);
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
