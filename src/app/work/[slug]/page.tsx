import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/content/projects";
import { ProjectFrame } from "@/components/work/project-frame";
import { SectionLabel } from "@/components/ui/section-label";
import { ContactCta } from "@/components/home/contact-cta";

type PageProps = { params: Promise<{ slug: string }> };

const published = projects.filter((project) => project.caseStudy);

export function generateStaticParams() {
  return published.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = published.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.solution,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = published.find((item) => item.slug === slug);
  if (!project) notFound();

  const others = published.filter((item) => item.slug !== slug);

  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="site-container py-14 md:py-20">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted transition-colors hover:text-electric"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All work
          </Link>
          <p className="eyebrow mt-12 text-electric">{project.category}</p>
          <h1 className="mt-5 max-w-[18ch] text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06]">
            {project.title}
          </h1>
        </div>
      </section>

      <section className="border-b border-line bg-warm-white">
        <div className="site-container py-12 md:py-16">
          <ProjectFrame image={project.image} slot={project.slug} />
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="site-container grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index="01">Problem addressed</SectionLabel>
            <p className="mt-6 text-base leading-[1.8] text-obsidian/85">
              {project.problem}
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SectionLabel index="02">Solution delivered</SectionLabel>
            <p className="mt-6 text-base leading-[1.8] text-obsidian/85">
              {project.solution}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-warm-white">
        <div className="site-container grid gap-8 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel index="03">Technologies</SectionLabel>
          </div>
          <ul className="flex flex-wrap gap-2.5 lg:col-span-8 lg:col-start-5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-line bg-paper px-3 py-2 font-mono text-xs text-ink-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-b border-line bg-paper">
          <div className="site-container py-14">
            <SectionLabel index="04">More work</SectionLabel>
            <ul className="mt-8 border-t border-line">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/work/${item.slug}`}
                    className="flex items-center justify-between border-b border-line py-5 text-lg font-medium transition-colors hover:text-electric"
                  >
                    <span>{item.title}</span>
                    <span className="eyebrow text-ink-muted">{item.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContactCta />
    </>
  );
}
