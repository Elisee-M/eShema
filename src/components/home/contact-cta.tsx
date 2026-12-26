import { ActionLink } from "@/components/ui/action-link";
import { SectionLabel } from "@/components/ui/section-label";

export function ContactCta() {
  return (
    <section className="bg-paper">
      <div className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <SectionLabel index="05">Start something</SectionLabel>
          <h2 className="mt-7 max-w-[16ch] text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06]">
            Have an idea worth building?
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg">
            Let&apos;s discuss how technology can help bring your next idea to life.
            Businesses, startups, institutions and individuals are welcome.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
          <ActionLink href="/contact">Talk to our team</ActionLink>
        </div>
      </div>
    </section>
  );
}
