import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectVisualPreview } from "@/components/ProjectVisualPreview";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article className="py-16 sm:py-28">
      <div className="studio-container">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C] transition-colors hover:text-[#14243A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Case Studies</span>
        </Link>

        {/* Header */}
        <header className="mt-10 border-b border-[#E3E7EE] pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#315EF5]">
              Case Study {project.number} · {project.category}
            </span>
            <span className="h-3 w-[1px] bg-[#E3E7EE]" aria-hidden="true" />
            <span className="font-mono text-[11px] text-[#5F6B7C]">
              {project.statusNote}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#14243A]">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-[1.68] text-[#5F6B7C] sm:text-lg">
            {project.overview}
          </p>

          <p className="mt-7 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#14243A]">
            {project.tools.join("  ·  ")}
          </p>
        </header>

        {/* Visual Showcase */}
        <section className="mt-14">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5F6B7C]">
            Visual Architecture &amp; Illustrative Model
          </h2>
          <div className="mt-5">
            <ProjectVisualPreview visualType={project.visualType} />
          </div>
          <p className="mt-3 text-xs text-[#5F6B7C]">{project.visualCaption}</p>
        </section>

        {/* Problem / Objective / Data Source */}
        <section className="mt-16 grid gap-10 border-t border-[#E3E7EE] pt-14 lg:grid-cols-3">
          <div className="border-t border-[#E3E7EE] pt-5 lg:border-t-0 lg:pt-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#315EF5]">
              01 · Business Problem
            </p>
            <p className="mt-3 text-sm leading-[1.68] text-[#5F6B7C]">
              {project.businessProblem}
            </p>
          </div>

          <div className="border-t border-[#E3E7EE] pt-5 lg:border-t-0 lg:pt-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#315EF5]">
              02 · Objective
            </p>
            <p className="mt-3 text-sm leading-[1.68] text-[#5F6B7C]">
              {project.objective}
            </p>
          </div>

          <div className="border-t border-[#E3E7EE] pt-5 lg:border-t-0 lg:pt-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#315EF5]">
              03 · Dataset / Data Source
            </p>
            <p className="mt-3 text-sm leading-[1.68] text-[#5F6B7C]">
              {project.datasetSource}
            </p>
          </div>
        </section>

        {/* Methodology */}
        <section className="mt-16 border-t border-[#E3E7EE] pt-14">
          <h2 className="font-display text-2xl font-medium tracking-[-0.03em] text-[#14243A] sm:text-3xl">
            Methodology &amp; Pipeline Design
          </h2>

          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {project.methodology.map((item) => (
              <div key={item.step} className="border-t border-[#E3E7EE] pt-5">
                <span className="font-mono text-xs text-[#315EF5]">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-medium text-[#14243A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-[#5F6B7C]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Results Placeholder & Links */}
        <section className="mt-16 grid gap-8 border-t border-[#E3E7EE] pt-14 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#E3E7EE] bg-white p-6 sm:p-9 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#315EF5]">
              Outcomes &amp; Architectural Notes
            </p>
            <ul className="mt-5 space-y-3.5">
              {project.resultsPlaceholder.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-3 text-sm leading-[1.65] text-[#5F6B7C]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#315EF5]"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E3E7EE] bg-[#FAFAF8] p-6 sm:p-9 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#5F6B7C]">
              Deliverables &amp; Repository
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#14243A]">
              {project.deliverablesPlaceholder.map((deliv) => (
                <li key={deliv} className="border-b border-[#E3E7EE] pb-2.5">
                  {deliv}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-pill-primary px-5 py-2.5 text-xs"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Repository</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E3E7EE] bg-white px-4 py-2 font-mono text-xs text-[#5F6B7C]">
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub link pending / on request</span>
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-pill-secondary px-5 py-2.5 text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Next Case Study */}
        <div className="mt-16 border-t border-[#E3E7EE] pt-12">
          <Link
            href={`/work/${nextProject.slug}`}
            className="studio-card group flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-9"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#5F6B7C]">
                Next Case Study · {nextProject.number}
              </span>
              <h3 className="mt-1.5 font-display text-xl font-medium text-[#14243A] transition-colors group-hover:text-[#315EF5] sm:text-2xl">
                {nextProject.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#14243A] transition-colors group-hover:text-[#315EF5]">
              <span>Explore</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
