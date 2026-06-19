import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Search,
  Network,
  Layers,
  FileText,
  Code2,
  Database,
  CheckCircle2,
  Info,
  Menu,
  X,
  Bell,
  User,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { motion } from "framer-motion";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/search", label: "Search Assistant", icon: Search },
  { to: "/graph", label: "Knowledge Graph", icon: Network },
  { to: "/categories", label: "Categories", icon: Layers },
  { to: "/sources", label: "Sources", icon: FileText },
  { to: "/sparql", label: "SPARQL Lab", icon: Code2 },
  { to: "/admin", label: "Admin Data", icon: Database },
  { to: "/evaluation", label: "Evaluation", icon: CheckCircle2 },
  { to: "/about", label: "Project Context", icon: Info },
];

export function AppShell({ children, title, subtitle }: { children: ReactNode; title?: string; subtitle?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-sidebar-border bg-sidebar transition-transform lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-sidebar-border">
          <Link to="/"><Logo /></Link>
          <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: "var(--gradient-brand)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={17} className="relative z-10 shrink-0" />
                <span className="relative z-10 truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-4 left-3 right-3 rounded-xl border border-sidebar-border bg-card p-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="h-2 w-2 rounded-full bg-knowledge animate-pulse" />
            <span className="font-medium text-foreground">Knowledge Graph</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
            86 rules · 5 sources synced
          </p>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/80 backdrop-blur px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              className="lg:hidden grid h-9 w-9 place-items-center rounded-lg border border-border"
              onClick={() => setOpen(true)}
              aria-label="Menu"
            >
              <Menu size={16} />
            </button>
            <div className="min-w-0">
              {title && <h1 className="text-base sm:text-lg font-bold truncate">{title}</h1>}
              {subtitle && <p className="text-xs text-muted-foreground truncate hidden sm:block">{subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-xs text-muted-foreground">
              {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
            </span>
            <ThemeToggle />
            <button className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card hover:bg-accent transition" aria-label="Notifications">
              <Bell size={16} />
            </button>
            <div
              className="grid h-9 w-9 place-items-center rounded-full text-white text-xs font-bold"
              style={{ background: "var(--gradient-brand)" }}
            >
              <User size={15} />
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        <footer className="border-t border-border px-6 py-4 text-center text-xs text-muted-foreground">
          Smart Academic Policy Assistant · Semantic Web Final Project
        </footer>
      </div>
    </div>
  );
}
