import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getService, services } from "@/content/services";
import { ServiceDiagram } from "@/components/services/service-diagram";
import { SectionLabel } from "@/components/ui/section-label";
import { ActionLink } from "@/components/ui/action-link";
import { ContactCta } from "@/components/home/contact-cta";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <section className="bg-obsidian text-warm-white">
        <div className="site-container py-14 md:py-20">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate transition-colors hover:text-warm-white"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All services
          </Link>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-electric">
                Service {service.index} / {service.label}
              </p>
              <h1 className="mt-6 max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.05] text-warm-white">
                {service.title}
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-[1.8] text-slate md:text-lg">
                {service.summary}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden border border-line-dark">
                <ServiceDiagram variant={service.diagram} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="site-container grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionLabel index="01">Overview</SectionLabel>
            <h2 className="mt-7 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.14]">
              Built for practical use.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-[1.85] text-obsidian/85 lg:col-span-7 lg:col-start-6">
            {service.description}
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-warm-white">
        <div className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <SectionLabel index="02">Problems it solves</SectionLabel>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {service.problems.map((problem, index) => (
                <li key={problem} className="flex gap-5 py-5 text-sm leading-relaxed">
                  <span className="eyebrow text-electric">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-obsidian/85">{problem}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionLabel index="03">What we deliver</SectionLabel>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {service.delivers.map((item, index) => (
                <li key={item} className="flex gap-5 py-5 text-sm leading-relaxed">
                  <span className="eyebrow text-electric">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-obsidian/85">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="site-container grid gap-8 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="04">Relevant technologies</SectionLabel>
          </div>
          <ul className="flex flex-wrap gap-2.5 lg:col-span-8 lg:col-start-5">
            {service.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-line px-3 py-2 font-mono text-xs text-ink-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-warm-white">
        <div className="site-container py-16 md:py-20">
          <SectionLabel index="05">Other capabilities</SectionLabel>
          <ul className="mt-8 grid gap-px bg-line sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="bg-warm-white p-6">
                <span className="eyebrow text-electric">{item.index}</span>
                <Link
                  href={`/services/${item.slug}`}
                  className="group mt-4 flex items-start justify-between gap-3 font-display text-lg font-medium leading-snug transition-colors hover:text-electric"
                >
                  <span>{item.title}</span>
                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <ActionLink href="/contact" className="mt-10">
            Discuss this capability
          </ActionLink>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
