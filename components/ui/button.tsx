import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none disabled:opacity-60 disabled:pointer-events-none active:translate-y-[1px]";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#f2f2f3] text-[#0a0a0b] hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.2),0_0_0_1px_rgba(255,255,255,0.12),0_8px_24px_rgba(139,140,248,0.12)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.2),0_0_0_1px_rgba(255,255,255,0.18),0_12px_32px_rgba(139,140,248,0.2)]",
  secondary:
    "bg-white/[0.04] text-[#e8e8ea] border border-white/[0.1] hover:bg-white/[0.08] hover:border-white/[0.18] backdrop-blur-sm",
  ghost: "text-[#a1a1aa] hover:text-white hover:bg-white/[0.05]",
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
