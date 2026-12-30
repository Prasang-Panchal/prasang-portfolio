import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prasang Panchal — Full Stack Developer | Software Developer",
  description:
    "Portfolio of Prasang Panchal, a Full Stack Developer building responsive web applications with Next.js, React.js, NestJS, TypeScript, Oracle APEX, and PostgreSQL.",
  keywords: [
    "Prasang Panchal",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "NestJS",
    "TypeScript",
    "Oracle APEX",
    "Ahmedabad",
  ],
  openGraph: {
    title: "Prasang Panchal — Full Stack Developer | Software Developer",
    description:
      "Full stack developer building responsive web applications and production platforms with Next.js, React.js, NestJS, TypeScript, and PostgreSQL.",
    images: [
      {
        url: "/images/prasang.png",
        width: 1248,
        height: 832,
        alt: "Prasang Panchal — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prasang Panchal — Full Stack Developer | Software Developer",
    description:
      "Full stack developer building responsive web applications and production platforms with Next.js, React.js, NestJS, and TypeScript.",
    images: ["/images/prasang.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-sky-400/30 selection:text-sky-100">
        {children}
      </body>
    </html>
  );
}
