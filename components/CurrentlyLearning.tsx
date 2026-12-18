import React from "react";
import SectionHeader from "@/components/SectionHeader";
import { profileConfig } from "@/data/profile";

export default function CurrentlyLearning() {
  return (
    <section id="learning" className="border-b border-border-grid bg-bg-main">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          index="05"
          label="CONTINUOUS EXPERIMENTATION"
          title="Currently Exploring"
          description="Active engineering areas I am studying to bridge academic ML notebooks and production-ready AI systems."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {profileConfig.currentlyExploring.map((item, idx) => (
            <div
              key={item.id}
              className="border border-border-grid bg-bg-secondary p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-text-secondary">
                  TRACK_0{idx + 1} // {item.focus}
                </span>
                <span className="inline-flex items-center gap-1.5 border border-accent/40 px-2 py-0.5 text-[10px] tracking-wider text-accent uppercase">
                  <span
                    className="inline-block h-1.5 w-1.5 bg-accent"
                    aria-hidden="true"
                  />
                  {item.status}
                </span>
              </div>

              <h3 className="mt-3 font-display text-xl font-semibold text-text-primary">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
