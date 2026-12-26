import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/section-label";
import { site } from "@/lib/site";

export function Introduction() {
  return (
    <section className="border-b border-line bg-warm-white">
      <div className="site-container grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionLabel index="01" tone="light">
            Who we are
          </SectionLabel>
          <h2 className="mt-7 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1]">
            Engineering with purpose.
          </h2>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7 lg:col-start-6">
          <p className="max-w-2xl text-lg leading-[1.75] text-obsidian/85 md:text-xl">
            eShema combines software engineering, emerging technologies and creative
            problem-solving to build digital solutions that are useful, dependable and
            built to last. We work alongside businesses, institutions, startups and
            individuals — from first idea through to real-world use.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
            <p className="eyebrow text-ink-muted">{site.tagline}</p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-electric transition-colors hover:text-obsidian"
            >
              About eShema
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
