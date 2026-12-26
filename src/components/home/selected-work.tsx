import { projectPlaceholders, projects } from "@/content/projects";
import { ProjectItem } from "@/components/work/project-item";
import { SectionLabel } from "@/components/ui/section-label";
import { ActionLink } from "@/components/ui/action-link";

export function SelectedWork() {
  const visibleProjects = projects.slice(0, 2);

  return (
    <section className="border-b border-line bg-warm-white">
      <div className="site-container py-16 md:py-24">
        <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="03">Selected work</SectionLabel>
            <h2 className="mt-7 max-w-[16ch] text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08]">
              Work we can stand behind.
            </h2>
          </div>
          <ActionLink href="/work" variant="text">
            View all work
          </ActionLink>
        </header>

        {visibleProjects.length > 0 ? (
          <div className="border-b border-line">
            {visibleProjects.map((project) => (
              <ProjectItem key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <>
            <div className="border-b border-line">
              {projectPlaceholders.map((placeholder) => (
                <ProjectItem key={placeholder.slot} placeholder={placeholder} />
              ))}
            </div>
            <p className="eyebrow mt-6 max-w-2xl text-ink-muted">
              Note: We publish completed work only with verified details and client
              approval. The slots above are editable placeholders.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
