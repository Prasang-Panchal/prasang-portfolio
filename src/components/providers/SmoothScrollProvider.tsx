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
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    setLenisInstance(lenis);
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-desk-reveal", {
        scale: 0.95,
        y: 24,
        opacity: 0,
        duration: 0.95,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      const revealOnScroll = (selector: string, y: number, start: string) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.from(el, {
            y,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start, once: true },
          });
        });
      };

      revealOnScroll(".reveal-section", 28, "top 86%");
      revealOnScroll(".reveal-card", 32, "top 88%");

      const beam = document.querySelector(".timeline-beam");
      if (beam) {
        gsap.to(beam, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#experience",
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        });
      }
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
