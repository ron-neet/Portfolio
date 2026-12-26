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
        <span className="h-px w-8 bg-[#8b8cf8]/70" aria-hidden="true" />
        <p className="font-mono text-[12px] font-medium tracking-[0.24em] text-[#a5a7b8] uppercase">
          {eyebrow}
        </p>
      </div>
      <h2 className="mt-5 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-[#f2f2f3] sm:text-4xl lg:text-[3.25rem] text-balance">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-[15px] leading-7 text-[#8a8f98] sm:text-lg sm:leading-8 ${centered ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
