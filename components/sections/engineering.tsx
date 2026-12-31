import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { TechIcon } from "@/components/ui/tech-icon";
const engineeringPractice = [
  "Docker",
  "Jenkins",
  "CI/CD",
  "Linux",
  "SSH",
  "GitHub",
  "PostgreSQL",
  "MySQL",
  "Redis",
  "Composer",
];

export function Engineering() {
  return (
    <section id="engineering" className="section-shell border-b border-white/10 bg-[var(--bg-2)]">
      <div className="section-inner">
        <SectionHeader
          index="10"
          eyebrow="Engineering & DevOps Identity"
          title={
            <>
              <span className="block">Beyond</span>
              <span className="block muted-word">
                application code<span className="text-[var(--accent)]">.</span>
              </span>
            </>
          }
          description={
            <p>
              Alongside application development, I work with Docker, Jenkins CI/CD, Linux server
              administration and deployment automation.
            </p>
          }
        />

        <Reveal delay={0.12}>
          <div className="mt-12 grid gap-8 border-y border-white/10 py-7 lg:grid-cols-12 lg:items-center">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--dim)] uppercase lg:col-span-3">
              In practice
            </p>
            <ul className="flex flex-wrap gap-2 lg:col-span-9">
              {engineeringPractice.map((tool) => (
                <li key={tool}>
                  <span className="tag-dark inline-flex items-center gap-2">
                    <TechIcon name={tool} className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {tool}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
