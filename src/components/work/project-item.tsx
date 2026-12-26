import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectPlaceholder } from "@/content/projects";
import { ProjectFrame } from "@/components/work/project-frame";

type ProjectItemProps = {
  project?: Project;
  placeholder?: ProjectPlaceholder;
};

export function ProjectItem({ project, placeholder }: ProjectItemProps) {
  if (project) {
    return (
      <article className="grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <ProjectFrame image={project.image} slot={project.slug} />
        </div>
        <div className="flex flex-col md:col-span-5">
          <p className="eyebrow text-electric">{project.category}</p>
          <h3 className="mt-4 text-2xl leading-tight md:text-3xl">{project.title}</h3>
          <dl className="mt-8 space-y-6 text-sm leading-relaxed">
            <div>
              <dt className="eyebrow text-ink-muted">Problem</dt>
              <dd className="mt-2 text-obsidian/85">{project.problem}</dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-muted">Solution</dt>
              <dd className="mt-2 text-obsidian/85">{project.solution}</dd>
            </div>
            <div>
              <dt className="eyebrow text-ink-muted">Technologies</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-line px-2.5 py-1 font-mono text-xs text-ink-muted"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          {project.caseStudy && (
            <Link
              href={`/work/${project.slug}`}
              className="group mt-8 inline-flex items-center gap-2 self-start text-sm font-semibold text-electric transition-colors hover:text-obsidian"
            >
              Read case study
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          )}
        </div>
      </article>
    );
  }

  if (placeholder) {
    return (
      <article className="grid gap-8 border-t border-line py-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <ProjectFrame slot={placeholder.slot} />
        </div>
        <div className="flex flex-col justify-center md:col-span-5">
          <p className="eyebrow text-ink-muted">
            Placeholder {placeholder.slot} / Awaiting verified project
          </p>
          <h3 className="mt-4 text-2xl leading-tight text-obsidian/70 md:text-3xl">
            {placeholder.focus}
          </h3>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-muted">
            {placeholder.note}
          </p>
        </div>
      </article>
    );
  }

  return null;
}
