"use client";

import React, { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-*";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

/**
 * Kinetic cipher text-scramble micro-interaction on hover.
 */
export default function ScrambleText({ text, className = "" }: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleEnter = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      iteration += 0.65;
      if (iteration >= text.length && timerRef.current) {
        clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 22);
  };

  const handleLeave = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setDisplay(text);
  };

  return (
    <span onMouseEnter={handleEnter} onMouseLeave={handleLeave} className={className}>
      {display}
    </span>
  );
}
