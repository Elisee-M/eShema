import { ActionLink } from "@/components/ui/action-link";
import { HeroComposition } from "@/components/home/hero-composition";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="border-b border-line">
      <div className="site-container grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="flex flex-col justify-between lg:col-span-7 lg:pr-8">
          <div>
            <p className="eyebrow flex items-center gap-3 text-ink-muted">
              <span className="inline-block h-1.5 w-1.5 bg-electric" aria-hidden="true" />
              {site.name} / Technology &amp; Digital Innovation
            </p>

            <h1 className="mt-8 max-w-[14ch] text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-obsidian">
              Technology that moves ideas forward.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-[1.75] text-ink-muted md:text-lg">
              We design, engineer and deliver digital solutions that help businesses
              and people solve real-world challenges.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ActionLink href="/services">Explore our capabilities</ActionLink>
              <ActionLink href="/contact" variant="secondary">
                Start a conversation
              </ActionLink>
            </div>
          </div>

          <div className="mt-14 flex items-center gap-4 border-t border-line pt-6 lg:mt-20">
            <span className="eyebrow text-electric">Promise</span>
            <p className="text-sm font-medium text-obsidian">{site.promise}</p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pt-2">
          <HeroComposition />
        </div>
      </div>
    </section>
  );
}
