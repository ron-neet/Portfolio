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
    <div className="relative overflow-hidden border-y border-black/[0.08] bg-[#111] py-4 text-white">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-6 px-3" aria-hidden={copy === 1}>
            {row.map((item, i) => (
              <span key={`${copy}-${item}-${i}`} className="flex items-center gap-6">
                <span className="font-display text-[12px] font-500 tracking-[0.2em] uppercase whitespace-nowrap text-white/82">{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#7ee7c0]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
