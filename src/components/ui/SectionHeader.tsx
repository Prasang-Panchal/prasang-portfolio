import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  italicWord,
  description,
  className = "mb-12",
}: SectionHeaderProps) {
  return (
    <div className={`reveal-section space-y-2 ${className}`}>
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950">
        {title}{" "}
        {italicWord && (
          <span className="font-editorial font-normal text-zinc-600">{italicWord}</span>
        )}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
