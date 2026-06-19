import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Features", href: "/#features" },
  { label: "Search Demo", href: "/search" },
  { label: "Knowledge Graph", href: "/graph" },
  { label: "SPARQL Lab", href: "/sparql" },
  { label: "Project Context", href: "/about" },
];

export function LandingNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/"><Logo /></Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-accent transition"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            to="/search"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            style={{ background: "var(--gradient-brand)", boxShadow: "var(--shadow-soft)" }}
          >
            Start Search <ArrowRight size={14} />
          </Link>
          <button
            className="md:hidden grid h-9 w-9 place-items-center rounded-lg border border-border"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-accent"
            >
              {l.label}
            </a>
          ))}
          <Link to="/search" className="block rounded-md px-3 py-2 text-sm font-semibold text-primary">
            Start Search →
          </Link>
        </div>
      )}
    </header>
  );
}
