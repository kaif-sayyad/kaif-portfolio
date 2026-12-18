<<<<<<< HEAD
# Kaif Sayyad — AI & Data Science Portfolio

Personal research-inspired portfolio website for **Kaif Sayyad**, a B.Tech student in Artificial Intelligence and Data Science at K.K. Wagh Institute of Engineering Education and Research, Nashik.

## Key Features

- **Custom Interactive Neural Network (`components/NeuralNetwork.tsx`)**: HTML5 Canvas multi-layer computational graph (`4·6·6·4·2` on desktop, compact `3·4·3·2` on mobile) with forward-propagation signal waves, cursor proximity activation, node click waves, and `prefers-reduced-motion` static fallback.
- **Verified GitHub Experiments (`data/projects.ts`, `app/projects/[slug]/page.tsx`)**: All 8 featured experiments (`EXP_001`–`EXP_008`) are sourced directly from public repositories under `https://github.com/kaif-sayyad`, including real notebook outputs, confusion matrices, and MNIST evaluation plots.
- **Live GitHub & LeetCode Telemetry (`lib/github.ts`, `lib/leetcode.ts`)**: Server-side 1-hour cached REST/GraphQL integration with graceful verified fallbacks so core portfolio content always loads reliably.
- **Centralized Editable Configuration (`data/profile.ts`, `data/skills.ts`, `data/projects.ts`)**: Update personal info, academic records, achievements, or project metadata from one place.
- **Printable Resume Route (`app/resume/page.tsx`)**: Clean print/PDF-ready resume matching verified academic and project details.
- **Optional Grounded Assistant (`app/api/ask/route.ts`, `components/AskKaifAI.tsx`)**: Automatically activates only when `GROQ_API_KEY` is configured on the server; remains hidden when unconfigured.

## Tech Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (reduced-motion aware)
- HTML5 Canvas API
- Lucide Icons
- GitHub REST API & LeetCode GraphQL API

## Local Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build Check

```bash
npm run build
npm run start
```

## Environment Variables

Copy `.env.example` to `.env.local` if you want to configure optional variables:

```env
GITHUB_TOKEN=
GROQ_API_KEY=
GROQ_MODEL=llama-3.3-70b-versatile
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Deploying to Vercel

1. Push this repository (`kaif-portfolio`) to GitHub.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Set `NEXT_PUBLIC_SITE_URL` to your deployed domain (and optionally `GITHUB_TOKEN` / `GROQ_API_KEY`).
4. Deploy — Vercel automatically builds and serves the Next.js App Router bundle.

## Editable / Missing Information Checklist

- **LinkedIn Details**: Because LinkedIn restricts unauthenticated scraping, specific certification issuers/IDs or additional hackathon dates can be added in `data/profile.ts` (`achievements`).
- **Expected Graduation Year**: Currently listed as `2024 – Present` in `data/profile.ts` (`academicTimeline[0].period`); update when desired.
- **Static PDF Resume**: Clicking *Download Resume* opens the built-in printable `/resume` route. If you prefer serving a static PDF file directly, place it in `public/Kaif_Sayyad_Resume.pdf` and update `social.resumePath` in `data/profile.ts`.
=======
# kaif-portfolio
>>>>>>> bf7b15e09bd1cd3cc78c2bad1599bd9a14268884
