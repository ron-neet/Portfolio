"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  Search,
  X,
} from "lucide-react";
import { navItems, projects, siteConfig } from "@/data/site";

type CommandItem = {
  id: string;
  label: string;
  group: "Navigate" | "Projects" | "Connect";
  hint: string;
  keywords: string;
  icon: "arrow" | "github" | "mail" | "download" | "external";
  run: () => void;
};

function jumpTo(href: string, reduce: boolean) {
  const el = document.getElementById(href.slice(1));
  if (el) {
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", href);
  }
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const items = useMemo<CommandItem[]>(() => {
    const go = (href: string) => jumpTo(href, Boolean(reduce));
    const nav: CommandItem[] = [
      ...navItems.map((item) => ({
        id: `nav-${item.href}`,
        label: item.label,
        group: "Navigate" as const,
        hint: item.href,
        keywords: item.label,
        icon: "arrow" as const,
        run: () => go(item.href),
      })),
      ...[
        { label: "Overview", href: "#overview" },
        { label: "All Projects", href: "#all-projects" },
        { label: "Certifications", href: "#certifications" },
        { label: "Engineering", href: "#engineering" },
      ].map((item) => ({
        id: `nav-${item.href}`,
        label: item.label,
        group: "Navigate" as const,
        hint: item.href,
        keywords: item.label,
        icon: "arrow" as const,
        run: () => go(item.href),
      })),
    ];

    const projectItems: CommandItem[] = projects.map((project, index) => ({
      id: `project-${project.name}`,
      label: project.name,
      group: "Projects",
      hint: project.context,
      keywords: `${project.name} ${project.context} ${project.imageLabel} ${project.technologies.join(" ")}`,
      icon: "arrow",
      run: () => {
        go("#all-projects");
        window.setTimeout(
          () => window.dispatchEvent(new CustomEvent("open-project", { detail: index })),
          reduce ? 0 : 420
        );
      },
    }));

    const connect: CommandItem[] = [
      {
        id: "cv",
        label: "Download CV",
        group: "Connect",
        hint: siteConfig.cvFileName,
        keywords: "cv resume download pdf",
        icon: "download",
        run: () => {
          const a = document.createElement("a");
          a.href = siteConfig.cvPath;
          a.download = siteConfig.cvFileName;
          a.click();
        },
      },
      {
        id: "email",
        label: siteConfig.email,
        group: "Connect",
        hint: "Email",
        keywords: "email contact mail",
        icon: "mail",
        run: () => {
          window.location.href = `mailto:${siteConfig.email}`;
        },
      },
      ...[
        { label: "GitHub", href: siteConfig.github },
        { label: "LinkedIn", href: siteConfig.linkedin },
        { label: "Facebook", href: siteConfig.facebook },
        { label: "Instagram", href: siteConfig.instagram },
      ].map((s) => ({
        id: `social-${s.label}`,
        label: s.label,
        group: "Connect" as const,
        hint: "Opens in new tab",
        keywords: `${s.label} social`,
        icon: (s.label === "GitHub" ? "github" : "external") as CommandItem["icon"],
        run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
    ];

    return [...nav, ...projectItems, ...connect];
  }, [reduce]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => `${item.label} ${item.hint} ${item.keywords}`.toLowerCase().includes(q));
  }, [items, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
  }, []);

  const activate = useCallback(
    (item: CommandItem | undefined) => {
      if (!item) return;
      close();
      item.run();
    },
    [close]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelected(0);
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  const onDialogKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      activate(filtered[selected]);
    } else if (event.key === "Tab" && dialogRef.current) {
      const focusables = [...dialogRef.current.querySelectorAll<HTMLElement>("input, button")];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[10vh] sm:pt-[14vh]"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close quick navigation"
            onClick={close}
            className="absolute inset-0 bg-[#080A0C]/80 backdrop-blur-sm"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            onKeyDown={onDialogKeyDown}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[620px] overflow-hidden border border-white/15 bg-[#101418]/95 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 flex-none text-[var(--accent)]" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or link..."
                aria-label="Search sections, projects, and links"
                className="w-full bg-transparent text-[15px] text-[var(--text)] placeholder:text-[var(--dim)] focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="flex h-7 w-7 flex-none items-center justify-center border border-white/10 text-[var(--dim)] transition-colors hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[min(58vh,520px)] overflow-y-auto px-2 py-3" role="listbox" aria-label="Results">
              {filtered.length === 0 ? (
                <p className="px-4 py-10 text-center font-mono text-[11px] tracking-[0.12em] text-[var(--dim)] uppercase">
                  No matching destinations
                </p>
              ) : (
                filtered.map((item, index) => {
                  const showGroup = item.group !== lastGroup;
                  lastGroup = item.group;
                  const isSelected = index === selected;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <p className="px-3 pt-3 pb-1.5 font-mono text-[9px] tracking-[0.18em] text-[var(--dim)] uppercase">
                          {item.group}
                        </p>
                      )}
                      <button
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onMouseEnter={() => setSelected(index)}
                        onClick={() => activate(item)}
                        className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "bg-[var(--accent)]/10 text-[var(--text)]"
                            : "text-[var(--muted)] hover:bg-white/[0.03]"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 flex-none items-center justify-center border ${
                            isSelected
                              ? "border-[var(--accent)]/50 text-[var(--accent)]"
                              : "border-white/10 text-[var(--dim)]"
                          }`}
                        >
                          {item.icon === "github" ? (
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : item.icon === "mail" ? (
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : item.icon === "download" ? (
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : item.icon === "external" ? (
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </span>
                        <span className="flex-1 truncate text-[14px]">{item.label}</span>
                        <span className="hidden truncate font-mono text-[10px] tracking-[0.06em] text-[var(--dim)] sm:inline">
                          {item.hint}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 font-mono text-[9px] tracking-[0.12em] text-[var(--dim)] uppercase">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span className="text-[var(--accent)]">{siteConfig.shortName} / quick jump</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
