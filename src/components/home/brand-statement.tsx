import { brandStatement } from "@/content/company";

export function BrandStatement() {
  return (
    <section className="border-b border-line bg-warm-white">
      <div className="site-container py-20 md:py-32">
        <p className="eyebrow text-electric">Our philosophy</p>
        <blockquote className="mt-10 max-w-[24ch] text-[clamp(1.75rem,4vw,3.5rem)] font-medium leading-[1.18] tracking-[-0.035em] text-obsidian">
          “{brandStatement.replace(/\.$/, "")}
          <span className="text-electric">.</span>”
        </blockquote>
        <p className="eyebrow mt-10 text-ink-muted">Engineering ideas. Creating possibilities.</p>
      </div>
    </section>
  );
}
