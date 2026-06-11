import { Container } from "./primitives";
import { LogoMark } from "./logo";
import { FOOTER_COLUMNS } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-surface/30">
      <Container className="py-16">
        <div className="flex items-center gap-2 font-mono text-[12px] tracking-[0.2em] text-muted uppercase">
          <span className="status-dot h-1.5 w-1.5 rounded-full bg-accent" />
          {"// all signals decoded"}
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-8 w-8" />
              <span className="font-display text-2xl text-text">decrypt</span>
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
              We decode what others cannot.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  <span className="text-accent">{"//"}</span> {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        data-cursor="lock"
                        className="text-[14px] text-muted transition-colors hover:text-text"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-line pt-6 font-mono text-[12px] text-muted">
          <span>© 2026 Decrypt · Tempe, Arizona</span>
          <a href="#top" data-cursor="lock" className="transition-colors hover:text-text">
            back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
