const items = [
  "Backend Development",
  "REST APIs",
  "Spring Boot",
  "Laravel",
  "Docker",
  "CI/CD",
  "DevOps",
  "PostgreSQL",
  "Clean Architecture",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#101418] py-4">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 px-4" aria-hidden={copy === 1}>
            {row.map((item, i) => (
              <span key={`${copy}-${item}-${i}`} className="flex items-center gap-8">
                <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[var(--muted)] uppercase whitespace-nowrap">
                  {item}
                </span>
                <span className="h-1 w-1 rotate-45 bg-[var(--accent)]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
