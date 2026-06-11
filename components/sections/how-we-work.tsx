"use client";

import { motion } from "motion/react";
import { Container, Kicker, Section } from "../primitives";
import { DecryptText } from "../decrypt-text";
import { Reveal } from "../reveal";
import { PROCESS_STEPS } from "@/lib/content";

export function HowWeWork() {
  return (
    <Section id="how">
      <Container>
        <Reveal>
          <Kicker>HOW WE WORK</Kicker>
        </Reveal>
        <DecryptText
          as="h2"
          text="From signal to shipped, without the handoffs."
          accent="shipped"
          className="font-display mt-5 max-w-3xl text-[clamp(1.9rem,4.4vw,3rem)]"
        />

        <div className="relative mt-16 grid gap-y-12 md:grid-cols-4 md:gap-x-6">
          {/* connecting line that draws in */}
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 top-[7px] hidden h-px w-full origin-left bg-line md:block"
          />
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.1} className="relative">
              <span className="absolute -top-0.5 left-0 hidden h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-accent bg-bg md:block" />
              <div className="md:pt-8">
                <span className="font-mono text-sm text-accent">{step.n}</span>
                <DecryptText
                  as="h3"
                  text={step.label}
                  className="font-display mt-2 block text-xl text-text"
                  options={{ speed: 22 }}
                />
                <p className="mt-3 max-w-[26ch] text-[15px] leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
