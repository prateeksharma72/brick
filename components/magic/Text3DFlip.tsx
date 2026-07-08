"use client";

import type { CSSProperties } from "react";

type Text3DFlipProps = {
  children: string;
  className?: string;
  textClassName?: string;
  flipTextClassName?: string;
  rotateDirection?: "top" | "bottom";
  staggerDuration?: number;
  staggerFrom?: "first" | "last";
  transition?: unknown;
};

export default function Text3DFlip({
  children,
  className = "",
  textClassName = "",
  flipTextClassName = "",
  rotateDirection = "top",
  staggerDuration = 0.03,
  staggerFrom = "first"
}: Text3DFlipProps) {
  const words = children.split(" ");

  return (
    <span className={`text-3d-flip ${className}`} data-direction={rotateDirection}>
      {words.map((word, index) => {
        const order = staggerFrom === "last" ? words.length - index - 1 : index;
        const style = { "--delay": `${order * staggerDuration}s` } as CSSProperties;
        return (
          <span key={`${word}-${index}`} className="text-3d-word" style={style}>
            <span className={`text-3d-front ${textClassName}`}>{word}</span>
            <span className={`text-3d-back ${flipTextClassName}`}>{word}</span>
          </span>
        );
      })}
    </span>
  );
}
