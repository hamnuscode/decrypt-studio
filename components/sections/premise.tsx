import { Container, Kicker, Section } from "../primitives";
import { DecryptText } from "../decrypt-text";
import { Reveal } from "../reveal";
import { PREMISE_POINTS } from "@/lib/content";

export function Premise() {
  return (
    <Section id="premise">
      <Container>
        <Reveal>
          <Kicker>THE PREMISE</Kicker>
        </Reveal>
        <DecryptText
          as="h2"
          text="Every hard problem is just something not yet decoded."
          accent="decoded"
          className="font-display mt-5 max-w-3xl text-[clamp(1.9rem,4.4vw,3rem)]"
        />
        <Reveal delay={0.05}>
          <p className="mt-7 max-w-2xl text-[clamp(1rem,1.4vw,1.12rem)] leading-relaxed text-muted">
            Most studios can build the easy version. The screen that looks right in a demo.
            The flow that works when nothing goes wrong. The real work starts where the spec
            runs out. The edge cases. The legacy system nobody documented. The payment flow
            that has to be right every single time. That is the part we are built for.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {PREMISE_POINTS.map((point, i) => (
            <Reveal key={point.label} delay={i * 0.08} className="bg-surface">
              <div className="group h-full p-7 transition-colors hover:bg-surface-2" data-cursor="lock">
                <span className="font-mono text-xs text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <DecryptText
                  as="h3"
                  text={point.label}
                  trigger="hover"
                  className="font-display mt-4 block text-lg text-text"
                  options={{ speed: 22, stepPerChar: 1 }}
                />
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{point.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
