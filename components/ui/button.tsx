import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-[12px] font-bold tracking-[0.1em] uppercase rounded-[2px] transition-all duration-300 ease-out focus-visible:outline-none disabled:opacity-60 disabled:pointer-events-none active:translate-y-[1px]";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--accent)] text-[#0a0d09] hover:bg-[#c9fa84] hover:-translate-y-0.5",
  secondary:
    "bg-white/[0.02] text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent)]/50 hover:bg-white/[0.06] hover:-translate-y-0.5",
  ghost: "text-[var(--muted)] hover:text-[var(--accent)]",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
  href: string;
};

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({ variant = "primary", className = "", children, href, ...props }: ButtonLinkProps) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`.trim()} {...props}>
      {children}
    </a>
  );
}
