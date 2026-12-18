import React from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export default function SectionHeader({
  index,
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 border-b border-border-grid pb-6 md:mb-12">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-widest text-text-secondary uppercase">
        <span className="text-accent">{index}</span>
        <span className="text-border-grid">/</span>
        <span>{label}</span>
      </div>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
