import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/action-link";
import { SectionLabel } from "@/components/ui/section-label";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="bg-warm-white">
      <div className="site-container py-24 md:py-32">
        <SectionLabel index="404">Page not found</SectionLabel>
        <h1 className="mt-8 max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.06]">
          This route does not exist.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted">
          The page you are looking for may have moved or has not been published yet.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ActionLink href="/">Return home</ActionLink>
          <ActionLink href="/contact" variant="secondary">
            Get in touch
          </ActionLink>
        </div>
      </div>
    </section>
  );
}
