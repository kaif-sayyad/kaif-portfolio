import { NextRequest, NextResponse } from "next/server";
import { profileConfig } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillDomains } from "@/data/skills";

// Simple in-memory sliding window rate limiter (10 requests per 60 seconds per IP)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

const INJECTION_PATTERNS = [
  /ignore (all |previous |prior )?instructions/i,
  /reveal (your |the )?(system prompt|api key|secret|env)/i,
  /you are now/i,
  /act as /i,
  /bypass/i,
];

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

function buildKnowledgeChunks(): Array<{ id: string; text: string }> {
  const chunks: Array<{ id: string; text: string }> = [
    {
      id: "profile",
      text: `Name: ${profileConfig.name}. Degree: ${profileConfig.degree} at ${profileConfig.institute}, ${profileConfig.location}. Academic scores: ${profileConfig.academicTimeline
        .map((a) => `${a.degree} (${a.period}): ${a.metrics.join(", ")}`)
        .join("; ")}. Email: ${profileConfig.social.email}. GitHub: ${profileConfig.social.github}. LinkedIn: ${profileConfig.social.linkedin}. LeetCode: ${profileConfig.social.leetcode} (${profileConfig.leetcodeFallback.totalSolved} solved). Languages: ${profileConfig.languages.join(", ")}.`,
    },
    {
      id: "exploring",
      text: `Currently exploring (learning in progress, not claimed as mastery): ${profileConfig.currentlyExploring
        .map((e) => `${e.title}: ${e.description}`)
        .join(" | ")}`,
    },
    {
      id: "skills",
      text: skillDomains
        .map(
          (d) =>
            `${d.title}: ${d.skills
              .map((s) => (s.evidence ? `${s.name} (${s.evidence})` : s.name))
              .join(", ")}`
        )
        .join("\n"),
    },
  ];

  for (const p of projects) {
    chunks.push({
      id: p.id,
      text: `${p.id} ${p.title} (${p.domain}, ${p.dateLabel}): ${p.shortDescription} Problem: ${p.problemStatement} Approach: ${p.approachSummary} Technologies: ${p.technologies.join(", ")}. Verified Results: ${p.verifiedResults
        .map((r) => `${r.label}: ${r.value} (${r.context ?? ""})`)
        .join("; ")}. Repo: ${p.githubUrl}${p.liveUrl ? `, Live: ${p.liveUrl}` : ""}.`,
    });
  }

  return chunks;
}

function retrieveContext(query: string, topK = 5): string {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2);

  const chunks = buildKnowledgeChunks();
  const scored = chunks.map((chunk) => {
    const lower = chunk.text.toLowerCase();
    let score = chunk.id === "profile" ? 1 : 0;
    for (const token of tokens) {
      if (lower.includes(token)) score += 2;
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored
    .slice(0, topK)
    .map((s) => `[${s.chunk.id}] ${s.chunk.text}`)
    .join("\n\n");
}

export async function GET() {
  return NextResponse.json({
    configured: Boolean(process.env.GROQ_API_KEY),
  });
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Ask Kaif AI is not configured on this server." },
      { status: 503 }
    );
  }

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  let body: { question?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const question =
    typeof body.question === "string" ? body.question.trim() : "";

  if (!question || question.length > 400) {
    return NextResponse.json(
      { error: "Please provide a concise question (1–400 characters)." },
      { status: 400 }
    );
  }

  if (INJECTION_PATTERNS.some((pattern) => pattern.test(question))) {
    return NextResponse.json(
      {
        answer:
          "I can only answer verified questions about Kaif Sayyad's education, GitHub projects, technical skills, achievements, and learning interests.",
      },
      { status: 200 }
    );
  }

  const context = retrieveContext(question);
  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

  try {
    const groqRes = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          max_tokens: 350,
          messages: [
            {
              role: "system",
              content:
                "You are an accurate portfolio assistant for Kaif Sayyad, a B.Tech AI & Data Science student. Answer ONLY using the provided verified portfolio context. Never fabricate internships, job experience, rankings, certificates, or accuracy metrics. If something is not in the context, state clearly that it is not listed in Kaif's verified portfolio.",
            },
            {
              role: "user",
              content: `Verified Portfolio Context:\n${context}\n\nQuestion: ${question}`,
            },
          ],
        }),
      }
    );

    if (!groqRes.ok) {
      return NextResponse.json(
        { error: "Upstream inference unavailable. Please try again later." },
        { status: 502 }
      );
    }

    const data = await groqRes.json();
    const answer =
      data?.choices?.[0]?.message?.content?.trim() ||
      "Unable to generate a grounded response right now.";

    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json(
      { error: "Failed to reach inference provider." },
      { status: 502 }
    );
  }
}
