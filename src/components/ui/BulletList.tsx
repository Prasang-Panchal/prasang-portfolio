import React from "react";

interface BulletListProps {
  items: string[];
  dotClassName?: string;
  textClassName?: string;
  className?: string;
}

export default function BulletList({
  items,
  dotClassName = "bg-zinc-500",
  textClassName = "text-sm text-zinc-300",
  className = "space-y-2.5",
}: BulletListProps) {
  return (
    <ul className={className}>
      {items.map((item, idx) => (
        <li key={idx} className={`flex items-start gap-2.5 leading-relaxed ${textClassName}`}>
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${dotClassName}`} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
