import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  className?: string;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  aside,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex items-center justify-between gap-6 border-b border-white/10 pb-4">
          <p className="section-eyebrow">{eyebrow}</p>
          <span className="section-index">/ {index}</span>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
        <Reveal delay={0.05} className="lg:col-span-8">
          <h2 className="display-heading text-[clamp(2.4rem,6.5vw,5.6rem)]">{title}</h2>
        </Reveal>
        {(description || aside) && (
          <Reveal delay={0.12} className="lg:col-span-4">
            <div className="max-w-[440px] text-[16px] leading-8 text-[var(--muted)] lg:ml-auto">
              {description}
              {aside}
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}
