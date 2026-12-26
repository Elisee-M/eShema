import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { ServiceDiagram } from "@/components/services/service-diagram";
import { SectionLabel } from "@/components/ui/section-label";

export function Capabilities() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="site-container py-16 md:py-24">
        <header className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="02">Capabilities</SectionLabel>
            <h2 className="mt-7 max-w-[18ch] text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08]">
              Four disciplines. One engineering standard.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-ink-muted md:col-span-4 md:col-start-9">
            Each capability is delivered with the same clarity, discipline and
            attention to real-world use.
          </p>
        </header>

        <div className="border-t border-line">
          {services.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid gap-6 border-b border-line py-10 md:py-14 lg:grid-cols-12 lg:gap-8"
              >
                <div
                  className={`lg:col-span-1 ${reverse ? "lg:order-2" : ""}`}
                >
                  <span className="eyebrow text-electric">{service.index}</span>
                </div>

                <div className={`lg:col-span-4 ${reverse ? "lg:order-3" : ""}`}>
                  <p className="eyebrow text-ink-muted">{service.label}</p>
                  <h3 className="mt-3 text-2xl leading-[1.15] md:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                </div>

                <div
                  className={`flex flex-col justify-between gap-6 lg:col-span-3 ${
                    reverse ? "lg:order-4" : ""
                  }`}
                >
                  <p className="text-sm leading-[1.75] text-obsidian/80">
                    {service.description}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-2 self-start text-sm font-semibold text-electric transition-colors hover:text-obsidian"
                  >
                    Learn more
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-4 ${reverse ? "lg:order-1" : ""}`}
                >
                  <div className="aspect-[10/7] overflow-hidden border border-line-dark">
                    <ServiceDiagram variant={service.diagram} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
