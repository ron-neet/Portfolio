type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div className={`inline-flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-[var(--accent)]" aria-hidden="true" />
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
          {eyebrow}
        </p>
      </div>
      <h2 className="display-heading mt-5 text-[2rem] sm:text-4xl lg:text-[3.25rem] text-balance">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-[15px] leading-7 text-[var(--muted)] sm:text-lg sm:leading-8 ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
