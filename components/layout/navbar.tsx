"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Command, Download, X } from "lucide-react";
import { navItems, siteConfig } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navItems.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    const el = document.getElementById(href.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", href);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "border-b border-white/10 bg-[#080A0C]/88 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
          aria-label="Primary"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("#home");
            }}
            className="relative z-10 flex items-center gap-3"
            aria-label="Ronit Shrestha — go to home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-white/15 bg-[#101418] font-display text-[13px] font-bold tracking-[0.04em] text-[var(--text)]">
              {siteConfig.shortName}
              <span className="absolute -top-[3px] -right-[3px] h-[5px] w-[5px] bg-[var(--accent)]" />
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] uppercase sm:inline">
              {siteConfig.name}
            </span>
          </a>

          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((l) => {
              const isActive = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.href);
                  }}
                  className={`relative py-2 font-mono text-[10px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 xl:text-[11px] ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {l.label}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-0 h-px w-full bg-[var(--accent)]" />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Open quick navigation"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              className="hidden items-center gap-2 border border-white/12 px-3 py-2.5 font-mono text-[10px] tracking-[0.12em] text-[var(--dim)] uppercase transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)] sm:inline-flex"
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              K
            </button>
            <a
              href={siteConfig.cvPath}
              download={siteConfig.cvFileName}
              className="hidden items-center gap-2 border border-white/15 px-3.5 py-2.5 font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] xl:inline-flex"
              aria-label="Download CV"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              CV
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go("#contact");
              }}
              className="hidden items-center gap-2 border border-[var(--accent)]/45 bg-[var(--accent)]/8 px-4 py-2.5 font-display text-[11px] font-bold tracking-[0.12em] text-[var(--accent)] uppercase transition-all hover:bg-[var(--accent)] hover:text-[#080A0C] sm:inline-flex"
            >
              Contact
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative z-10 inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:hidden"
            >
              {open ? (
                <X className="h-5 w-5" />
              ) : (
                <span className="flex flex-col gap-[5px]" aria-hidden="true">
                  <span className="block h-[1.5px] w-5 bg-current" />
                  <span className="block h-[1.5px] w-5 bg-current" />
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#080A0C] tech-grid-fine"
          >
            <div className="mx-auto flex min-h-full max-w-[1600px] flex-col px-5 pt-28 pb-10 sm:px-8 lg:px-12">
              <div className="grid flex-1 gap-10 lg:grid-cols-[1fr_320px] lg:items-end">
                <div>
                  <p className="section-eyebrow mb-6">Navigation</p>
                  <div className="flex flex-col">
                    {navItems.map((l, i) => (
                      <motion.a
                        key={l.href}
                        href={l.href}
                        onClick={(e) => {
                          e.preventDefault();
                          go(l.href);
                        }}
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: reduce ? 0 : 0.03 + i * 0.035,
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group flex items-baseline gap-4 border-b border-white/10 py-3.5 sm:py-4"
                      >
                        <span className="font-mono text-[10px] text-[var(--dim)]">
                          0{i + 1}
                        </span>
                        <span className="font-display text-[clamp(1.9rem,6vw,4rem)] font-700 leading-[0.95] tracking-[-0.04em] text-[var(--text)] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[var(--accent)]">
                          {l.label}
                        </span>
                      </motion.a>
                    ))}
                  </div>
                </div>
                <div className="border-t border-white/10 pt-6 lg:border-t-0 lg:pt-0">
                  <p className="section-eyebrow mb-5">Get in touch</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="break-all text-[15px] text-[var(--text)] underline decoration-white/20 underline-offset-4 hover:decoration-[var(--accent)]"
                  >
                    {siteConfig.email}
                  </a>
                  <p className="mt-3 text-[13px] text-[var(--muted)]">
                    {siteConfig.location}
                  </p>
                  <div className="mt-7 grid grid-cols-2 gap-3">
                    {[
                      { label: "GitHub", href: siteConfig.github },
                      { label: "LinkedIn", href: siteConfig.linkedin },
                      { label: "Facebook", href: siteConfig.facebook },
                      { label: "Instagram", href: siteConfig.instagram },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between border border-white/10 px-3 py-2.5 font-mono text-[11px] text-[var(--muted)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                      >
                        {s.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                  <a href={siteConfig.cvPath} download={siteConfig.cvFileName} className="btn-accent mt-7 w-full">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
