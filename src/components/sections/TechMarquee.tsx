import React from "react";
import { TechIcon } from "@/components/icons/TechIcons";

const ROW_ONE = [
  { name: "Next.js", iconKey: "nextjs" },
  { name: "React.js", iconKey: "react" },
  { name: "TypeScript", iconKey: "typescript" },
  { name: "NestJS", iconKey: "nestjs" },
  { name: "PostgreSQL", iconKey: "postgresql" },
  { name: "Tailwind CSS", iconKey: "tailwind" },
  { name: "Node.js", iconKey: "nodejs" },
];

const ROW_TWO = [
  { name: "Oracle APEX", iconKey: "oracle" },
  { name: "Redux", iconKey: "redux" },
  { name: "MongoDB", iconKey: "mongodb" },
  { name: "MySQL", iconKey: "mysql" },
  { name: "Postman", iconKey: "postman" },
  { name: "Figma", iconKey: "figma" },
  { name: "Git", iconKey: "git" },
];

export default function TechMarquee() {
  return (
    <div
      aria-label="Core Technology Stack"
      className="relative py-6 space-y-3 border-y border-black/[0.08] bg-white/45 overflow-hidden select-none"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
    >
      {/* Row 1: Leftward */}
      <div className="marquee-track flex items-center gap-3.5 w-max">
        {[...ROW_ONE, ...ROW_ONE, ...ROW_ONE].map((item, idx) => (
          <div
            key={`r1-${item.name}-${idx}`}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/95 border border-black/[0.08] text-xs font-medium text-zinc-800 shrink-0 shadow-2xs hover:-translate-y-0.5 hover:border-black/25 transition-all"
          >
            <TechIcon iconKey={item.iconKey} className="w-4 h-4 shrink-0" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      {/* Row 2: Opposing Rightward */}
      <div className="marquee-track-reverse flex items-center gap-3.5 w-max">
        {[...ROW_TWO, ...ROW_TWO, ...ROW_TWO].map((item, idx) => (
          <div
            key={`r2-${item.name}-${idx}`}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 border border-black/[0.08] text-xs font-medium text-zinc-700 shrink-0 shadow-2xs hover:-translate-y-0.5 hover:border-black/25 transition-all"
          >
            <TechIcon iconKey={item.iconKey} className="w-4 h-4 shrink-0" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
