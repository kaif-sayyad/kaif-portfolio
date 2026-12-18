import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { profileConfig } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="border-b border-border-grid bg-bg-main">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          index="01"
          label="BACKGROUND & ACADEMIC PROFILE"
          title="About Me"
          description={profileConfig.alternativeTagline}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative */}
          <div className="space-y-5 lg:col-span-6">
            {profileConfig.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-text-secondary"
              >
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 gap-4 border border-border-grid bg-bg-secondary p-5 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                  Primary Focus
                </div>
                <div className="mt-1 font-display text-sm font-medium text-text-primary">
                  ML · Deep Learning · Agentic AI
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                  Location
                </div>
                <div className="mt-1 font-display text-sm font-medium text-text-primary">
                  {profileConfig.location}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                  Long-Term Goal
                </div>
                <div className="mt-1 font-display text-sm font-medium text-text-primary">
                  {profileConfig.secondaryTitle}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                  Languages
                </div>
                <div className="mt-1 font-display text-sm font-medium text-text-primary">
                  {profileConfig.languages.join(" · ")}
                </div>
              </div>
            </div>
          </div>

          {/* Academic Timeline */}
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center justify-between font-mono text-xs tracking-wider text-text-secondary uppercase">
              <span>ACADEMIC TIMELINE</span>
              <span className="text-accent">VERIFIED RECORDS</span>
            </div>

            <div className="border border-border-grid bg-bg-secondary">
              {profileConfig.academicTimeline.map((item, idx) => (
                <div
                  key={item.id}
                  className={`p-5 ${
                    idx !== profileConfig.academicTimeline.length - 1
                      ? "border-b border-border-grid"
                      : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-wider text-accent uppercase">
                      {item.stage}
                    </span>
                    <span className="font-mono text-[11px] text-text-secondary">
                      {item.period} · {item.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-medium text-text-primary">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {item.institution}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="border border-border-grid bg-bg-surface px-2.5 py-1 font-mono text-xs text-text-primary"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-text-secondary">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
