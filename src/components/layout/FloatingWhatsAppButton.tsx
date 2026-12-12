import React from "react";
import { PROFILE } from "@/data/portfolio";

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={PROFILE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center justify-center"
    >
      {/* Soft emerald ambient halo behind the button */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#25D366]/20 blur-md group-hover:bg-[#25D366]/35 transition-colors duration-300"
      />

      {/* Circular Liquid Glass backdrop with subtle emerald border & specular top highlight */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-zinc-900/75 backdrop-blur-xl border border-emerald-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_28px_-6px_rgba(0,0,0,0.75)] group-hover:border-emerald-400/55 group-hover:scale-110 active:scale-95 transition-all duration-200">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-8 h-8 text-[#25D366]"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.76.46 3.48 1.33 5l-1.41 5.15 5.27-1.38a9.97 9.97 0 0 0 4.83 1.24h.01c5.52 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2Zm5.83 14.23c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.69 2.11 1.16 1.04 2.14 1.36 2.44 1.51.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.23.57.35.08.13.08.73-.17 1.43Z"
          />
        </svg>
      </span>
    </a>
  );
}
