"use client";

import { motion } from "motion/react";
import { Container } from "./primitives";
import { DecryptText } from "./decrypt-text";
import { RobotScene } from "./robot-scene";

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const, delay: 0.15 + i * 0.08 },
  }),
};

const MICRO = ["full stack apps", "animated sites", "24h landing pages"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-[clamp(5rem,12vw,9rem)] md:pt-32"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* left column */}
          <div className="relative z-10">
            <motion.div
              custom={0}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5"
            >
              <span className="kicker !tracking-[0.18em]">
                <span className="text-accent">{"//"}</span> tempe, arizona · building since 2022
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(2.6rem,7vw,5.4rem)]">
              <DecryptText
                text="We decode"
                as="span"
                trigger="load"
                accent="decode"
                className="block"
                options={{ speed: 24, stepPerChar: 1.4 }}
              />
              <DecryptText
                text="what others cannot."
                as="span"
                trigger="load"
                className="block text-muted"
                options={{ speed: 24, delay: 8, stepPerChar: 1.2 }}
              />
            </h1>

            <motion.p
              custom={3}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mt-7 max-w-xl text-[clamp(1rem,1.5vw,1.18rem)] leading-relaxed text-muted"
            >
              Decrypt is a product studio in Arizona. We build the apps, websites,
              interfaces, and payment systems that other teams call impossible. You bring
              the hard problem. We turn it into something people can use.
            </motion.p>

            <motion.div
              custom={4}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#start"
                data-cursor="lock"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-[14px] font-medium text-bg shadow-[0_8px_24px_-10px_color-mix(in_oklab,var(--accent)_70%,transparent)] transition-[filter,box-shadow] duration-300 hover:brightness-110"
              >
                Start a project
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#how"
                data-cursor="lock"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-[14px] text-text transition-colors hover:border-accent/50 hover:bg-surface"
              >
                See how we work
                <span className="text-accent transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </motion.div>

            <motion.ul
              custom={5}
              variants={fade}
              initial="hidden"
              animate="show"
              className="mt-9 flex flex-wrap gap-x-7 gap-y-2"
            >
              {MICRO.map((m) => (
                <li key={m} className="kicker">
                  <span className="text-accent">{"//"}</span> {m}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* right column: robot panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="relative"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-line bg-[#070710] [background-image:radial-gradient(120%_90%_at_50%_0%,#171432_0%,#070710_60%)] md:aspect-[4/5] lg:aspect-square">
              {/* status chip */}
              <div className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-line bg-bg/70 px-3 py-1.5 backdrop-blur">
                <span className="status-dot h-2 w-2 rounded-full bg-accent" />
                <span className="font-mono text-[12px] tracking-wide text-text">
                  decoder · online
                </span>
              </div>
              {/* corner ticks */}
              <CornerTicks />
              <RobotScene className="absolute inset-0" />
            </div>
          </motion.div>
        </div>
      </Container>

      {/* bottom fade into page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
    </section>
  );
}

function CornerTicks() {
  const corners = [
    "left-3 top-3 border-l border-t",
    "right-3 top-3 border-r border-t",
    "left-3 bottom-3 border-l border-b",
    "right-3 bottom-3 border-r border-b",
  ];
  return (
    <>
      {corners.map((c, i) => (
        <span
          key={i}
          aria-hidden
          className={`pointer-events-none absolute z-10 h-4 w-4 border-accent/40 ${c}`}
        />
      ))}
    </>
  );
}
