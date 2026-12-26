"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Facebook, Github, Instagram, Linkedin, Send } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/data/site";

type FormState = { name: string; email: string; subject: string; message: string; };
type FormErrors = Partial<Record<keyof FormState, string>>;
const initial: FormState = { name: "", email: "", subject: "", message: "" };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) errors.message = "Message is required.";
  else if (values.message.trim().length < 20) errors.message = "Please include a bit more detail (at least 20 characters).";
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [copied, setCopied] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof FormState]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) { setStatus("idle"); return; }
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(`Hi Ronit,\n\n${values.message.trim()}\n\n---\nFrom: ${values.name.trim()}\nEmail: ${values.email.trim()}`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("success");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* noop */ }
  };

  const inputBase = "w-full border-b border-black/15 bg-transparent px-0 py-3.5 text-[15px] text-[#111] placeholder:text-[#9a948d] outline-none transition-colors duration-200 focus:border-[#111]";

  return (
    <section id="contact" className="relative overflow-hidden bg-[#f5f1ec] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="section-label">Contact</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-heading mt-6 text-[clamp(2.6rem,7vw,6rem)]">
                <span className="block">Let&apos;s</span>
                <span className="block text-[#6a6560]">connect<span className="text-[#7ee7c0]">.</span></span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-[460px] text-[18px] leading-9 text-[#5f5a55] sm:text-[20px]">
                Have a role, a project, or a problem worth solving? I&apos;d love to hear about it.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-10 space-y-6">
                <div>
                  <p className="font-display text-[10px] font-600 tracking-[0.2em] text-[#7a756f] uppercase">Email</p>
                  <div className="mt-2 flex items-center gap-3">
                    <a href={`mailto:${siteConfig.email}`} className="text-[17px] text-[#111] underline decoration-black/20 underline-offset-4 transition-colors hover:decoration-[#7ee7c0]">
                      {siteConfig.email}
                    </a>
                    <button type="button" onClick={copyEmail} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#666] transition-all hover:border-black/25 hover:text-[#111]" aria-label="Copy email address" title={copied ? "Copied" : "Copy email"}>
                      {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <p className="font-display text-[10px] font-600 tracking-[0.2em] text-[#7a756f] uppercase">Location</p>
                  <p className="mt-2 text-[16px] text-[#333]">{siteConfig.location}</p>
                </div>
                <div>
                  <p className="font-display text-[10px] font-600 tracking-[0.2em] text-[#7a756f] uppercase">Socials</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {[
                      { label: "GitHub", href: siteConfig.github, icon: Github },
                      { label: "LinkedIn", href: siteConfig.linkedin, icon: Linkedin },
                      { label: "Facebook", href: siteConfig.facebook, icon: Facebook },
                      { label: "Instagram", href: siteConfig.instagram, icon: Instagram },
                    ].map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/50 px-4 py-2.5 text-[13px] text-[#333] transition-all duration-300 hover:-translate-y-0.5 hover:border-black/25 hover:bg-white">
                        <s.icon className="h-4 w-4 text-[#666] group-hover:text-[#111]" />
                        <span>{s.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#999] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="pt-2">
                  <a href={siteConfig.cvPath} download={siteConfig.cvFileName} className="btn-outline">
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="border border-black/[0.08] bg-white/70 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.06)] backdrop-blur-sm sm:p-8 lg:p-10">
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-[11px] font-600 tracking-[0.2em] text-[#7a756f] uppercase">Send a message</p>
                    <p className="mt-2 text-[14px] leading-7 text-[#66605a]">This opens your email client with the message pre-filled.</p>
                  </div>
                  <span className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#7ee7c0]/10 text-[#7ee7c0] sm:inline-flex">
                    <Send className="h-4 w-4" />
                  </span>
                </div>

                <form onSubmit={onSubmit} noValidate>
                  <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1 block font-display text-[11px] font-600 tracking-[0.14em] text-[#555] uppercase">Name</label>
                      <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={`${inputBase} ${errors.name ? "border-red-500/60" : ""}`} />
                      {errors.name && <p id="name-error" className="mt-2 text-xs text-red-600" role="alert">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1 block font-display text-[11px] font-600 tracking-[0.14em] text-[#555] uppercase">Email</label>
                      <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={`${inputBase} ${errors.email ? "border-red-500/60" : ""}`} />
                      {errors.email && <p id="email-error" className="mt-2 text-xs text-red-600" role="alert">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="subject" className="mb-1 block font-display text-[11px] font-600 tracking-[0.14em] text-[#555] uppercase">Subject</label>
                    <input id="subject" name="subject" type="text" value={values.subject} onChange={onChange} placeholder="What would you like to discuss?" aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "subject-error" : undefined} className={`${inputBase} ${errors.subject ? "border-red-500/60" : ""}`} />
                    {errors.subject && <p id="subject-error" className="mt-2 text-xs text-red-600" role="alert">{errors.subject}</p>}
                  </div>

                  <div className="mt-6">
                    <label htmlFor="message" className="mb-1 block font-display text-[11px] font-600 tracking-[0.14em] text-[#555] uppercase">Message</label>
                    <textarea id="message" name="message" rows={5} value={values.message} onChange={onChange} placeholder="Tell me about your project, role, or idea..." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} className={`${inputBase} min-h-[140px] resize-y ${errors.message ? "border-red-500/60" : ""}`} />
                    {errors.message && <p id="message-error" className="mt-2 text-xs text-red-600" role="alert">{errors.message}</p>}
                  </div>

                  <div className="mt-8 flex flex-col gap-5 border-t border-black/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[280px] text-[12px] leading-6 text-[#77716b]">No data is stored by this website. Your mail app handles the message.</p>
                    <button type="submit" className="btn-primary self-start">
                      Send message
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {status === "success" && (
                    <div className="mt-5 border border-emerald-700/15 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
                      Your email client should open with the message pre-filled. If it didn&apos;t, email me directly at{" "}
                      <a className="underline underline-offset-2" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
                    </div>
                  )}
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
