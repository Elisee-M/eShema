import type { ReactNode } from "react";
import { SectionLabel } from "@/components/ui/section-label";

type PageIntroProps = {
  index: string;
  label: string;
  title: string;
  lead: string;
  aside?: ReactNode;
};

export function PageIntro({
  index,
  label,
  title,
  lead,
  aside,
}: PageIntroProps) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h1 className="mt-8 max-w-[18ch] text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1.04]">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-[1.8] text-ink-muted md:text-lg">
            {lead}
          </p>
        </div>
        <div className="flex flex-col justify-end lg:col-span-3 lg:col-start-10">
          {aside}
        </div>
      </div>
    </section>
  );
}
