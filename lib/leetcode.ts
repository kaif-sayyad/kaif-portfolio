import { profileConfig } from "@/data/profile";

export interface LeetCodeStats {
  isLive: boolean;
  username: string;
  ranking: number;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  profileUrl: string;
}

export async function getLeetCodeStats(): Promise<LeetCodeStats> {
  const username = profileConfig.social.leetcodeUsername;

  const query = `
    query getUserProfile($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          ranking
        }
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: profileConfig.social.leetcode,
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`LeetCode GraphQL returned ${res.status}`);
    }

    const json = await res.json();
    const user = json?.data?.matchedUser;
    if (!user) {
      throw new Error("LeetCode user payload missing");
    }

    const acList: Array<{ difficulty: string; count: number }> =
      user.submitStats?.acSubmissionNum ?? [];

    const countByDiff = (diff: string) =>
      acList.find((item) => item.difficulty === diff)?.count ?? 0;

    const totalSolved = countByDiff("All");
    if (!totalSolved) {
      throw new Error("LeetCode totalSolved empty");
    }

    return {
      isLive: true,
      username: user.username ?? username,
      ranking: Number(
        user.profile?.ranking ?? profileConfig.leetcodeFallback.ranking
      ),
      totalSolved,
      easySolved: countByDiff("Easy"),
      mediumSolved: countByDiff("Medium"),
      hardSolved: countByDiff("Hard"),
      profileUrl: profileConfig.social.leetcode,
    };
  } catch {
    return {
      isLive: false,
      ...profileConfig.leetcodeFallback,
      profileUrl: profileConfig.social.leetcode,
    };
  }
}
