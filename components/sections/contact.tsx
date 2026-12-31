"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Facebook, Github, Instagram, Linkedin, Send } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { siteConfig } from "@/data/site";

type FormState = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<Record<keyof FormState, string>>;
const initial: FormState = { name: "", email: "", subject: "", message: "" };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Name is required.";
  else if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!values.email.trim()) errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Subject is required.";
  if (!values.message.trim()) errors.message = "Message is required.";
  else if (values.message.trim().length < 20)
    errors.message = "Please include a bit more detail (at least 20 characters).";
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
    if (errors[name as keyof FormState])
      setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Hi Ronit,\n\n${values.message.trim()}\n\n---\nFrom: ${values.name.trim()}\nEmail: ${values.email.trim()}`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("success");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  const inputBase =
    "w-full border-b border-white/15 bg-transparent px-0 py-3.5 text-[15px] text-[var(--text)] placeholder:text-[var(--dim)] outline-none transition-colors duration-200 focus:border-[var(--accent)]";

  return (
    <section id="contact" className="section-shell relative overflow-hidden bg-[var(--bg-2)]">
      <div className="pointer-events-none absolute inset-0 tech-grid-fine opacity-40" aria-hidden="true" />
      <div className="section-inner relative">
        <SectionHeader
          index="11"
          eyebrow="Contact"
          title={
            <>
              <span className="block">Let&apos;s</span>
              <span className="block muted-word">
                connect<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              Have a role, a project, or a problem worth solving? I&apos;d love to hear about it.
            </p>
          }
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="space-y-8">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--dim)] uppercase">
                    Email
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all text-[17px] text-[var(--text)] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                    >
                      {siteConfig.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex h-9 w-9 flex-none items-center justify-center border border-white/15 text-[var(--muted)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      aria-label="Copy email address"
                      title={copied ? "Copied" : "Copy email"}
                    >
                      {copied ? <Check className="h-4 w-4 text-[var(--accent)]" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--dim)] uppercase">
                    Location
                  </p>
                  <p className="mt-3 text-[16px] text-[var(--text)]">{siteConfig.location}</p>
                </div>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--dim)] uppercase">
                    Socials
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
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
                        className="group inline-flex items-center gap-2 border border-white/12 bg-[var(--surface)]/50 px-4 py-2.5 text-[13px] text-[var(--muted)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:text-[var(--text)]"
                      >
                        <s.icon className="h-4 w-4 text-[var(--dim)] group-hover:text-[var(--accent)]" />
                        <span>{s.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--dim)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <a href={siteConfig.cvPath} download={siteConfig.cvFileName} className="btn-ghost">
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="border border-white/10 bg-[var(--surface)]/60 p-6 sm:p-9 lg:p-11">
                <div className="mb-8 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] uppercase">
                      Send a message
                    </p>
                    <p className="mt-2 text-[14px] leading-7 text-[var(--muted)]">
                      This opens your email client with the message pre-filled.
                    </p>
                  </div>
                  <span className="hidden h-10 w-10 flex-none items-center justify-center border border-[var(--accent)]/25 bg-[var(--accent)]/[0.07] text-[var(--accent)] sm:inline-flex">
                    <Send className="h-4 w-4" />
                  </span>
                </div>

                <form onSubmit={onSubmit} noValidate>
                  <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1 block font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={onChange}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={`${inputBase} ${errors.name ? "border-rose-400/70" : ""}`}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-2 text-xs text-rose-300" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1 block font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={onChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`${inputBase} ${errors.email ? "border-rose-400/70" : ""}`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-2 text-xs text-rose-300" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <label htmlFor="subject" className="mb-1 block font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={onChange}
                      placeholder="What would you like to discuss?"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className={`${inputBase} ${errors.subject ? "border-rose-400/70" : ""}`}
                    />
                    {errors.subject && (
                      <p id="subject-error" className="mt-2 text-xs text-rose-300" role="alert">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="mt-6">
                    <label htmlFor="message" className="mb-1 block font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--muted)] uppercase">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={onChange}
                      placeholder="Tell me about your project, role, or idea..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${inputBase} min-h-[140px] resize-y ${errors.message ? "border-rose-400/70" : ""}`}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-2 text-xs text-rose-300" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[280px] text-[12px] leading-6 text-[var(--dim)]">
                      No data is stored by this website. Your mail app handles the message.
                    </p>
                    <button type="submit" className="btn-accent self-start">
                      Send message
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {status === "success" && (
                    <div className="mt-5 border border-[var(--accent)]/30 bg-[var(--accent)]/[0.07] px-4 py-3 text-sm text-[var(--text)]" role="status">
                      Your email client should open with the message pre-filled. If it didn&apos;t,
                      email me directly at{" "}
                      <a
                        className="text-[var(--accent)] underline underline-offset-2"
                        href={`mailto:${siteConfig.email}`}
                      >
                        {siteConfig.email}
                      </a>
                      .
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
