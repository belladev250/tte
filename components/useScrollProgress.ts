"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Returns 0→1 as the element scrolls through the viewport.
 * `start` is where (as a fraction of viewport height) progress begins;
 * `extra` stretches the distance it takes to reach 1.
 * With reduced motion, it is always 1.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, start = 1, extra = 0.2) {
  const [p, setP] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const h = window.innerHeight;
      setP(Math.min(1, Math.max(0, (h * start - r.top) / (r.height + h * extra))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref, start, extra]);

  return p;
}
