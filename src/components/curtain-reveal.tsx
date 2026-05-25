"use client";

import { useEffect, useState } from "react";

/**
 * Plays once on mount. Sodium curtain starts at full screen, slides up and off.
 * Used at the top of route segments to give navigation an "opening" feel.
 */
export function CurtainReveal() {
  const [phase, setPhase] = useState<"covered" | "lifting" | "gone">("covered");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("gone");
      return;
    }
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const rafId = requestAnimationFrame(() => {
      setPhase("lifting");
      timeoutId = setTimeout(() => setPhase("gone"), 700);
    });
    return () => {
      cancelAnimationFrame(rafId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[200] pointer-events-none bg-sodium will-change-transform"
      style={{
        transform: phase === "covered" ? "translateY(0)" : "translateY(-101%)",
        transition:
          phase === "lifting"
            ? "transform 650ms cubic-bezier(0.65, 0, 0.35, 1)"
            : "none",
      }}
    />
  );
}
