import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  className = "mb-10",
}: SectionHeaderProps) {
  return (
    <div className={`reveal-section space-y-2 ${className}`}>
      <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
        {eyebrow}
      </span>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">{description}</p>
      )}
    </div>
  );
}
