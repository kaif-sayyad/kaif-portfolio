"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { projects, ProjectCategory, ProjectExperiment } from "@/data/projects";
import { profileConfig } from "@/data/profile";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Agentic & GenAI",
  "Deep Learning & RL",
  "Machine Learning",
];

function ExperimentPreviewPanel({ project }: { project: ProjectExperiment }) {
  // Show real repository screenshot for Handwritten Digit Classification
  if (project.screenshots && project.screenshots.length > 0) {
    const primary = project.screenshots[0];
    return (
      <div className="border border-border-grid bg-bg-main p-3">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-text-secondary uppercase">
          <span>REPO OUTPUT // VERIFIED SCREENSHOT</span>
          <span className="text-accent">{project.screenshots.length} PLOTS</span>
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-border-grid bg-bg-surface">
          <Image
            src={primary.src}
            alt={primary.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 380px"
            className="object-contain p-1"
          />
        </div>
        <p className="mt-2 font-mono text-[11px] text-text-secondary">
          {primary.caption}
        </p>
      </div>
    );
  }

  // Otherwise render a crisp typographic architecture pipeline schematic (never fake screenshots)
  return (
    <div className="border border-border-grid bg-bg-main p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-text-secondary uppercase">
        <span>EXECUTION PIPELINE</span>
        <span>{project.pipeline.length} STAGES</span>
      </div>
      <div className="space-y-2.5">
        {project.pipeline.map((stage, i) => (
          <div
            key={stage.step}
            className="flex items-start gap-3 border-l border-border-grid pl-3"
          >
            <span className="font-mono text-[11px] text-accent">
              {stage.step}
            </span>
            <div className="min-w-0">
              <div className="font-mono text-xs font-medium text-text-primary">
                {stage.title}
              </div>
              <div className="text-xs leading-snug text-text-secondary">
                {stage.detail}
              </div>
            </div>
            {i < project.pipeline.length - 1 ? null : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const visibleProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="border-b border-border-grid bg-bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          index="02"
          label="VERIFIED GITHUB REPOSITORIES"
          title="Research & Experiments"
          description="Practical AI, Deep Learning, Reinforcement Learning, and Machine Learning experiments backed directly by public repository code and notebook outputs."
        />

        {/* Category Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by technical domain"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`border px-3.5 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors ${
                  active
                    ? "border-accent bg-accent text-bg-main font-medium"
                    : "border-border-grid bg-bg-main text-text-secondary hover:border-text-secondary hover:text-text-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Experiment List */}
        <div className="space-y-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`border bg-bg-main transition-colors ${
                project.isFlagship
                  ? "border-accent/60"
                  : "border-border-grid hover:border-text-secondary/60"
              }`}
            >
              {/* Experiment header strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-grid bg-bg-surface px-5 py-3">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="font-semibold text-accent">
                    {project.id}
                  </span>
                  <span className="text-border-grid">—</span>
                  <span className="text-text-primary">{project.domain}</span>
                  {project.isFlagship ? (
                    <span className="border border-accent/50 px-2 py-0.5 text-[10px] tracking-wider text-accent uppercase">
                      Flagship Experiment
                    </span>
                  ) : null}
                </div>
                <div className="font-mono text-xs text-text-secondary">
                  {project.dateLabel}
                </div>
              </div>

              {/* Content grid */}
              <div className="grid grid-cols-1 gap-8 p-5 sm:p-6 lg:grid-cols-12">
                <div className="space-y-5 lg:col-span-7">
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-text-primary">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Problem & Approach */}
                  <div className="grid grid-cols-1 gap-4 border-t border-border-grid pt-4 sm:grid-cols-2">
                    <div>
                      <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                        Problem Statement
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                        {project.problemStatement}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                        Methodology
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-sm">
                        {project.approachSummary}
                      </p>
                    </div>
                  </div>

                  {/* Verified Metrics Row */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.verifiedResults.map((res) => (
                      <div
                        key={res.label}
                        className="border border-border-grid bg-bg-secondary p-3"
                      >
                        <div className="font-mono text-[10px] tracking-wider text-text-secondary uppercase">
                          {res.label}
                        </div>
                        <div className="mt-1 font-display text-base font-semibold text-accent">
                          {res.value}
                        </div>
                        {res.context ? (
                          <div className="mt-0.5 text-[11px] text-text-secondary">
                            {res.context}
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="border border-border-grid bg-bg-secondary px-2.5 py-1 font-mono text-[11px] text-text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action links */}
                  <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 bg-text-primary px-4 py-2 font-medium text-bg-main transition-colors hover:bg-accent"
                    >
                      <span>Inspect Experiment</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-border-grid px-3.5 py-2 text-text-secondary transition-colors hover:border-accent hover:text-accent"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub Repository</span>
                    </a>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-accent/50 px-3.5 py-2 text-accent transition-colors hover:bg-accent hover:text-bg-main"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}
                  </div>
                </div>

                {/* Right column: Screenshot or Pipeline Diagram */}
                <div className="lg:col-span-5">
                  <ExperimentPreviewPanel project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Explore All Repositories Footer Link */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-border-grid bg-bg-main p-6 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-xs tracking-wider text-accent uppercase">
              FULL REPOSITORY ARCHIVE
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              Browse all public repositories, Jupyter notebooks, and experimental prototypes on GitHub.
            </p>
          </div>
          <a
            href={profileConfig.social.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 border border-border-grid bg-bg-surface px-5 py-2.5 font-mono text-xs tracking-wider text-text-primary uppercase transition-colors hover:border-accent hover:text-accent"
          >
            <Github className="h-4 w-4" />
            <span>Explore All Repositories</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
