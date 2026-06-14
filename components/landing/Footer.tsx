import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--design-rule)] bg-background">
      <div className="mx-auto max-w-[var(--design-container)] px-6 py-12 lg:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-[color:var(--design-ink)]">
              CABAL
            </span>
            <p className="mt-2 max-w-xs font-body text-sm leading-relaxed text-[color:var(--design-muted)]">
              Scan. Filter. Execute.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              { label: "About", href: "/about" },
              { label: "Privacy", href: "/privacy" },
              { label: "Terms", href: "/terms" },
              { label: "Contact", href: "/contact" }].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[color:var(--design-muted)] transition-colors hover:text-[color:var(--design-ink)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-1 border-t border-[color:var(--design-rule)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[10px] tracking-wider text-[color:var(--design-muted)]/60">
            © {new Date().getFullYear()} CABAL Terminal
          </span>
          <span className="font-mono text-[10px] tracking-wider text-[color:var(--design-muted)]/60">
            build 0.1.0 · Solana · Base
          </span>
        </div>
      </div>
    </footer>
  );
}
