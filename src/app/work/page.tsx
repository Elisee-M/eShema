import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { ProjectItem } from "@/components/work/project-item";
import { ContactCta } from "@/components/home/contact-cta";
import { projectPlaceholders, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected projects and case studies from eShema. Verified work is published with the problem addressed, the solution delivered and the technologies used.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        index="01"
        label="Selected work"
        title="Real problems. Considered solutions."
        lead="We publish project details only when they are verified and approved — including the problem addressed, the solution delivered and the technologies used."
        aside={
          <div className="border-t border-line pt-6">
            <p className="eyebrow text-ink-muted">Publishing standard</p>
            <p className="mt-3 text-sm leading-relaxed text-obsidian/80">
              No invented clients, results or testimonials. Verified case studies
              will appear here as they are released.
            </p>
          </div>
        }
      />

      <section className="bg-paper">
        <div className="site-container py-12 md:py-20">
          {projects.length > 0 ? (
            <div className="border-b border-line">
              {projects.map((project) => (
                <ProjectItem key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <>
              <p className="eyebrow text-electric">
                Portfolio placeholders / Awaiting verified projects
              </p>
              <div className="mt-8 border-b border-line">
                {projectPlaceholders.map((placeholder) => (
                  <ProjectItem key={placeholder.slot} placeholder={placeholder} />
                ))}
              </div>
              <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-muted">
                These slots show the project format and can be replaced in
                <code className="mx-1 font-mono text-xs text-obsidian">
                  src/content/projects.ts
                </code>
                once approved project information is available.
              </p>
            </>
          )}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
