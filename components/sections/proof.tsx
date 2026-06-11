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

export function Proof() {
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

        <div className="mt-16 border-l border-line pl-6 sm:pl-10">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.company} delay={i * 0.05}>
              <article className="group relative pb-14 last:pb-0">
                {/* node */}
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border border-accent bg-bg transition-colors group-hover:bg-accent sm:-left-[47px]" />

                <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-[12px] text-accent">{t.date}</span>
                  <span className="text-muted">·</span>
                  <span className="font-mono text-[13px] text-text">{t.company}</span>
                  <span className="text-muted">·</span>
                  <span className="font-mono text-[12px] text-muted">{t.project}</span>
                </header>

                <blockquote className="mt-4 max-w-2xl text-[clamp(1.05rem,1.8vw,1.35rem)] font-light leading-relaxed text-text">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <footer className="mt-4 flex items-center gap-3">
                  {/* logo slot */}
                  <span className="flex h-9 w-9 items-center justify-center rounded border border-line bg-surface font-mono text-[13px] text-muted">
                    {t.company.charAt(0)}
                  </span>
                  <span className="text-[14px] text-muted">
                    <span className="text-text">{t.person}</span>, {t.role}
                  </span>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-4 font-mono text-[11px] leading-relaxed text-muted/70">
            {"// sample testimonials · replace with real quotes, names, and logos before launch"}
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
