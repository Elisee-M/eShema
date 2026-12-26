import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { PageIntro } from "@/components/layout/page-intro";
import { ServiceDiagram } from "@/components/services/service-diagram";
import { ContactCta } from "@/components/home/contact-cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore eShema's capabilities in software and web development, artificial intelligence and automation, IoT and embedded systems, and digital transformation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        index="01"
        label="Services"
        title="Technology built around real problems."
        lead="We work across four connected disciplines — from the first architectural decision to a system running in the hands of its users. Each engagement is scoped to the problem, not to a prepackaged solution."
        aside={
          <div className="border-t border-line pt-6">
            <p className="eyebrow text-ink-muted">Capabilities</p>
            <ol className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service.slug} className="text-sm text-obsidian/85">
                  <span className="eyebrow mr-3 text-electric">{service.index}</span>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-electric"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        }
      />

      <div className="bg-paper">
        {services.map((service, index) => {
          const reverse = index % 2 === 1;
          return (
            <section
              key={service.slug}
              id={service.slug}
              className="border-b border-line"
            >
              <div className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
                <div className={`lg:col-span-4 ${reverse ? "lg:order-2" : ""}`}>
                  <p className="eyebrow text-electric">{service.index} / {service.label}</p>
                  <h2 className="mt-5 text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.12]">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-sm leading-[1.8] text-ink-muted">
                    {service.description}
                  </p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-electric transition-colors hover:text-obsidian"
                  >
                    Service details
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>

                <div className={`grid gap-8 sm:grid-cols-2 lg:col-span-5 ${reverse ? "lg:order-3" : ""}`}>
                  <div>
                    <h3 className="eyebrow text-ink-muted">Problems it solves</h3>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-obsidian/85">
                      {service.problems.map((item) => (
                        <li key={item} className="border-l border-line pl-3.5">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="eyebrow text-ink-muted">What we deliver</h3>
                    <ul className="mt-5 space-y-3 text-sm leading-relaxed text-obsidian/85">
                      {service.delivers.map((item) => (
                        <li key={item} className="border-l border-electric pl-3.5">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sm:col-span-2">
                    <h3 className="eyebrow text-ink-muted">Relevant technologies</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="border border-line px-2.5 py-1 font-mono text-xs text-ink-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className={`lg:col-span-3 ${reverse ? "lg:order-1" : ""}`}>
                  <div className="aspect-[10/7] overflow-hidden border border-line-dark">
                    <ServiceDiagram variant={service.diagram} className="h-full w-full" />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ContactCta />
    </>
  );
}
