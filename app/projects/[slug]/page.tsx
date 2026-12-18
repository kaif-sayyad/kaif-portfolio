import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Experiment Not Found" };
  }
  return {
    title: `${project.id} — ${project.title}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < projects.length - 1
      ? projects[currentIdx + 1]
      : null;

  return (
    <div className="bg-bg-main">
      {/* Top experiment header */}
      <section className="border-b border-border-grid tech-grid-bg">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>BACK TO EXPERIMENTS</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="font-semibold text-accent">{project.id}</span>
            <span className="text-border-grid">/</span>
            <span className="text-text-secondary uppercase">
              {project.domain}
            </span>
            <span className="text-border-grid">/</span>
            <span className="text-text-secondary">{project.dateLabel}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-medium text-bg-main uppercase transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" />
              <span>View Repository ({project.repoName})</span>
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-accent/60 bg-bg-secondary px-5 py-2.5 font-medium text-accent uppercase transition-colors hover:bg-accent hover:text-bg-main"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Live Demo</span>
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {/* Main technical specification */}
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Verified Results Row */}
        <section>
          <div className="mb-4 font-mono text-xs tracking-wider text-text-secondary uppercase">
            VERIFIED OUTPUTS & PARAMETERS
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.verifiedResults.map((res) => (
              <div
                key={res.label}
                className="border border-border-grid bg-bg-secondary p-5"
              >
                <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                  {res.label}
                </div>
                <div className="mt-1.5 font-display text-2xl font-semibold text-accent">
                  {res.value}
                </div>
                {res.context ? (
                  <p className="mt-1 text-xs text-text-secondary">
                    {res.context}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* Problem Statement & Dataset */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-border-grid bg-bg-secondary p-6">
            <h2 className="font-mono text-xs tracking-wider text-accent uppercase">
              01 // Problem Statement
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.problemStatement}
            </p>
          </div>

          <div className="border border-border-grid bg-bg-secondary p-6">
            <h2 className="font-mono text-xs tracking-wider text-accent uppercase">
              02 // Dataset & Input Specification
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {project.datasetOrInput}
            </p>
          </div>
        </section>

        {/* Architecture / Workflow Pipeline Diagram */}
        <section className="border border-border-grid bg-bg-secondary p-6">
          <div className="mb-5 flex items-center justify-between font-mono text-xs">
            <span className="tracking-wider text-accent uppercase">
              03 // System & Model Pipeline
            </span>
            <span className="text-text-secondary">
              {project.pipeline.length} STAGES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {project.pipeline.map((stage) => (
              <div
                key={stage.step}
                className="relative border border-border-grid bg-bg-main p-4"
              >
                <div className="font-mono text-xs font-semibold text-accent">
                  STAGE_{stage.step}
                </div>
                <div className="mt-2 font-display text-base font-medium text-text-primary">
                  {stage.title}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Methodology Details */}
        <section className="border border-border-grid bg-bg-secondary p-6">
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase">
            04 // Implementation & Methodology
          </h2>
          <ul className="mt-4 space-y-3">
            {project.methodology.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary sm:text-base"
              >
                <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-border-grid pt-5">
            <div className="mb-3 font-mono text-[11px] tracking-wider text-text-secondary uppercase">
              Technologies & Libraries Used
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-border-grid bg-bg-main px-3 py-1 font-mono text-xs text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Confusion Matrices (when recorded in notebook outputs) */}
        {project.confusionMatrices && project.confusionMatrices.length > 0 ? (
          <section className="space-y-4">
            <div className="font-mono text-xs tracking-wider text-accent uppercase">
              05 // Verified Confusion Matrices (Notebook Outputs)
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.confusionMatrices.map((cm) => (
                <div
                  key={cm.title}
                  className="border border-border-grid bg-bg-secondary p-5"
                >
                  <h3 className="font-display text-base font-medium text-text-primary">
                    {cm.title}
                  </h3>
                  {cm.note ? (
                    <p className="mt-1 font-mono text-xs text-text-secondary">
                      {cm.note}
                    </p>
                  ) : null}

                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full border-collapse font-mono text-xs">
                      <thead>
                        <tr>
                          <th className="border border-border-grid bg-bg-main p-2 text-left text-text-secondary">
                            Actual \ Pred
                          </th>
                          <th className="border border-border-grid bg-bg-main p-2 text-center text-text-secondary">
                            {cm.labels[0]}
                          </th>
                          <th className="border border-border-grid bg-bg-main p-2 text-center text-text-secondary">
                            {cm.labels[1]}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th className="border border-border-grid bg-bg-main p-2 text-left text-text-secondary">
                            {cm.labels[0]}
                          </th>
                          <td className="border border-border-grid bg-accent/15 p-3 text-center font-semibold text-accent">
                            {cm.matrix[0][0]}
                          </td>
                          <td className="border border-border-grid bg-bg-main p-3 text-center text-text-secondary">
                            {cm.matrix[0][1]}
                          </td>
                        </tr>
                        <tr>
                          <th className="border border-border-grid bg-bg-main p-2 text-left text-text-secondary">
                            {cm.labels[1]}
                          </th>
                          <td className="border border-border-grid bg-bg-main p-3 text-center text-text-secondary">
                            {cm.matrix[1][0]}
                          </td>
                          <td className="border border-border-grid bg-accent/15 p-3 text-center font-semibold text-accent">
                            {cm.matrix[1][1]}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Real Repository Screenshots (Handwritten Digit Classification) */}
        {project.screenshots && project.screenshots.length > 0 ? (
          <section className="space-y-4">
            <div className="font-mono text-xs tracking-wider text-accent uppercase">
              05 // Repository Output Screenshots
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="border border-border-grid bg-bg-secondary p-4"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-grid bg-bg-main">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-contain p-1"
                    />
                  </div>
                  <figcaption className="mt-3 font-mono text-xs text-text-secondary">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* Previous / Next Experiment Navigation */}
        <nav
          aria-label="Experiment navigation"
          className="grid grid-cols-1 gap-4 border-t border-border-grid pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group border border-border-grid bg-bg-secondary p-4 transition-colors hover:border-accent"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] text-text-secondary">
                <ArrowLeft className="h-3.5 w-3.5 group-hover:text-accent" />
                <span>PREVIOUS // {prevProject.id}</span>
              </div>
              <div className="mt-1 font-display text-base font-medium text-text-primary group-hover:text-accent">
                {prevProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group border border-border-grid bg-bg-secondary p-4 text-right transition-colors hover:border-accent"
            >
              <div className="flex items-center justify-end gap-2 font-mono text-[11px] text-text-secondary">
                <span>NEXT // {nextProject.id}</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:text-accent" />
              </div>
              <div className="mt-1 font-display text-base font-medium text-text-primary group-hover:text-accent">
                {nextProject.title}
              </div>
            </Link>
          ) : null}
        </nav>
      </div>
    </div>
  );
}
