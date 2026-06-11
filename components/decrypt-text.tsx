"use client";

import { ElementType, useEffect, useRef, useState } from "react";
import { useScramble, type UseScrambleOptions } from "@/hooks/use-scramble";
import { cn } from "@/lib/utils";

type Trigger = "load" | "view" | "hover";

type DecryptTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** substring rendered in accent green once settled (the word that "pops") */
  accent?: string;
  trigger?: Trigger;
  /** scramble tuning */
  options?: UseScrambleOptions;
};

/**
 * Renders `text` as the Decrypt decode effect: ciphertext (cipher blue) that
 * resolves into plaintext. `view` fires once on scroll-in, `load` fires on
 * mount, `hover` re-fires on pointer enter. Reduced motion settles instantly.
 */
export function DecryptText({
  text,
  as: Tag = "span",
  className,
  accent,
  trigger = "view",
  options,
}: DecryptTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [play, setPlay] = useState(trigger === "load");
  const [hoverKey, setHoverKey] = useState(0);

  // view trigger: fire once when the element scrolls into view
  useEffect(() => {
    if (trigger !== "view") return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [trigger]);

  const { chars } = useScramble(text, { ...options, play });

  // accent substring → [start, end)
  const accentStart = accent ? text.indexOf(accent) : -1;
  const accentEnd = accentStart >= 0 ? accentStart + accent!.length : -1;

  const handleHover = () => {
    if (trigger !== "hover") return;
    setPlay(false);
    setHoverKey((k) => k + 1);
    // re-arm on next frame
    requestAnimationFrame(() => setPlay(true));
  };

  return (
    <Tag
      ref={ref}
      className={cn(className)}
      onMouseEnter={trigger === "hover" ? handleHover : undefined}
      aria-label={text}
      data-hover={hoverKey}
    >
      <span aria-hidden="true">
        {chars.map((c, i) => {
          if (c.space) return " ";
          const inAccent = i >= accentStart && i < accentEnd;
          return (
            <span
              key={i}
              className={
                !c.settled
                  ? "glyph-cipher"
                  : inAccent
                    ? "glyph-accent"
                    : undefined
              }
            >
              {c.char}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
