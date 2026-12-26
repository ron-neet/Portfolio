import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08090b] px-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial opacity-50" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b8cf8]/[0.1] blur-[130px]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
      <div className="mx-auto max-w-lg text-center">
        <p className="font-mono text-[12px] tracking-[0.28em] text-[#8b8cf8] uppercase">404</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-[#f2f2f3] sm:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 text-base leading-7 text-[#8a8f98]">
          The link may be broken, or the page may have been moved.
        </p>
        <Link
          href="/"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-[#f2f2f3] px-6 py-3.5 text-sm font-medium text-[#0a0a0b] transition-all duration-300 hover:bg-white hover:shadow-[0_8px_28px_rgba(139,140,248,0.18)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </main>
  );
}
