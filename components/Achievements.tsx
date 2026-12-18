import React from "react";
import { ArrowUpRight, Code2, Trophy } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import GitHubActivity from "@/components/GitHubActivity";
import { profileConfig } from "@/data/profile";
import type { GitHubActivityData } from "@/lib/github";
import type { LeetCodeStats } from "@/lib/leetcode";

interface AchievementsProps {
  githubData: GitHubActivityData;
  leetcodeStats: LeetCodeStats;
}

export default function Achievements({
  githubData,
  leetcodeStats,
}: AchievementsProps) {
  return (
    <section
      id="achievements"
      className="border-b border-border-grid bg-bg-secondary"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeader
          index="04"
          label="CODING ACTIVITY & MILESTONES"
          title="Achievements & Practice"
          description="Consistent algorithmic problem solving on LeetCode, Smart India Hackathon prototyping, and live public repository activity."
        />

        <div className="space-y-8">
          {/* Top Grid: LeetCode Live Stats + Verified Achievements */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LeetCode Card */}
            <div className="border border-border-grid bg-bg-main p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-border-grid pb-4">
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <Code2 className="h-4 w-4 text-accent" />
                  <span className="font-medium text-text-primary uppercase">
                    LEETCODE // {leetcodeStats.username}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-text-secondary uppercase">
                  {leetcodeStats.isLive ? "LIVE STATS" : "VERIFIED SNAPSHOT"}
                </span>
              </div>

              <div className="mt-5 flex items-baseline justify-between">
                <div>
                  <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                    Total Problems Solved
                  </div>
                  <div className="mt-1 font-display text-4xl font-semibold text-accent">
                    {leetcodeStats.totalSolved}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[11px] tracking-wider text-text-secondary uppercase">
                    Global Ranking
                  </div>
                  <div className="mt-1 font-mono text-base text-text-primary">
                    #{leetcodeStats.ranking.toLocaleString("en-US")}
                  </div>
                </div>
              </div>

              {/* Difficulty Breakdown */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="border border-border-grid bg-bg-secondary p-3">
                  <div className="font-mono text-[10px] text-text-secondary uppercase">
                    Easy
                  </div>
                  <div className="mt-1 font-display text-xl font-semibold text-text-primary">
                    {leetcodeStats.easySolved}
                  </div>
                </div>
                <div className="border border-border-grid bg-bg-secondary p-3">
                  <div className="font-mono text-[10px] text-text-secondary uppercase">
                    Medium
                  </div>
                  <div className="mt-1 font-display text-xl font-semibold text-text-primary">
                    {leetcodeStats.mediumSolved}
                  </div>
                </div>
                <div className="border border-border-grid bg-bg-secondary p-3">
                  <div className="font-mono text-[10px] text-text-secondary uppercase">
                    Hard
                  </div>
                  <div className="mt-1 font-display text-xl font-semibold text-accent">
                    {leetcodeStats.hardSolved}
                  </div>
                </div>
              </div>

              <a
                href={leetcodeStats.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
              >
                <span>Verify on leetcode.com/u/{leetcodeStats.username}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Verified Achievements List */}
            <div className="border border-border-grid bg-bg-main lg:col-span-7">
              <div className="flex items-center justify-between border-b border-border-grid bg-bg-surface px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs text-text-primary uppercase">
                  <Trophy className="h-4 w-4 text-accent" />
                  <span>Verified Technical Milestones</span>
                </div>
              </div>

              <div className="divide-y divide-border-grid">
                {profileConfig.achievements.map((item) => (
                  <div key={item.id} className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-accent">{item.code}</span>
                      <span className="border border-border-grid px-2 py-0.5 text-text-secondary uppercase">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-medium text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                      {item.summary}
                    </p>
                    {item.evidenceUrl ? (
                      <a
                        href={item.evidenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                      >
                        <span>{item.evidenceLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <div className="mt-3 font-mono text-[11px] text-text-secondary">
                        Source: {item.evidenceLabel}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live GitHub Telemetry */}
          <GitHubActivity data={githubData} />
        </div>
      </div>
    </section>
  );
}
