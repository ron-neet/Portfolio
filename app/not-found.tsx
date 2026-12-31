import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--bg)] px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 tech-grid opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/[0.07] blur-[130px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />
      </div>
      <div className="mx-auto max-w-lg text-center">
        <p className="font-mono text-[12px] tracking-[0.28em] text-[var(--accent)] uppercase">404</p>
        <h1 className="display-heading mt-5 text-4xl sm:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 text-base leading-7 text-[var(--muted)]">
          The link may be broken, or the page may have been moved.
        </p>
        <Link
          href="/"
          className="btn-accent mt-10"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </main>
  );
}
