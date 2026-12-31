"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { navItems } from "@/data/site";

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, {
    stiffness: reduce ? 2000 : 180,
    damping: reduce ? 100 : 30,
    restDelta: 0.001,
  });
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((section) => obs.observe(section));
    return () => obs.disconnect();
  }, []);

  const jump = (href: string) => {
    const el = document.getElementById(href.slice(1));
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", href);
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent)] to-[var(--accent-cyan)]"
        style={{ scaleX: width }}
      />
      <nav
        aria-label="Section progress"
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex 2xl:right-7"
      >
        {navItems.map((item) => {
          const id = item.href.slice(1);
          const isActive = active === id;
          return (
            <button
              key={item.href}
              type="button"
              aria-label={`Jump to ${item.label}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => jump(item.href)}
              className="group flex items-center gap-3 py-1"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.14em] uppercase transition-all duration-300 ${
                  isActive
                    ? "translate-x-0 text-[var(--accent)] opacity-100"
                    : "translate-x-1 text-[var(--dim)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block transition-all duration-300 ${
                  isActive
                    ? "h-6 w-[3px] bg-[var(--accent)] shadow-[0_0_10px_rgba(182,243,107,0.5)]"
                    : "h-2 w-[2px] bg-white/25 group-hover:h-4 group-hover:bg-[var(--accent-cyan)]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
