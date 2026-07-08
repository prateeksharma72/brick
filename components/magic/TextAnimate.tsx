"use client";

type TextAnimateProps = {
  children: string;
  animation?: "blurInUp";
  by?: "character" | "word" | "line";
  once?: boolean;
  className?: string;
};

export function TextAnimate({ children, by = "character", className = "" }: TextAnimateProps) {
  const parts = by === "line" ? children.split("\n") : by === "word" ? children.split(/(\s+)/) : Array.from(children);

  return (
    <span className={`text-animate ${className}`}>
      {parts.map((part, index) => (
        part === "\n" ? (
          <br key={`break-${index}`} />
        ) : (
          <span
            key={`${part}-${index}`}
            className="text-animate-part"
            style={{ animationDelay: `${index * 0.022}s` }}
          >
            {part.trim() === "" ? "\u00a0" : part}
          </span>
        )
      ))}
    </span>
  );
}
