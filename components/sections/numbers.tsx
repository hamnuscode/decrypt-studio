import { Container, Kicker, Section } from "../primitives";
import { DecryptText } from "../decrypt-text";
import { Reveal } from "../reveal";
import { CountUp } from "../count-up";
import { STATS } from "@/lib/content";

export function ByTheNumbers() {
  return (
    <Section id="numbers" className="border-y border-line bg-surface/30">
      <Container>
        <Reveal>
          <Kicker>BY THE NUMBERS</Kicker>
        </Reveal>
        <DecryptText
          as="h2"
          text="The work, counted."
          accent="counted"
          className="font-display mt-5 text-[clamp(1.9rem,4.4vw,3rem)]"
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="bg-surface">
              <div className="h-full p-7">
                <div className="font-display text-[clamp(2.6rem,6vw,3.6rem)] leading-none text-text">
                  <CountUp
                    value={stat.value}
                    prefix={"prefix" in stat ? stat.prefix : ""}
                    suffix={stat.suffix}
                    decimals={"decimals" in stat ? stat.decimals : 0}
                  />
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <p className="mt-6 font-mono text-[12px] text-muted">
            Figures current as of 2026.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
