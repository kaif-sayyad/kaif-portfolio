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

