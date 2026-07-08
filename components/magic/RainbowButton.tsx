"use client";

import type { ButtonHTMLAttributes } from "react";

type RainbowButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export function RainbowButton({ children, className = "", ...props }: RainbowButtonProps) {
  return (
    <button className={`rainbow-button ${className}`} {...props}>
      <span>{children}</span>
    </button>
  );
}
