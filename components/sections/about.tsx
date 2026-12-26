"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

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
    <section id="about" className="relative overflow-hidden bg-[#f5f1ec] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="section-label">About</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-heading mt-6 text-[clamp(2.6rem,7.5vw,6.4rem)]">
                <span className="block">My impact</span>
                <span className="block text-[#6a6560]">through</span>
                <span className="block">technology<span className="text-[#7ee7c0]">.</span></span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-10 max-w-[700px] space-y-6 text-[18px] leading-9 text-[#4f4a45] sm:text-[20px]">
                <p>
                  I&apos;m Ronit Shrestha, a Java and Laravel developer based in Kathmandu, Nepal. I build backend systems, REST APIs, and production-ready applications that are designed to be reliable, maintainable, and useful in the real world.
                </p>
                <p>
                  My work spans application development and DevOps — from authentication, role-based access control, and database optimization to Dockerized deployments, Jenkins CI/CD pipelines, and Linux server management.
                </p>
                <p>
                  I care about clean architecture, practical engineering decisions, and shipping software that teams can trust and scale.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 flex flex-wrap gap-3">
                {capabilities.map((c) => (
                  <span key={c} className="inline-flex items-center rounded-full border border-black/[0.1] bg-white/60 px-4 py-2 font-display text-[11px] font-500 tracking-[0.06em] text-[#333]">
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({behavior:'smooth'}); }} className="group inline-flex items-center gap-3 font-display text-[12px] font-600 tracking-[0.14em] uppercase text-[#111]">
                  <span className="border-b border-[#111]/30 pb-1 transition-colors group-hover:border-[#7ee7c0]">Let&apos;s work together</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <span className="hidden h-4 w-px bg-black/15 sm:block" aria-hidden="true" />
                <p className="text-[13px] text-[#6a6560]">Based in {siteConfig.location}</p>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5">
            <Reveal delay={0.1} className="h-full">
              <div className="relative mx-auto max-w-[520px] lg:ml-auto lg:mr-0 lg:pt-10">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#ddd6ce]">
                  <Image
                    src="/images/portrait.jpg"
                    alt="Ronit Shrestha"
                    fill
                    sizes="(max-width: 1024px) 90vw, 35vw"
                    className="object-cover object-[center_18%] grayscale transition-transform duration-700 hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -left-4 bottom-10 bg-[#111] px-6 py-5 text-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:-left-10 sm:px-8 sm:py-6"
                >
                  <p className="font-display text-[10px] font-600 tracking-[0.22em] text-white/55 uppercase">Focus</p>
                  <p className="mt-2 font-display text-[22px] font-600 leading-[1.1] tracking-[-0.02em] sm:text-[26px]">
                    Backend.
                    <br />
                    DevOps.
                    <br />
                    <span className="text-[#9ef0d4]">Reliability.</span>
                  </p>
                </motion.div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -top-4 right-0 border border-black/[0.08] bg-[#f5f1ec] px-5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:-right-6 sm:top-6"
                >
                  <p className="font-display text-[10px] font-600 tracking-[0.2em] text-[#7a756f] uppercase">Currently</p>
                  <p className="mt-2 text-[13px] leading-6 text-[#333]">
                    Building at
                    <br />
                    <span className="font-medium text-[#111]">Softix Info Pvt. Ltd.</span>
                  </p>
                </motion.div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 border-t border-black/[0.08] pt-8">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "Build", desc: "Scalable backend systems and clean APIs designed for real product needs." },
              { title: "Ship", desc: "Containerized deployments and CI/CD workflows that make delivery dependable." },
              { title: "Improve", desc: "Performance, maintainability, and reliability through thoughtful engineering." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="group">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="font-display text-[11px] tracking-[0.16em] text-[#8a847d]">0{i + 1}</span>
                    <span className="h-px flex-1 bg-black/[0.08] transition-colors duration-300 group-hover:bg-[#7ee7c0]/40" />
                  </div>
                  <h3 className="font-display text-[26px] font-600 tracking-[-0.02em] text-[#111]">{item.title}</h3>
                  <p className="mt-3 max-w-[360px] text-[16px] leading-7 text-[#66605a]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
