import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { SectionLabel } from "@/components/ui/section-label";
import { ContactForm } from "@/components/contact/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with eShema about software engineering, AI and automation, IoT and embedded systems, or digital transformation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        index="01"
        label="Contact"
        title="Let's talk about what you want to build."
        lead="Whether you have a defined project, an early idea or a technology challenge to work through, we would like to hear about it. Tell us a little about the context and we will take it from there."
        aside={
          <div className="border-t border-line pt-6">
            <p className="eyebrow text-ink-muted">Audience</p>
            <p className="mt-3 text-sm leading-relaxed text-obsidian/80">
              Businesses, institutions, startups and individuals.
            </p>
            <p className="eyebrow mt-6 text-ink-muted">Based in</p>
            <p className="mt-2 text-sm text-obsidian/80">{site.contact.location}</p>
          </div>
        }
      />

      <section className="bg-paper">
        <div className="site-container grid gap-14 py-16 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionLabel index="02">Inquiry</SectionLabel>
            <h2 className="mt-7 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.14]">
              Tell us about your idea.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-ink-muted">
              Sharing the problem, the people involved and any constraints helps us
              respond with something genuinely useful.
            </p>

            <dl className="mt-10 space-y-6 border-t border-line pt-6 text-sm">
              <div>
                <dt className="eyebrow text-ink-muted">Email</dt>
                <dd className="mt-2 text-obsidian/80">
                  {site.contact.email ? (
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="text-electric hover:underline"
                    >
                      {site.contact.email}
                    </a>
                  ) : (
                    <span className="text-ink-muted">To be published</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-ink-muted">Location</dt>
                <dd className="mt-2 text-obsidian/80">{site.contact.location}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
