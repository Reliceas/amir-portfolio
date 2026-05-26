"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

type Props = {
  prevHref: string;
  nextHref: string;
};

/**
 * Arrow ← / → navigates between case-study pages.
 * Ignores key events when the user is typing into an input/textarea
 * or has focus inside contenteditable.
 */
export function KeyboardNav({ prevHref, nextHref }: Props) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if (target.isContentEditable) return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        router.push(nextHref);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        router.push(prevHref);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextHref, prevHref, router]);

  return null;
}
