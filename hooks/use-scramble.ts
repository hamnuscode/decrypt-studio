"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&/<>=*アカサタナﾊﾐ";

export type ScrambleChar = { char: string; settled: boolean; space: boolean };

export type UseScrambleOptions = {
  /** speed in ms per frame; lower is faster */
  speed?: number;
  /** frames before the first character settles */
  delay?: number;
  /** frames added per character index (controls the left-to-right sweep) */
  stepPerChar?: number;
  /** how long (frames) each char scrambles before it settles */
  scrambleFor?: number;
  /** gate the animation; flips from false to true to fire (e.g. on view) */
  play?: boolean;
};

/**
 * Resolves `target` from ciphertext to plaintext, character by character.
 * Returns per-character state so the caller can color un-settled glyphs
 * with the cipher hue. Honors prefers-reduced-motion (instant settle).
 */
export function useScramble(
  target: string,
  opts: UseScrambleOptions = {}
): { chars: ScrambleChar[]; done: boolean } {
  const {
    speed = 26,
    delay = 2,
    stepPerChar = 1.6,
    scrambleFor = 7,
    play = true,
  } = opts;

  const settledState = (): ScrambleChar[] =>
    target.split("").map((c) => ({ char: c, settled: true, space: c === " " }));

  const [chars, setChars] = useState<ScrambleChar[]>(settledState);
  const [done, setDone] = useState(true);
  const raf = useRef<number>(0);
  const lastTick = useRef<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !play) {
      // sync from an external system (matchMedia / play gate); intentional.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setChars(settledState());
      setDone(true);
      return;
    }

    const letters = target.split("");
    const settleAt = letters.map((_, i) =>
      Math.round(delay + i * stepPerChar + scrambleFor)
    );
    const maxFrame = settleAt.length ? Math.max(...settleAt) : 0;

    let frame = 0;
    setDone(false);

    const tick = (now: number) => {
      if (now - lastTick.current >= speed) {
        lastTick.current = now;
        const next: ScrambleChar[] = letters.map((ch, i) => {
          if (ch === " ") return { char: " ", settled: true, space: true };
          if (frame >= settleAt[i]) return { char: ch, settled: true, space: false };
          const g = GLYPHS[(Math.floor((now + i * 97) / 29) + i * 7) % GLYPHS.length];
          return { char: g, settled: false, space: false };
        });
        setChars(next);
        frame++;
        if (frame > maxFrame) {
          setChars(letters.map((c) => ({ char: c, settled: true, space: c === " " })));
          setDone(true);
          return;
        }
      }
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, play, speed, delay, stepPerChar, scrambleFor]);

  return { chars, done };
}
