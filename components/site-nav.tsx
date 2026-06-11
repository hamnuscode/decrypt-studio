"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "./logo";
import { Container } from "./primitives";
import { ThemeToggle } from "./theme-toggle";
import { NAV_LINKS } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled
          ? "border-b border-line bg-bg/72 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" aria-label="Decrypt home" data-cursor="lock">
          <Wordmark withMark />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="lock"
              className="font-mono text-[13px] text-muted transition-colors hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#start"
            data-cursor="lock"
            className="group inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[13px] text-text transition-colors hover:border-accent/50 hover:bg-surface-2"
          >
            Start a project
            <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </div>
      </Container>
    </header>
  );
}
