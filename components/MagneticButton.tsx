"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PointerEvent, useRef } from "react";

type MagneticButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
};

export function MagneticButton({ href, children, variant = "solid" }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.18}px, ${y * 0.24}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <Link
      ref={ref}
      href={href}
      data-cursor
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`magnetic inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] ${
        variant === "solid"
          ? "border-ember/70 bg-ember text-obsidian"
          : "border-white/18 bg-white/[0.035] text-bone backdrop-blur"
      }`}
    >
      {children}
      <ArrowUpRight size={17} strokeWidth={1.8} />
    </Link>
  );
}
