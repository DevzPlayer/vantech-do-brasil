"use client";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

// Cartao com "luz" que acompanha o mouse (so efeito visual).
export default function GlowCard({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  function move(e: MouseEvent<HTMLAnchorElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <Link href={href} onMouseMove={move} className={`glow-card ${className}`}>
      {children}
    </Link>
  );
}
