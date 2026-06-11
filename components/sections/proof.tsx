import { Container, Kicker, Section } from "../primitives";
import { DecryptText } from "../decrypt-text";
import { Reveal } from "../reveal";
import { TESTIMONIALS } from "@/lib/content";

/*
  BUILD NOTE — these testimonials are SAMPLE placeholders so the section reads
  as real during development. Replace every quote, name, company, and logo with
  genuine ones before this site goes live. Do not present invented quotes as
  real on production.
*/

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[number] }) {
  return (
    <article
      data-cursor="lock"
      className="card flex h-full w-[330px] shrink-0 flex-col rounded-xl p-6 sm:w-[380px]"
    >
      <header className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
        <span className="font-mono text-[12px] text-accent">{t.date}</span>
        <span className="text-muted">·</span>
        <span className="font-mono text-[13px] text-text">{t.company}</span>
      </header>
      <p className="mt-1 font-mono text-[12px] text-muted">{t.project}</p>

      <blockquote className="mt-5 flex-1 text-[15.5px] font-light leading-relaxed text-text">
        &ldquo;{t.quote}&rdquo;
      </blockquote>

      <footer className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className="flex h-9 w-9 items-center justify-center rounded border border-line bg-surface-2 font-mono text-[13px] text-muted">
          {t.company.charAt(0)}
        </span>
        <span className="text-[13.5px] text-muted">
          <span className="text-text">{t.person}</span>, {t.role}
        </span>
      </footer>
    </article>
  );
}

export function Proof() {
  // duplicate the set so the marquee loops seamlessly (-50% == one full set)
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <Section id="proof">
      <Container>
        <Reveal>
          <Kicker>PROOF</Kicker>
        </Reveal>
        <DecryptText
          as="h2"
          text="Teams that trusted us with the hard part."
          accent="trusted"
          className="font-display mt-5 max-w-3xl text-[clamp(1.9rem,4.4vw,3rem)]"
        />
      </Container>

      {/* full-bleed auto-moving carousel */}
      <div className="relative mt-14">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28" />

        <div className="marquee-viewport">
          <div
            className="marquee-track gap-5 px-[var(--gutter)]"
            style={{ ["--marquee-duration" as string]: "55s" }}
          >
            {loop.map((t, i) => (
              <TestimonialCard key={`${t.company}-${i}`} t={t} />
            ))}
          </div>
        </div>
      </div>

      <Container>
        <p className="mt-8 font-mono text-[11px] leading-relaxed text-muted/70">
          {"// sample testimonials · replace with real quotes, names, and logos before launch"}
        </p>
      </Container>
    </Section>
  );
}
