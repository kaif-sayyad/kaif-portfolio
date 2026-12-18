import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import PrintButton from "@/components/PrintButton";
import { profileConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillDomains } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description: `Curriculum Vitae of ${profileConfig.name} — ${profileConfig.degree}`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top action bar (hidden when printing) */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border-grid pb-4 no-print">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-text-secondary hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
        <PrintButton />
      </div>

      {/* Resume Document */}
      <article className="border border-border-grid bg-bg-secondary p-6 sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black">
        <header className="border-b border-border-grid pb-6 print:border-neutral-300">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-text-primary print:text-black">
            {profileConfig.name}
          </h1>
          <p className="mt-1 font-mono text-xs tracking-wider text-accent uppercase print:text-neutral-700">
            {profileConfig.primaryTitle} · {profileConfig.location}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-text-secondary print:text-neutral-700">
            <span>{profileConfig.social.email}</span>
            <span>{profileConfig.social.phone}</span>
            <span>github.com/kaif-sayyad</span>
            <span>leetcode.com/u/kaif_sayyad</span>
          </div>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase print:text-neutral-800">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary print:text-neutral-800">
            B.Tech. student in Artificial Intelligence and Data Science with a strong interest in machine learning, deep learning, agentic AI, and data-driven systems. Builds practical ML and PyTorch projects with an aim to develop useful, responsible AI solutions.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase print:text-neutral-800">
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {profileConfig.academicTimeline.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-1 sm:flex-row"
              >
                <div>
                  <div className="text-sm font-medium text-text-primary print:text-black">
                    {edu.degree}
                  </div>
                  <div className="text-xs text-text-secondary print:text-neutral-700">
                    {edu.institution}
                  </div>
                </div>
                <div className="font-mono text-xs text-text-secondary sm:text-right print:text-neutral-700">
                  <div>{edu.period}</div>
                  <div>{edu.metrics.join(" · ")}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase print:text-neutral-800">
            Selected Projects (GitHub)
          </h2>
          <div className="mt-3 space-y-3">
            {projects.slice(0, 6).map((proj) => (
              <div key={proj.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-text-primary print:text-black">
                    {proj.title}
                  </span>
                  <span className="font-mono text-[11px] text-text-secondary print:text-neutral-600">
                    {proj.dateLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-text-secondary print:text-neutral-800">
                  {proj.shortDescription}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase print:text-neutral-800">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-2 text-xs">
            {skillDomains.map((dom) => (
              <div key={dom.id}>
                <span className="font-mono font-medium text-text-primary print:text-black">
                  {dom.title}:{" "}
                </span>
                <span className="text-text-secondary print:text-neutral-800">
                  {dom.skills.map((s) => s.name).join(", ")}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs tracking-wider text-accent uppercase print:text-neutral-800">
            Achievements & Languages
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary print:text-neutral-800">
            LeetCode: 358+ problems solved (leetcode.com/u/kaif_sayyad) · Smart India Hackathon (SIH) Prototype · Completed Course: AI & ML · Languages: {profileConfig.languages.join(", ")}.
          </p>
        </section>
      </article>
    </div>
  );
}
