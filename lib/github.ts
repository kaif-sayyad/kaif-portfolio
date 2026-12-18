import { profileConfig } from "@/data/profile";

export interface GitHubProfile {
  login: string;
  htmlUrl: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  updatedAt: string;
}

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  htmlUrl: string;
  homepage: string | null;
  stargazersCount: number;
  forksCount: number;
  fork: boolean;
  updatedAt: string;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface GitHubActivityData {
  isLive: boolean;
  profile: GitHubProfile;
  repos: GitHubRepoSummary[];
  languages: LanguageStat[];
  totalStars: number;
  originalRepoCount: number;
}

const FALLBACK_PROFILE: GitHubProfile = {
  login: "kaif-sayyad",
  htmlUrl: "https://github.com/kaif-sayyad",
  avatarUrl: "https://avatars.githubusercontent.com/u/197363289?v=4",
  publicRepos: 12,
  followers: 0,
  following: 1,
  createdAt: "2025-02-01T08:08:28Z",
  updatedAt: "2026-12-07T10:58:38Z",
};

const FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    id: 1425957981,
    name: "counselor-chatbot",
    description:
      "Resilient bilingual AI career counselling chatbot powered by Groq (Qwen3-32B) with Number Guard and 4-tier offline fallback.",
    language: "Python",
    htmlUrl: "https://github.com/kaif-sayyad/counselor-chatbot",
    homepage: "https://counselor-chatbot-two.vercel.app",
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-10-20T05:47:58Z",
  },
  {
    id: 1412041745,
    name: "SIH-prototype",
    description:
      "SkillPath Family Counselling Portal with Gemini RAG, Number Verification Guard, and Flutter/Dart local backend port.",
    language: "Dart",
    htmlUrl: "https://github.com/kaif-sayyad/SIH-prototype",
    homepage: "https://sih-prototype-three-xi.vercel.app",
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-10-10T13:13:21Z",
  },
  {
    id: 1200000004,
    name: "AI-Youtube-Vedio-Analyzer",
    description:
      "Agentic AI YouTube video analyzer using Agno Framework, Groq Qwen3-32B, and Streamlit.",
    language: "Python",
    htmlUrl: "https://github.com/kaif-sayyad/AI-Youtube-Vedio-Analyzer",
    homepage: null,
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-06-30T05:48:27Z",
  },
  {
    id: 1200000005,
    name: "flappy-bird-dqn",
    description:
      "PyTorch Deep Q-Network reinforcement learning agent with experience replay and target network sync.",
    language: "Python",
    htmlUrl: "https://github.com/kaif-sayyad/flappy-bird-dqn",
    homepage: null,
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-06-12T09:45:22Z",
  },
  {
    id: 1200000006,
    name: "Handwritten-Digit-Classification",
    description:
      "PyTorch CNN (99.06%) vs RNN (94.39%) benchmark on MNIST with confusion matrices.",
    language: "Jupyter Notebook",
    htmlUrl: "https://github.com/kaif-sayyad/Handwritten-Digit-Classification",
    homepage: null,
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-06-09T05:38:55Z",
  },
  {
    id: 1200000007,
    name: "Health-risk-classification-ml",
    description:
      "Supervised ML project using Voting and Boosting classifiers for health risk prediction",
    language: "Jupyter Notebook",
    htmlUrl: "https://github.com/kaif-sayyad/Health-risk-classification-ml",
    homepage: null,
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-02-01T17:09:29Z",
  },
  {
    id: 1200000009,
    name: "E-commerce-purchase-prediction",
    description:
      "A machine learning project that predicts online shopper purchase intent using session-based behavioral data and a Decision Tree model.",
    language: "Jupyter Notebook",
    htmlUrl: "https://github.com/kaif-sayyad/E-commerce-purchase-prediction",
    homepage: null,
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-01-18T12:44:50Z",
  },
  {
    id: 1200000010,
    name: "Credit-Wise-Loan-system",
    description:
      "Supervised binary classification pipeline for loan approval prediction.",
    language: "Jupyter Notebook",
    htmlUrl: "https://github.com/kaif-sayyad/Credit-Wise-Loan-system",
    homepage: null,
    stargazersCount: 0,
    forksCount: 0,
    fork: false,
    updatedAt: "2026-01-14T10:33:51Z",
  },
];

function computeLanguageStats(repos: GitHubRepoSummary[]): LanguageStat[] {
  const counts = new Map<string, number>();
  let total = 0;

  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    total += 1;
  }

  if (total === 0) return [];

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

export async function getGitHubActivity(): Promise<GitHubActivityData> {
  const username = profileConfig.social.githubUsername;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "kaif-portfolio-nextjs",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error(
        `GitHub API responded with ${profileRes.status} / ${reposRes.status}`
      );
    }

    const profileJson = await profileRes.json();
    const reposJson = await reposRes.json();

    const profile: GitHubProfile = {
      login: profileJson.login ?? username,
      htmlUrl: profileJson.html_url ?? profileConfig.social.github,
      avatarUrl: profileJson.avatar_url ?? FALLBACK_PROFILE.avatarUrl,
      publicRepos: Number(profileJson.public_repos ?? 0),
      followers: Number(profileJson.followers ?? 0),
      following: Number(profileJson.following ?? 0),
      createdAt: profileJson.created_at ?? FALLBACK_PROFILE.createdAt,
      updatedAt: profileJson.updated_at ?? FALLBACK_PROFILE.updatedAt,
    };

    const repos: GitHubRepoSummary[] = Array.isArray(reposJson)
      ? reposJson.map((r) => ({
          id: Number(r.id),
          name: String(r.name),
          description: r.description ?? null,
          language: r.language ?? null,
          htmlUrl: String(r.html_url),
          homepage: r.homepage ? String(r.homepage) : null,
          stargazersCount: Number(r.stargazers_count ?? 0),
          forksCount: Number(r.forks_count ?? 0),
          fork: Boolean(r.fork),
          updatedAt: String(r.updated_at),
        }))
      : FALLBACK_REPOS;

    const originalRepos = repos.filter((r) => !r.fork);
    const totalStars = repos.reduce((acc, r) => acc + r.stargazersCount, 0);

    return {
      isLive: true,
      profile,
      repos,
      languages: computeLanguageStats(repos),
      totalStars,
      originalRepoCount: originalRepos.length,
    };
  } catch {
    return {
      isLive: false,
      profile: FALLBACK_PROFILE,
      repos: FALLBACK_REPOS,
      languages: computeLanguageStats(FALLBACK_REPOS),
      totalStars: 0,
      originalRepoCount: FALLBACK_REPOS.length,
    };
  }
}
