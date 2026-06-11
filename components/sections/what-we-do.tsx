import { Container, Kicker, Section } from "../primitives";
import { DecryptText } from "../decrypt-text";
import { Reveal } from "../reveal";
import { PROMISES, SERVICES } from "@/lib/content";

function ServiceCard({ label, body }: { label: string; body: string }) {
  return (
    <div data-cursor="lock" className="card group h-full overflow-hidden rounded-lg p-6">
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
      <h4 className="font-mono text-sm tracking-tight text-text">{label}</h4>
      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{body}</p>
    </div>
  );
}

export function WhatWeDo() {
  return (
    <Section id="what">
      <Container>
        <Reveal>
          <Kicker>WHAT WE DO</Kicker>
        </Reveal>
        <DecryptText
          as="h2"
          text="Design, build, and ship, all under one roof."
          accent="ship"
          className="font-display mt-5 max-w-3xl text-[clamp(1.9rem,4.4vw,3rem)]"
        />
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-2xl text-[clamp(1rem,1.4vw,1.12rem)] leading-relaxed text-muted">
            One team takes you from a rough idea to something live. Full stack apps,
            animated sites, mobile, and payment systems. No handoffs between agencies, no
            translation lost in between.
          </p>
        </Reveal>

        {/* service grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.label} delay={(i % 3) * 0.06}>
              <ServiceCard label={s.label} body={s.body} />
            </Reveal>
          ))}
        </div>

        {/* promises strip */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {PROMISES.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.07}>
              <div className="h-full rounded-lg border border-accent/25 bg-accent/[0.04] p-6">
                <div className="flex items-center gap-2">
                  <span className="text-accent">→</span>
                  <h4 className="font-mono text-sm text-accent">{p.label}</h4>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
