"use client";

import { useEffect } from "react";

/**
 * The native system cursor stays visible at all times. This only adds a subtle
 * magnetic pull: interactive elements tagged data-cursor="lock" (and links /
 * buttons) nudge a few px toward the pointer. The cursor-tracked glow lives in
 * the ambient background layer. Disabled on coarse pointers and reduced motion.
 */
export function CustomCursor() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    let mx = 0;
    let my = 0;
    let raf = 0;
    let magnetEl: HTMLElement | null = null;

    const render = () => {
      if (magnetEl) {
        const r = magnetEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = (mx - cx) * 0.16;
        const dy = (my - cy) * 0.16;
        magnetEl.style.transform = `translate(${dx}px, ${dy}px)`;
      }
      raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const el = (e.target as HTMLElement)?.closest?.(
        '[data-cursor="lock"]'
      ) as HTMLElement | null;
      if (el !== magnetEl) {
        if (magnetEl) magnetEl.style.transform = "";
        magnetEl = el;
        if (magnetEl)
          magnetEl.style.transition = "transform 0.18s cubic-bezier(0.16,1,0.3,1)";
      }
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      if (magnetEl) magnetEl.style.transform = "";
    };
  }, []);

  return null;
}
