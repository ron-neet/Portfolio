"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Facebook, Github, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Magnetic } from "@/components/ui/magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

function Crosshair({ className = "" }: { className?: string }) {
  return (
    <span className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-white/35" />
      <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-white/35" />
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 45, damping: 24 });
  const sy = useSpring(my, { stiffness: 45, damping: 24 });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 18);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 18);
  };

  const up = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, ease, delay: d },
        };

  return (
    <section
      id="home"
      onMouseMove={onMouseMove}
      className="relative min-h-[100svh] overflow-hidden bg-[var(--bg)] text-[var(--text)]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 tech-grid opacity-70" />
        <div className="absolute -top-[18%] right-[-8%] h-[620px] w-[620px] rounded-full bg-[var(--accent)]/[0.06] blur-[130px]" />
        <div className="absolute bottom-[-15%] left-[-10%] h-[520px] w-[520px] rounded-full bg-[var(--accent-cyan)]/[0.045] blur-[140px]" />
        <div className="absolute inset-y-0 left-[38%] hidden w-px bg-white/[0.045] lg:block" />
        <div className="absolute inset-x-0 top-[24%] h-px bg-white/[0.045]" />
        <Crosshair className="left-[38%] top-[24%] hidden -translate-x-1/2 -translate-y-1/2 lg:block" />
        <Crosshair className="right-[12%] top-[24%] hidden -translate-x-1/2 -translate-y-1/2 lg:block" />
        <Crosshair className="left-[8%] bottom-[22%] hidden -translate-x-1/2 -translate-y-1/2 lg:block" />
        <div className="scan-line absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/35 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-between px-5 pt-[96px] pb-8 sm:px-8 lg:px-12 lg:pb-10">
        <motion.div
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-4 font-mono text-[10px] tracking-[0.16em] text-[var(--dim)] uppercase"
          {...up(0.05)}
        >
          <span>01 / Personal Portfolio</span>
          <span className="hidden sm:inline">{siteConfig.location} · 27.7172° N, 85.3240° E</span>
          <span className="text-[var(--accent)]">Java / Laravel / DevOps</span>
        </motion.div>

        <div className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-12 lg:gap-8 lg:py-8">
          <div className="relative z-20 lg:col-span-7">
            <motion.p className="section-eyebrow mb-6" {...up(0.12)}>
              {siteConfig.intro}
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 48 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, ease, delay: 0.16 }}
              className="font-display text-[clamp(3.4rem,8vw,8.2rem)] font-700 leading-[0.86] tracking-[-0.06em] text-[var(--text)] uppercase"
            >
              <span className="block">Ronit</span>
              <span className="block">
                Shrestha<span className="text-[var(--accent)]">.</span>
              </span>
            </motion.h1>

            <motion.div className="mt-8 max-w-[700px]" {...up(0.26)}>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[var(--accent)]" />
                <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                  {siteConfig.title}
                </p>
              </div>
              <p className="mt-5 font-display text-[clamp(1.35rem,2.6vw,2.1rem)] font-500 leading-[1.22] tracking-[-0.025em] text-[var(--text)]">
                {siteConfig.headline}
              </p>
              <p className="mt-5 max-w-[600px] text-[15px] leading-8 text-[var(--muted)] sm:text-[17px]">
                A software developer based in Kathmandu, Nepal — building reliable backend systems,
                clean APIs, and scalable digital products.
              </p>
            </motion.div>

            <motion.div className="mt-8 flex flex-wrap gap-2" {...up(0.34)}>
              {siteConfig.roles.map((role, i) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-2 border border-white/10 bg-[var(--surface)]/60 px-3 py-2 font-mono text-[10px] tracking-[0.12em] text-[var(--muted)] uppercase"
                >
                  <span className="text-[var(--accent)]/70">0{i + 1}</span>
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.div className="mt-10 flex flex-wrap items-center gap-3" {...up(0.42)}>
              <Magnetic>
                <a href="#projects" className="btn-accent" data-cursor="hover">
                  View Projects
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn-ghost" data-cursor="hover">
                  Contact Me
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnetic>
              <Magnetic strength={5}>
                <a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFileName}
                  className="hover-link ml-1 px-2 text-[var(--muted)]"
                  data-cursor="hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </motion.div>

            <motion.div className="mt-9 flex items-center gap-5" {...up(0.5)}>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--dim)] uppercase">
                Elsewhere
              </span>
              <span className="h-px w-8 bg-white/10" />
              <div className="flex items-center gap-4">
                {[
                  { label: "GitHub", href: siteConfig.github, icon: Github },
                  { label: "LinkedIn", href: siteConfig.linkedin, icon: Linkedin },
                  { label: "Facebook", href: siteConfig.facebook, icon: Facebook },
                  { label: "Instagram", href: siteConfig.instagram, icon: Instagram },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                  >
                    <s.icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            className="relative z-10 lg:col-span-5"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease, delay: 0.3 }}
          >
            <motion.div
              style={reduce ? undefined : { x: sx, y: sy }}
              className="relative mx-auto max-w-[440px] lg:ml-auto lg:mr-0 lg:max-w-none"
            >
              <svg
                viewBox="0 0 460 560"
                className="pointer-events-none absolute -inset-6 h-[calc(100%+48px)] w-[calc(100%+48px)] text-[var(--accent)]/25"
                fill="none"
                aria-hidden="true"
              >
                <path d="M20 70V20h50M390 20h50v50M440 490v50h-50M70 540H20v-50" stroke="currentColor" strokeWidth="1" />
                <path d="M0 180h32M428 380h32M180 0v24M300 536v24" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <path className="dash-flow" d="M440 70v320M20 490V180" stroke="var(--accent-cyan)" strokeOpacity="0.3" strokeWidth="1" />
                <circle cx="440" cy="230" r="3" fill="var(--accent)" />
                <circle cx="20" cy="330" r="3" fill="var(--accent-cyan)" />
              </svg>

              <div className="relative aspect-[4/5] overflow-hidden border border-white/12 bg-[var(--surface)]">
                <Image
                  src="/images/portrait.jpg"
                  alt="Portrait of Ronit Shrestha"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 36vw"
                  className="object-cover object-[center_18%] grayscale contrast-[1.12] brightness-[0.82]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A0C] via-[#080A0C]/10 to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/10 bg-[#080A0C]/60 px-4 py-2.5 font-mono text-[9px] tracking-[0.16em] text-[var(--muted)] uppercase backdrop-blur-sm">
                  <span>Subject / RS-01</span>
                  <span className="pulse-dot text-[var(--accent)]">● Active</span>
                </div>
                <div className="absolute right-4 bottom-4 left-4 border border-white/10 bg-[#080A0C]/80 p-4 backdrop-blur-sm sm:p-5">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-[var(--accent)] uppercase">
                    Get in touch
                  </p>
                  <p className="mt-2 font-display text-[22px] font-600 leading-[1.06] tracking-[-0.03em] text-[var(--text)] sm:text-[26px]">
                    Let&apos;s build
                    <br />
                    something real<span className="text-[var(--accent)]">.</span>
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-3 block break-all font-mono text-[11px] text-[var(--muted)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                  >
                    {siteConfig.email}
                  </a>
                  <div className="mt-3 flex items-center gap-4 font-mono text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase">
                    <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                      LinkedIn
                    </a>
                    <span className="h-3 w-px bg-white/15" />
                    <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="flex items-end justify-between gap-4 border-t border-white/10 pt-5"
          {...up(0.72)}
        >
          <p className="hidden font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase sm:block">
            Software Developer / Backend / DevOps
          </p>
          <a
            href="#overview"
            className="group ml-auto inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--accent)]"
          >
            <span>Scroll to explore</span>
            <span className="flex h-10 w-10 items-center justify-center border border-white/15 transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
