"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";


const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Work & Education" },
  { href: "#contact", label: "Contact" },
];

function scrollToHash(href: string) {
  const el = document.querySelector(href);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function TopNav() {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string>("home");

  // Active section tracking (IntersectionObserver)
  React.useEffect(() => {
    const ids = LINKS.map((l) => l.href.replace("#", "")).filter(Boolean);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // pick the entry most in view
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (visible?.target?.id) setActive(visible.target.id);
      },
      { root: null, threshold: [0.15, 0.25, 0.35], rootMargin: "-20% 0px -60% 0px" }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Optional: lock background scroll when mobile menu is open
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close on ESC
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function onNavClick(e: React.MouseEvent, href: string) {
    e.preventDefault();
    setOpen(false);

    // Let the menu close render, then scroll
    requestAnimationFrame(() => {
      scrollToHash(href);
      history.replaceState(null, "", href);
    });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mt-4 rounded-2xl border border-slate-200/70 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
          <div className="flex items-center justify-between px-3 py-3 sm:px-4">
            {/* Brand */}
            <a
              href="#home"
              onClick={(e) => onNavClick(e, "#home")}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-white"
            >
              Dr. Rima Tumah
            </a>

           {/* Desktop links */}
<nav className="hidden sm:flex items-center gap-1">
  {LINKS.filter((l) => l.href !== "#home").map((l) => {
    const id = l.href.replace("#", "");
    const isActive = active === id;

    return (
      <a
        key={l.href}
        href={l.href}
        onClick={(e) => onNavClick(e, l.href)}
        className={cn(
          "relative rounded-xl px-3 py-2 text-sm font-medium transition",
          isActive ? "text-teal-700" : "text-slate-700 hover:text-slate-900"
        )}
      >
        {l.label}

        {isActive ? (
          <motion.span
            layoutId="nav-underline"
            className="pointer-events-none absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-teal-600"
            transition={{ type: "spring", stiffness: 500, damping: 40 }}
          />
        ) : null}
      </a>
    );
  })}
</nav>


            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200/70 bg-white/70 text-slate-900 shadow-sm transition hover:bg-white sm:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile panel */}
          {open ? (
            <div className="sm:hidden">
              <div className="px-3 pb-3">
                <div className="grid gap-2">
                  {LINKS.filter((l) => l.href !== "#home").map((l) => {
                    const id = l.href.replace("#", "");
                    const isActive = active === id;
                    return (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={(e) => onNavClick(e, l.href)}
                        className={cn(
                          "rounded-xl border px-3 py-3 text-sm font-medium shadow-sm transition",
                          isActive
                            ? "border-teal-200/70 bg-teal-50 text-teal-800"
                            : "border-slate-200/70 bg-white/70 text-slate-900 hover:bg-white"
                        )}
                      >
                        {l.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Backdrop click-to-close (mobile only) */}
      {open ? (
        <button
          aria-label="Close menu"
          className="fixed inset-0 -z-10 sm:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </header>
  );
}
