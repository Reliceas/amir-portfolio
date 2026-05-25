"use client";

import { useEffect } from "react";

/**
 * Global observer that flips `data-revealed="true"` on any `[data-reveal]`
 * element when it scrolls into view. Re-scans the DOM on route changes via
 * a MutationObserver, so it covers content rendered after mount.
 */
export function RevealObserver() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")
        .forEach((el) => (el.dataset.revealed = "true"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = "true";
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    const observe = (root: ParentNode) => {
      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])")
        .forEach((el) => io.observe(el));
    };

    observe(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches?.("[data-reveal]") && !node.dataset.revealed) {
              io.observe(node);
            }
            observe(node);
          }
        });
      }
    });
    mo.observe(document.body, { subtree: true, childList: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
