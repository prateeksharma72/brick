"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [point, setPoint] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (event: PointerEvent) => setPoint({ x: event.clientX, y: event.clientY });
    const enter = () => setActive(true);
    const leave = () => setActive(false);
    const interactive = Array.from(document.querySelectorAll("a, button, input, textarea, [data-cursor]"));

    window.addEventListener("pointermove", move);
    interactive.forEach((element) => {
      element.addEventListener("pointerenter", enter);
      element.addEventListener("pointerleave", leave);
    });

    return () => {
      window.removeEventListener("pointermove", move);
      interactive.forEach((element) => {
        element.removeEventListener("pointerenter", enter);
        element.removeEventListener("pointerleave", leave);
      });
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ember/70 mix-blend-screen transition-[width,height,background,border] duration-200 md:block"
      style={{
        transform: `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`,
        width: active ? 86 : 38,
        height: active ? 86 : 38,
        background: active ? "rgba(239, 124, 50, 0.13)" : "rgba(220, 200, 172, 0.035)"
      }}
    />
  );
}
