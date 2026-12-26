import { approach } from "@/content/company";
import { SectionLabel } from "@/components/ui/section-label";

export function Approach() {
  return (
    <section className="bg-obsidian text-warm-white">
      <div className="site-container py-16 md:py-24">
        <header className="grid gap-6 border-b border-line-dark pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <SectionLabel index="04" tone="dark">
              Our approach
            </SectionLabel>
            <h2 className="mt-7 max-w-[18ch] text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08] text-warm-white">
              A clear path from idea to working system.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate md:col-span-4 md:col-start-9">
            A deliberate engineering process keeps every project understandable,
            testable and aligned with the problem it exists to solve.
          </p>
        </header>

        <ol className="grid gap-px bg-line-dark md:grid-cols-2 lg:grid-cols-4">
          {approach.map((stage) => (
            <li key={stage.index} className="flex flex-col bg-obsidian p-7 md:p-9">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-electric">{stage.index}</span>
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-slate/60" />
              </div>
              <h3 className="mt-10 text-2xl font-medium text-warm-white md:text-[1.75rem]">
                {stage.title}
              </h3>
              <p className="mt-4 text-sm leading-[1.75] text-slate">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
