import React from "react";
import Image from "next/image";
import {
  Code2,
  Database,
  Layers,
  Lock,
  MonitorSmartphone,
  Server,
  Users,
  Zap,
} from "lucide-react";

interface TechIconProps {
  iconKey?: string;
  className?: string;
}

/**
 * Official brand-accurate SVG icons for Technologies & Tools, Certifications, and Projects.
 */
export function TechIcon({ iconKey = "code", className = "w-4 h-4" }: TechIconProps) {
  switch (iconKey) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#000000" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <path
            d="M8.7 15.8V8.4L16.8 18.8"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15.2 8.4V13" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.35" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.35" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.35" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path d="M6.5 11.2H12.5M9.5 11.2V18.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M18.2 12.1C17.6 11.3 16.5 11 15.4 11.2C14.3 11.4 13.8 12.3 14.5 13.1C15.2 13.9 17.5 14.1 18.1 15.4C18.6 16.6 17.6 18.2 15.8 18.2C14.6 18.2 13.7 17.7 13.3 16.9"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
          <path d="M11.4 11.2V16.4C11.4 17.7 10.4 18.4 9 18.2" stroke="#18181B" strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M18.2 12.1C17.6 11.3 16.5 11 15.4 11.2C14.3 11.4 13.8 12.3 14.5 13.1C15.2 13.9 17.5 14.1 18.1 15.4C18.6 16.6 17.6 18.2 15.8 18.2C14.6 18.2 13.7 17.7 13.3 16.9"
            stroke="#18181B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.3 12.4 9.9C13.3 10.8 14.4 12 16.8 12C19.5 12 21.1 10.7 21.8 8C20.8 9.3 19.6 9.8 18.3 9.5C17.5 9.3 17 8.7 16.4 8.1C15.5 7.2 14.4 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.3 7.4 15.9C8.3 16.8 9.4 18 11.8 18C14.5 18 16.1 16.7 16.8 14C15.8 15.3 14.6 15.8 13.3 15.5C12.5 15.3 12 14.7 11.4 14.1C10.5 13.2 9.4 12 7 12Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "nestjs":
      return (
        <Image
          src="/icons/nestjs.svg"
          alt=""
          width={16}
          height={16}
          className={className}
          aria-hidden="true"
        />
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.5 6.9V17.1L12 22L3.5 17.1V6.9L12 2Z"
            fill="#5FA04E"
            fillOpacity="0.22"
            stroke="#5FA04E"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.8V9.2L14.5 14.8V9.2"
            stroke="#83CD29"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" />
          <path d="M5.5 12H10.5M5.5 12C5.5 10.2 6.8 9 8.2 9C9.6 9 10.5 10.1 10.5 11.8M5.5 12C5.5 13.8 6.8 15 8.4 15C9.4 15 10.1 14.6 10.5 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M13 9.2L18 14.8M18 9.2L13 14.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "postgresql":
      return (
        <Image
          src="/icons/postgresql.svg"
          alt=""
          width={16}
          height={16}
          className={className}
          aria-hidden="true"
        />
      );
    case "mysql":
      return (
        <Image
          src="/icons/mysql.svg"
          alt=""
          width={16}
          height={16}
          className={`${className} brightness-125`}
          aria-hidden="true"
        />
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C12 2.5 17.2 7.3 17.2 13C17.2 16.8 14.7 19.6 12 20.7C9.3 19.6 6.8 16.8 6.8 13C6.8 7.3 12 2.5 12 2.5Z"
            fill="#47A248"
            fillOpacity="0.28"
            stroke="#47A248"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 7.8V21.5" stroke="#86EFAC" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "oracle":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="7" width="20" height="10" rx="5" stroke="#F80000" strokeWidth="2.6" />
        </svg>
      );
    case "udemy":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.8L6.2 6.1V9.3L12 6L17.8 9.3V6.1L12 2.8Z" fill="#A435F0" />
          <path
            d="M7 10.6V15.5C7 18.6 9.2 20.8 12 20.8C14.8 20.8 17 18.6 17 15.5V10.6H14.2V15.4C14.2 17 13.3 18.1 12 18.1C10.7 18.1 9.8 17 9.8 15.4V10.6H7Z"
            fill="currentColor"
          />
        </svg>
      );
    case "stripe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#635BFF" />
          <path
            d="M11.4 9.7C11.4 9 12 8.7 12.9 8.7C14.2 8.7 15.8 9.1 17 9.8V6.7C15.6 6.2 14.3 5.9 12.9 5.9C9.6 5.9 7.4 7.6 7.4 10.2C7.4 14.2 13.1 13.5 13.1 15.3C13.1 16.1 12.4 16.4 11.4 16.4C9.9 16.4 8.1 15.8 6.7 14.9V18.1C8.3 18.8 9.9 19.1 11.4 19.1C14.8 19.1 17.2 17.5 17.2 14.8C17.2 10.5 11.4 11.3 11.4 9.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "redux":
      return (
        <Image
          src="/icons/redux.svg"
          alt=""
          width={16}
          height={16}
          className={className}
          aria-hidden="true"
        />
      );
    case "mui":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M3.5 15.8V6.2L9.5 9.9L15.5 6.2V12.4L11.2 15L15.5 17.8L20.5 14.8V9.5"
            stroke="#007FFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#7952B3" />
          <path
            d="M9.2 16.2V7.8H13.1C14.5 7.8 15.4 8.6 15.4 9.8C15.4 10.8 14.7 11.5 13.7 11.8C14.9 12.1 15.7 12.9 15.7 14.1C15.7 15.5 14.6 16.2 13 16.2H9.2ZM11.1 11.3H12.8C13.4 11.3 13.8 10.9 13.8 10.3C13.8 9.7 13.4 9.3 12.8 9.3H11.1V11.3ZM11.1 14.7H13C13.7 14.7 14.1 14.3 14.1 13.6C14.1 12.9 13.7 12.6 13 12.6H11.1V14.7Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "html5":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3H20L18.5 18.2L12 20.5L5.5 18.2L4 3Z" fill="#E34F26" />
          <path d="M12 4.5V18.8L17.1 17.1L18.3 4.5H12Z" fill="#EF652A" />
          <path d="M8 7.8H16M8.3 11.5H15.5L15 15.2L12 16.2L9 15.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 3H20L18.5 18.2L12 20.5L5.5 18.2L4 3Z" fill="#1572B6" />
          <path d="M12 4.5V18.8L17.1 17.1L18.3 4.5H12Z" fill="#33A9DC" />
          <path d="M8 7.8H16L15.1 15.2L12 16.2L8.9 15.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4.6" y="4.6" width="14.8" height="14.8" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.4" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.6" r="1.4" fill="#FFFFFF" />
          <circle cx="15.6" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9.5V14.5M12 10.3L14.7 12" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C6.75 2.5 2.5 6.8 2.5 12.1C2.5 16.35 5.25 19.95 9.05 21.25C9.52 21.34 9.7 21.05 9.7 20.8V18.95C7.05 19.53 6.48 17.8 6.48 17.8C6.05 16.68 5.42 16.38 5.42 16.38C4.55 15.78 5.49 15.79 5.49 15.79C6.45 15.86 6.96 16.8 6.96 16.8C7.82 18.28 9.21 17.85 9.75 17.6C9.84 16.97 10.09 16.54 10.37 16.3C8.24 16.05 6 15.22 6 11.5C6 10.44 6.38 9.57 7 8.89C6.9 8.64 6.57 7.64 7.09 6.29C7.09 6.29 7.91 6.02 9.77 7.29C10.55 7.07 11.38 6.96 12.2 6.96C13.02 6.96 13.85 7.07 14.63 7.29C16.49 6.02 17.31 6.29 17.31 6.29C17.83 7.64 17.5 8.64 17.4 8.89C18.02 9.57 18.4 10.44 18.4 11.5C18.4 15.23 16.15 16.05 14.02 16.29C14.37 16.59 14.68 17.19 14.68 18.11V20.8C14.68 21.05 14.86 21.35 15.34 21.25C19.14 19.95 21.88 16.35 21.88 12.1C21.88 6.8 17.25 2.5 12 2.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case "postman":
      return (
        <Image
          src="/icons/postman.svg"
          alt=""
          width={16}
          height={16}
          className={className}
          aria-hidden="true"
        />
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 3H12V8.8H9C7.4 8.8 6.1 7.5 6.1 5.9C6.1 4.3 7.4 3 9 3Z" fill="#F24E1E" />
          <path d="M12 3H15C16.6 3 17.9 4.3 17.9 5.9C17.9 7.5 16.6 8.8 15 8.8H12V3Z" fill="#FF7262" />
          <path d="M9 8.8H12V14.6H9C7.4 14.6 6.1 13.3 6.1 11.7C6.1 10.1 7.4 8.8 9 8.8Z" fill="#A259FF" />
          <circle cx="15" cy="11.7" r="2.9" fill="#1ABCFE" />
          <path d="M9 14.6H12V17.5C12 19.1 10.7 20.4 9.1 20.4C7.5 20.4 6.1 19.1 6.1 17.5C6.1 15.9 7.4 14.6 9 14.6Z" fill="#0ACF83" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.2 3L21 4.8V19.2L17.2 21L7.6 12L4.2 14.6L3 13.4L6.1 12L3 10.6L4.2 9.4L7.6 12L17.2 3Z"
            fill="#007ACC"
          />
          <path d="M17.2 3V21L21 19.2V4.8L17.2 3Z" fill="#24B0F8" />
        </svg>
      );
    case "sql":
      return <Database className={`${className} text-sky-400`} />;
    case "api":
      return <Server className={`${className} text-emerald-400`} />;
    case "auth":
      return <Lock className={`${className} text-amber-400`} />;
    case "responsive":
      return <MonitorSmartphone className={`${className} text-cyan-400`} />;
    case "layers":
      return <Layers className={`${className} text-violet-400`} />;
    case "team":
      return <Users className={`${className} text-indigo-400`} />;
    case "bolt":
      return <Zap className={`${className} text-yellow-400`} />;
    default:
      return <Code2 className={`${className} text-sky-400`} />;
  }
}
