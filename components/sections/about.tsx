"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutParagraphs, siteConfig } from "@/data/site";

const capabilities = [
  "Backend Systems",
  "REST API Design",
  "DevOps & CI/CD",
  "Database Design",
  "Cloud Deployment",
];

export function About() {
  const reduce = useReducedMotion();
  return (
    <section id="about" className="section-shell overflow-hidden bg-[var(--bg)]">
      <div className="pointer-events-none absolute inset-0 tech-grid-fine opacity-50" aria-hidden="true" />
      <div className="section-inner relative">
        <SectionHeader
          index="02"
          eyebrow="About Me"
          title={
            <>
              <span className="block">My impact</span>
              <span className="block muted-word">through</span>
              <span className="block">
                technology<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
        />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="max-w-[700px] space-y-6 text-[18px] leading-9 text-[var(--muted)] sm:text-[20px] sm:leading-10">
                <p>
                  I&apos;m Ronit Shrestha, a Java and Laravel developer based in Kathmandu, Nepal. I
                  build backend systems, REST APIs, and production-ready applications that are
                  designed to be reliable, maintainable, and useful in the real world.
                </p>
                <p>
                  My work spans application development and DevOps — from authentication,
                  role-based access control, and database optimization to Dockerized deployments,
                  Jenkins CI/CD pipelines, and Linux server management.
                </p>
                <p>
                  I care about clean architecture, practical engineering decisions, and shipping
                  software that teams can trust and scale.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-12 border-l border-[var(--accent)]/50 pl-6">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--accent)] uppercase">
                  Background &amp; scope
                </p>
                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  {aboutParagraphs.map((paragraph, i) => (
                    <p
                      key={paragraph}
                      className="text-[14px] leading-7 text-[var(--muted)]"
                    >
                      <span className="mr-2 font-mono text-[10px] text-[var(--dim)]">
                        0{i + 1}
                      </span>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10 flex flex-wrap gap-2">
                {capabilities.map((c) => (
                  <span key={c} className="tag-dark font-display text-[11px] tracking-[0.06em]">
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a href="#contact" className="hover-link text-[var(--text)]">
                  <span className="border-b border-white/20 pb-1 transition-colors group-hover:border-[var(--accent)]">
                    Let&apos;s work together
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <span className="hidden h-4 w-px bg-white/15 sm:block" aria-hidden="true" />
                <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--dim)] uppercase">
                  Based in {siteConfig.location}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <Reveal delay={0.1} className="h-full">
              <div className="relative mx-auto max-w-[480px] lg:ml-auto lg:mr-0">
                <div className="relative aspect-[4/5] overflow-hidden border border-white/12 bg-[var(--surface)]">
                  <Image
                    src="/images/portrait.jpg"
                    alt="Ronit Shrestha"
                    fill
                    sizes="(max-width: 1024px) 90vw, 35vw"
                    className="object-cover object-[center_18%] grayscale contrast-[1.12] brightness-[0.85] transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0C]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 font-mono text-[9px] tracking-[0.2em] text-[var(--muted)] uppercase">
                    Fig. 01 — Developer
                  </div>
                </div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-6 -left-4 border border-white/12 bg-[#101418] px-6 py-5 sm:-left-8 sm:px-7 sm:py-6"
                >
                  <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--dim)] uppercase">
                    Focus
                  </p>
                  <p className="mt-2 font-display text-[22px] font-600 leading-[1.1] tracking-[-0.03em] text-[var(--text)] sm:text-[25px]">
                    Backend.
                    <br />
                    DevOps.
                    <br />
                    <span className="text-[var(--accent)]">Reliability.</span>
                  </p>
                </motion.div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -top-4 -right-2 border border-white/12 bg-[var(--surface)] px-5 py-4 sm:-right-5"
                >
                  <p className="font-mono text-[9px] tracking-[0.2em] text-[var(--dim)] uppercase">
                    Currently
                  </p>
                  <p className="mt-2 text-[13px] leading-6 text-[var(--muted)]">
                    Building at
                    <br />
                    <span className="font-semibold text-[var(--text)]">
                      Softix Info Pvt. Ltd.
                    </span>
                  </p>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 border-t border-white/10 pt-10">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Build",
                desc: "Scalable backend systems and clean APIs designed for real product needs.",
              },
              {
                title: "Ship",
                desc: "Containerized deployments and CI/CD workflows that make delivery dependable.",
              },
              {
                title: "Improve",
                desc: "Performance, maintainability, and reliability through thoughtful engineering.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="group">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-mono text-[11px] text-[var(--accent)]">0{i + 1}</span>
                    <span className="h-px flex-1 bg-white/10 transition-colors duration-300 group-hover:bg-[var(--accent)]/40" />
                  </div>
                  <h3 className="font-display text-[28px] font-600 tracking-[-0.03em] text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[360px] text-[15px] leading-7 text-[var(--muted)]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
