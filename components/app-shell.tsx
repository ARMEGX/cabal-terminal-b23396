"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { signOut } from "@/lib/auth-client";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";
import type { SessionContext } from "@/lib/server/auth-utils";
import {
  LayoutDashboard,
  Radar,
  Bell,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Zap} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  dashboard: <LayoutDashboard className="h-4 w-4" />,
  terminal: <Radar className="h-4 w-4" />,
  alerts: <Bell className="h-4 w-4" />,
  kols: <Users className="h-4 w-4" />,
  settings: <Settings className="h-4 w-4" />};

function getNavIcon(label: string): React.ReactNode {
  const key = label.toLowerCase();
  for (const [k, icon] of Object.entries(ICON_MAP)) {
    if (key.includes(k)) return icon;
  }
  return <Zap className="h-4 w-4" />;
}

export function AppShell({
  children,
  session,
  navItems = [{ href: "/app", label: "Dashboard" }],
  brand = "CABAL"}: {
  children: ReactNode;
  session: SessionContext;
  navItems?: Array<{ href: string; label: string }>;
  brand?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  async function onSignOut() {
    setSigningOut(true);
    await signOut();
    router.push("/login");
    router.refresh();
  }

  const sidebar = (
    <>
      {/* Brand */}
      <div className="flex h-14 items-center gap-2 border-b border-border px-4">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-[color:var(--design-accent)]">
          <Zap className="h-4 w-4 text-[color:var(--design-accent-foreground)]" />
        </div>
        <span className="font-display text-sm font-bold uppercase tracking-[0.15em] text-foreground">
          {brand}
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 p-3">
        {navItems.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/app" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-2.5 rounded px-3 py-2 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
              )}
            >
              {getNavIcon(item.label)}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="border-t border-border p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span
            className="truncate text-xs text-muted-foreground"
            title={session.email}
          >
            {session.email}
          </span>
          <ThemeToggle variant="icon" />
        </div>
        <button
          type="button"
          onClick={onSignOut}
          disabled={signingOut}
          data-testid="sign-out-btn"
          className="flex w-full items-center justify-center gap-1.5 rounded border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-60"
        >
          <LogOut className="h-3 w-3" />
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-border bg-card md:flex">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-64 flex-col border-r border-border bg-card">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-2 top-3 rounded p-1 text-muted-foreground hover:text-foreground"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur-sm md:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded p-1 text-muted-foreground hover:text-foreground md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-display text-sm font-bold uppercase tracking-[0.12em] text-foreground md:hidden">
              {brand}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-muted-foreground md:inline">
              {session.email}
            </span>
            <ThemeToggle variant="icon" />
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
