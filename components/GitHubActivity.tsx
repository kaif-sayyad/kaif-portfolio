import React from "react";
import { ArrowUpRight, GitFork, Github, Star } from "lucide-react";
import type { GitHubActivityData } from "@/lib/github";

interface GitHubActivityProps {
  data: GitHubActivityData;
}

export default function GitHubActivity({ data }: GitHubActivityProps) {
  const { profile, repos, languages, originalRepoCount, isLive } = data;
  const recentRepos = repos.filter((r) => !r.fork).slice(0, 6);

  return (
    <div className="border border-border-grid bg-bg-main">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-grid bg-bg-surface px-5 py-3.5">
        <div className="flex items-center gap-2.5 font-mono text-xs">
          <Github className="h-4 w-4 text-accent" />
          <span className="font-medium text-text-primary">
            GITHUB TELEMETRY // @{profile.login}
          </span>
        </div>
        <span className="font-mono text-[11px] text-text-secondary">
          {isLive ? "LIVE REST API (CACHED 1H)" : "VERIFIED SNAPSHOT"}
        </span>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 border-b border-border-grid sm:grid-cols-4">
        <div className="border-r border-b border-border-grid p-4 sm:border-b-0">
          <div className="font-mono text-[10px] tracking-wider text-text-secondary uppercase">
            Public Repos
          </div>
          <div className="mt-1 font-display text-2xl font-semibold text-accent">
            {profile.publicRepos}
          </div>
        </div>
        <div className="border-b border-border-grid p-4 sm:border-r sm:border-b-0">
          <div className="font-mono text-[10px] tracking-wider text-text-secondary uppercase">
            Original Projects
          </div>
          <div className="mt-1 font-display text-2xl font-semibold text-text-primary">
            {originalRepoCount}
          </div>
        </div>
        <div className="border-r border-border-grid p-4">
          <div className="font-mono text-[10px] tracking-wider text-text-secondary uppercase">
            Primary Language
          </div>
          <div className="mt-1 font-display text-2xl font-semibold text-text-primary">
            {languages[0]?.language ?? "Python"}
          </div>
        </div>
        <div className="p-4">
          <div className="font-mono text-[10px] tracking-wider text-text-secondary uppercase">
            Account Active Since
          </div>
          <div className="mt-1 font-display text-2xl font-semibold text-text-primary">
            {new Date(profile.createdAt).getUTCFullYear()}
          </div>
        </div>
      </div>

      {/* Language breakdown bar */}
      {languages.length > 0 ? (
        <div className="border-b border-border-grid p-5">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-text-secondary uppercase">
            <span>Repository Language Distribution</span>
            <span>By Repository Count</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {languages.map((item, idx) => (
              <div
                key={item.language}
                className="flex items-center gap-2 border border-border-grid bg-bg-secondary px-3 py-1.5 font-mono text-xs"
              >
                <span
                  className={`inline-block h-2 w-2 ${
                    idx === 0 ? "bg-accent" : "bg-text-secondary"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-text-primary">{item.language}</span>
                <span className="text-text-secondary">
                  {item.count} ({item.percentage}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Recent Repositories list */}
      <div className="divide-y divide-border-grid">
        {recentRepos.map((repo) => (
          <a
            key={repo.id}
            href={repo.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-2 px-5 py-3.5 transition-colors hover:bg-bg-secondary sm:flex-row sm:items-center"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-sm font-medium text-text-primary group-hover:text-accent">
                  {repo.name}
                </span>
                {repo.language ? (
                  <span className="border border-border-grid px-1.5 py-0.5 font-mono text-[10px] text-text-secondary">
                    {repo.language}
                  </span>
                ) : null}
              </div>
              {repo.description ? (
                <p className="mt-1 truncate text-xs text-text-secondary">
                  {repo.description}
                </p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-4 font-mono text-[11px] text-text-secondary">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3" />
                {repo.stargazersCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3 w-3" />
                {repo.forksCount}
              </span>
              <span>
                {new Date(repo.updatedAt).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
