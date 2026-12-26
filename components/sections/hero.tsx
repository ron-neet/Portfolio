"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Facebook, Github, Instagram, Linkedin } from "lucide-react";
import { siteConfig } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const up = (d: number) => reduce ? {} : { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay: d } };

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-[#1f6f6a] text-white">
      {/* gradient / texture */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_68%_38%,#7fcfbe_0%,#3e9f93_28%,#1f6f6a_58%,#124846_100%)]" />
        <div className="absolute inset-0 opacity-[0.13]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
        <div className="absolute inset-y-0 left-[38%] hidden w-px bg-white/18 lg:block" />
        <div className="absolute inset-y-0 left-[62%] hidden w-px bg-white/10 lg:block" />
        <div className="absolute inset-x-0 top-[28%] h-px bg-white/12" />
        <div className="absolute inset-x-0 bottom-[18%] h-px bg-white/10" />
        {/* crosses */}
        <div className="absolute left-[38%] top-[28%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
          <span className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2 bg-white/50" />
          <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 bg-white/50" />
        </div>
        <div className="absolute left-[62%] top-[28%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
          <span className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2 bg-white/35" />
          <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 bg-white/35" />
        </div>
        <div className="absolute right-[8%] top-[18%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
          <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-white/40" />
          <span className="absolute top-1/2 left-0 h-px w-4 -translate-y-1/2 bg-white/40" />
        </div>
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1600px] grid-cols-1 px-5 pt-[96px] pb-8 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pb-10">
        {/* left column */}
        <div className="relative z-20 flex flex-col justify-between lg:col-span-5 lg:pb-6">
          <motion.div className="max-w-[400px] pt-4 lg:pt-16" {...up(0.15)}>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-white/60" />
              <span className="font-display text-[11px] font-600 tracking-[0.24em] uppercase text-white/80">Hello, I&apos;m Ronit</span>
            </div>
            <p className="text-[16px] leading-8 text-white/82 sm:text-[18px] sm:leading-8">
              A software developer based in Kathmandu, Nepal — building reliable backend systems, clean APIs, and scalable digital products.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({behavior:'smooth'}); }} className="group inline-flex items-center gap-3 font-display text-[12px] font-600 tracking-[0.16em] uppercase text-white">
                <span className="border-b border-white/40 pb-1 transition-colors group-hover:border-white">See my work</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 transition-all duration-300 group-hover:bg-white group-hover:text-[#124846]">
                  <ArrowDown className="h-4 w-4" />
                </span>
              </a>
              <a href={siteConfig.cvPath} download={siteConfig.cvFileName} className="inline-flex items-center gap-2 rounded-full border border-white/35 px-5 py-3 font-display text-[11px] font-600 tracking-[0.14em] uppercase text-white transition-all duration-300 hover:bg-white hover:text-[#124846]">
                Download CV
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          <motion.div className="mt-10 hidden lg:block" {...up(0.6)}>
            <div className="flex items-center gap-5 text-white/65">
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-white"><Github className="h-[18px] w-[18px]" /></a>
              <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-white"><Linkedin className="h-[18px] w-[18px]" /></a>
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="transition-colors hover:text-white"><Facebook className="h-[18px] w-[18px]" /></a>
              <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-colors hover:text-white"><Instagram className="h-[18px] w-[18px]" /></a>
            </div>
          </motion.div>
        </div>

        {/* center portrait */}
        <div className="relative z-10 flex items-end justify-center lg:col-span-4 lg:justify-center">
          <motion.div className="relative mt-6 w-full max-w-[420px] sm:max-w-[480px] lg:mt-0 lg:max-w-none">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.15 }}
              className="relative mx-auto aspect-[3/4.2] w-full max-w-[520px] overflow-visible"
            >
              <div className="absolute inset-x-[8%] bottom-0 top-[6%] bg-[#111]/10" />
              <div className="relative h-full w-full">
                <Image
                  src="/images/portrait.jpg"
                  alt="Portrait of Ronit Shrestha"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="object-cover object-[center_18%] grayscale contrast-[1.08] brightness-[0.96]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#124846]/60 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#185a57]/20 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#124846] to-transparent" />
              </div>
            </motion.div>
          </motion.div>

          {/* giant name */}
          <div className="pointer-events-none absolute bottom-[12%] left-[-4%] z-20 sm:bottom-[10%] lg:bottom-[13%] lg:left-[-58%] xl:left-[-52%]">
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.2 }}
              className="font-display text-[32vw] font-700 leading-[0.76] tracking-[-0.065em] text-white sm:text-[24vw] lg:text-[16.5vw] xl:text-[15vw]"
            >
              RONIT
              <span className="text-white/90">.</span>
            </motion.h1>
          </div>
        </div>

        {/* right column */}
        <div className="relative z-20 mt-8 flex flex-col justify-between lg:col-span-3 lg:mt-0 lg:items-end lg:pb-6 lg:pt-16">
          <motion.div className="max-w-[420px] lg:text-right" {...up(0.35)}>
            <p className="font-display text-[18px] font-700 leading-[1.2] tracking-[0.12em] uppercase text-white sm:text-[22px] lg:text-[26px]">
              I build scalable
              <br />
              digital experiences.
            </p>
            <p className="mt-5 text-[15px] leading-7 text-white/82 sm:text-[17px] sm:leading-8">
              Software Developer specializing in full-stack development, backend engineering, and DevOps.
            </p>
          </motion.div>

          <motion.div className="mt-10 flex items-end justify-between gap-6 lg:mt-0 lg:w-full lg:flex-col lg:items-end" {...up(0.55)}>
            <div className="hidden lg:block">
              <div className="mb-3 ml-auto h-px w-10 bg-white/35" />
              <p className="font-display text-[34px] font-500 leading-none tracking-[-0.02em] text-white/28">2026</p>
            </div>

            <div className="w-full max-w-[290px] border border-white/20 bg-black/18 p-5 backdrop-blur-md">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-[10px] font-600 tracking-[0.2em] uppercase text-white/60">Get in touch</p>
                  <p className="mt-3 font-display text-[28px] font-600 leading-[1.02] tracking-[-0.03em] text-white sm:text-[30px]">
                    Let&apos;s build
                    <br />
                    something real.
                  </p>
                </div>
                <span className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full border border-white/25 text-white/80">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <a href={`mailto:${siteConfig.email}`} className="mt-5 block break-all text-[12px] leading-5 text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60">
                {siteConfig.email}
              </a>
              <div className="mt-5 flex items-center gap-4">
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="font-display text-[10px] tracking-[0.14em] uppercase text-white/65 hover:text-white">LinkedIn</a>
                <span className="h-3 w-px bg-white/20" />
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="font-display text-[10px] tracking-[0.14em] uppercase text-white/65 hover:text-white">GitHub</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom bar */}
      <div className="absolute right-5 bottom-5 left-5 z-20 flex items-end justify-between gap-4 sm:right-8 sm:left-8 lg:right-12 lg:left-12">
        <motion.p className="hidden font-display text-[11px] tracking-[0.22em] text-white/65 uppercase sm:block lg:text-[12px]" {...up(0.75)}>
          Software Developer / Backend / DevOps
        </motion.p>
        <motion.a
          href="#about"
          onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({behavior:'smooth'}); }}
          className="group ml-auto inline-flex items-center gap-3 font-display text-[10px] font-600 tracking-[0.2em] uppercase text-white/75 hover:text-white"
          {...up(0.8)}
        >
          <span>Scroll</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-all duration-300 group-hover:translate-y-1 group-hover:bg-white group-hover:text-[#124846]">
            <ArrowDown className="h-4 w-4" />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
