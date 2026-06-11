import { Container, Kicker, Section } from "../primitives";
import { DecryptText } from "../decrypt-text";
import { Reveal } from "../reveal";
import { SERVICES_BUILD, SERVICES_PAYMENTS } from "@/lib/content";

function ServiceCard({
  label,
  body,
  featured,
}: {
  label: string;
  body: string;
  featured?: boolean;
}) {
  return (
    <div
      data-cursor="lock"
      className="card group h-full overflow-hidden rounded-lg p-6"
    >
      {/* accent sweep on hover */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
      <DecryptText
        as="h4"
        text={label}
        trigger="hover"
        className={`font-mono text-sm tracking-tight ${featured ? "text-accent" : "text-text"}`}
        options={{ speed: 20, stepPerChar: 0.9 }}
      />
      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{body}</p>
    </div>
  );
}

function Group({
  name,
  emphasis,
  children,
}: {
  name: string;
  emphasis?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-5 flex items-center gap-3">
        <span className="font-mono text-[12px] uppercase tracking-[0.2em] text-muted">
          {emphasis ? <span className="text-accent">·</span> : "·"} {name}
        </span>
        {emphasis && (
          <span className="rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
            specialty
          </span>
        )}
        <span className="h-px flex-1 bg-line" />
      </div>
      {children}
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
          text="Strategy, design, and engineering under one roof."
          className="font-display mt-5 max-w-3xl text-[clamp(1.9rem,4.4vw,3rem)]"
        />
        <Reveal delay={0.05}>
          <p className="mt-6 max-w-2xl text-[clamp(1rem,1.4vw,1.12rem)] leading-relaxed text-muted">
            One team takes you from a rough idea to something live. No handoffs between
            agencies, no translation lost in between.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-10">
          {/* Build */}
          <Reveal>
            <Group name={SERVICES_BUILD.group}>
              <div className="grid gap-4">
                {SERVICES_BUILD.items.map((s) => (
                  <ServiceCard key={s.label} label={s.label} body={s.body} />
                ))}
              </div>
            </Group>
          </Reveal>

          {/* Payments, the specialty */}
          <Reveal delay={0.08}>
            <Group name={SERVICES_PAYMENTS.group} emphasis>
              <div className="grid gap-4 sm:grid-cols-2">
                {SERVICES_PAYMENTS.items.map((s) => (
                  <ServiceCard key={s.label} label={s.label} body={s.body} featured />
                ))}
              </div>
            </Group>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
