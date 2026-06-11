"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "default" | "lock" | "text";

/**
 * Custom cursor: a small ring that follows with a light lerp. Near anything
 * tagged data-cursor="lock" it snaps into a bracket reticle [ ] and nudges the
 * element with a few px of magnetic pull. Over inputs it thins to a caret.
 * Fully disabled on coarse pointers and reduced motion (native cursor remains).
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    // enable only on fine pointers without reduced motion (external-system gate)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true);
    document.body.setAttribute("data-cursor", "on");

    const ring = ringRef.current!;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let magnetEl: HTMLElement | null = null;

    const render = () => {
      // lerp ring toward pointer
      rx += (mx - rx) * 0.22;
      ry += (my - ry) * 0.22;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;

      // magnetic pull on the locked element
      if (magnetEl) {
        const r = magnetEl.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const dx = (mx - cx) * 0.18;
        const dy = (my - cy) * 0.18;
        magnetEl.style.transform = `translate(${dx}px, ${dy}px)`;
      }
      raf = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const el = (e.target as HTMLElement)?.closest?.(
        '[data-cursor="lock"], a, button'
      ) as HTMLElement | null;
      const textEl = (e.target as HTMLElement)?.closest?.(
        'input, textarea, [data-cursor="text"]'
      ) as HTMLElement | null;

      if (textEl) {
        setMode("text");
        if (magnetEl && magnetEl !== el) {
          magnetEl.style.transform = "";
          magnetEl = null;
        }
      } else if (el) {
        setMode("lock");
        if (magnetEl && magnetEl !== el) magnetEl.style.transform = "";
        magnetEl = el;
        magnetEl.style.transition = "transform 0.18s cubic-bezier(0.16,1,0.3,1)";
      } else {
        setMode("default");
        if (magnetEl) {
          magnetEl.style.transform = "";
          magnetEl = null;
        }
      }
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.body.removeAttribute("data-cursor");
      if (magnetEl) magnetEl.style.transform = "";
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] will-change-transform"
    >
      {mode === "lock" ? (
        // bracket reticle [ ]
        <div className="relative h-9 w-9">
          {(
            [
              "left-0 top-0 border-l-2 border-t-2",
              "right-0 top-0 border-r-2 border-t-2",
              "left-0 bottom-0 border-l-2 border-b-2",
              "right-0 bottom-0 border-r-2 border-b-2",
            ] as const
          ).map((c, i) => (
            <span
              key={i}
              className={`absolute h-2.5 w-2.5 ${c}`}
              style={{ borderColor: "var(--accent)" }}
            />
          ))}
        </div>
      ) : mode === "text" ? (
        <div className="h-5 w-px" style={{ background: "var(--accent)" }} />
      ) : (
        <div
          className="h-2 w-2 rounded-full"
          style={{
            background: "transparent",
            boxShadow: "0 0 0 1.5px var(--muted)",
          }}
        />
      )}
    </div>
  );
}
