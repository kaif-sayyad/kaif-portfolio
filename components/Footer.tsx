import React from "react";
import Link from "next/link";
import { profileConfig } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="bg-bg-main py-8 no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 font-mono text-xs text-text-secondary sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-1.5 w-1.5 bg-accent" aria-hidden="true" />
          <span>
            {profileConfig.name} · {profileConfig.primaryTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/#projects" className="hover:text-text-primary">
            Experiments
          </Link>
          <Link href="/resume" className="hover:text-text-primary">
            Resume
          </Link>
          <a
            href={profileConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={profileConfig.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
