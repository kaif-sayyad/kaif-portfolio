import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { skillDomains } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-border-grid bg-bg-main">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          index="03"
          label="TECHNICAL CAPABILITIES"
          title="Skills by Domain"
          description="Core foundations across programming, classical machine learning, PyTorch deep learning, generative & agentic AI, and computer vision—grounded in repository implementations."
        />

        <div className="grid grid-cols-1 border-t border-l border-border-grid md:grid-cols-2 lg:grid-cols-3">
          {skillDomains.map((domain) => (
            <div
              key={domain.id}
              className="flex flex-col justify-between border-r border-b border-border-grid bg-bg-secondary p-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-text-secondary">
                  <span className="text-accent">{domain.code}</span>
                  <span>{domain.skills.length} AREAS</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-text-primary">
                  {domain.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                  {domain.subtitle}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-border-grid pt-4">
                  {domain.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="font-medium text-text-primary">
                        {skill.name}
                      </span>
                      {skill.evidence ? (
                        <span className="shrink-0 font-mono text-[10px] text-text-secondary">
                          {skill.evidence}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
