"use client";

import { useEffect, useRef } from "react";

// A soft radial glow that follows the cursor (desktop only).
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      ref.current?.style.setProperty(
        "background",
        `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(144, 202, 249, 0.3), transparent 80%)`,
      );
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 hidden transition duration-300 lg:block"
    />
  );
}
