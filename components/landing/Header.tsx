"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[color:var(--design-rule)] bg-background/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[var(--design-container)] items-center justify-between px-6 py-4 lg:px-10">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-[color:var(--design-ink)]"
        >
          CABAL
          <span className="ml-1 font-mono text-[10px] font-normal tracking-widest text-[color:var(--cabal-accent)] opacity-70">
            v0.1
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {[
            { label: "MODES", href: "#scan-modes" },
            { label: "SCANNER", href: "#project-cards" },
            { label: "AGENT", href: "#ai-agent" }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--design-muted)] transition-colors hover:text-[color:var(--design-ink)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/app"
            className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--cabal-accent)] transition-opacity hover:opacity-80 sm:block"
          >
            Open terminal →
          </Link>
          <ThemeToggle variant="icon" />
        </div>
      </nav>
    </header>
  );
}
