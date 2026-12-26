import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { SectionLabel } from "@/components/ui/section-label";
import { ActionLink } from "@/components/ui/action-link";
import { ContactCta } from "@/components/home/contact-cta";
import { approach, mission, values, vision } from "@/content/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about eShema: our identity, mission, vision and the principles that guide how we engineer digital solutions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        index="01"
        label="About eShema"
        title="Engineering with purpose, building for possibility."
        lead="We are a technology and digital innovation company working at the intersection of sound engineering and practical imagination. Our focus is simple: build technology that works for the people who depend on it."
        aside={
          <div className="border-t border-line pt-6">
            <p className="eyebrow text-ink-muted">Promise</p>
            <p className="mt-3 font-display text-lg font-medium leading-snug">
              {site.promise}
            </p>
            <p className="eyebrow mt-6 text-ink-muted">Market</p>
            <p className="mt-2 text-sm text-obsidian/80">
              Rwanda first, with international ambition.
            </p>
          </div>
        }
      />

      <section className="border-b border-line bg-warm-white">
        <div className="site-container grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionLabel index="02">Who we are</SectionLabel>
            <h2 className="mt-7 text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.12]">
              A partner for the work that matters.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-[1.8] text-obsidian/85 lg:col-span-7 lg:col-start-6">
            <p>
              eShema brings together software engineering, artificial intelligence,
              connected systems and technology consulting under one coherent practice.
              We serve established businesses, SMEs, institutions, startups and
              individuals who need digital solutions built with care.
            </p>
            <p>
              We do not start with a preset product or a fashionable trend. We start
              with the problem, the people involved and the environment the solution
              will live in — then apply the right technology to it.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-obsidian text-warm-white">
        <div className="site-container grid gap-px bg-line-dark py-16 md:py-24 lg:grid-cols-2">
          <div className="bg-obsidian p-8 md:p-12">
            <SectionLabel index="03" tone="dark">
              Our mission
            </SectionLabel>
            <p className="mt-8 max-w-xl font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-medium leading-[1.28] text-warm-white">
              {mission}
            </p>
          </div>
          <div className="bg-obsidian p-8 md:p-12">
            <SectionLabel index="04" tone="dark">
              Our vision
            </SectionLabel>
            <p className="mt-8 max-w-xl font-display text-[clamp(1.5rem,2.8vw,2.25rem)] font-medium leading-[1.28] text-warm-white">
              {vision}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="site-container py-16 md:py-24">
          <header className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <SectionLabel index="05">Core values</SectionLabel>
              <h2 className="mt-7 text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.12]">
                How we choose to work.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted md:col-span-4 md:col-start-9">
              Proposed brand principles that guide our decisions and collaborations.
            </p>
          </header>

          <ol className="border-t border-line">
            {values.map((value) => (
              <li
                key={value.index}
                className="grid gap-4 border-b border-line py-6 md:grid-cols-12 md:items-baseline"
              >
                <span className="eyebrow text-electric md:col-span-1">{value.index}</span>
                <h3 className="text-xl font-medium md:col-span-4">{value.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted md:col-span-6 md:col-start-7">
                  {value.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-warm-white">
        <div className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel index="06">How we work</SectionLabel>
            <h2 className="mt-7 text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.12]">
              From discovery to delivery.
            </h2>
            <ActionLink href="/services" variant="text" className="mt-8">
              Explore our capabilities
            </ActionLink>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {approach.map((stage) => (
              <li key={stage.index} className="border-t border-line pt-5">
                <span className="eyebrow text-electric">{stage.index}</span>
                <h3 className="mt-3 text-lg font-medium">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
