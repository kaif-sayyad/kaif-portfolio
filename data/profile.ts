export interface AcademicItem {
  id: string;
  stage: string;
  degree: string;
  institution: string;
  period: string;
  metrics: string[];
  details: string;
  status: "In Progress" | "Completed";
}

export interface AchievementItem {
  id: string;
  code: string;
  title: string;
  category: "DSA & Problem Solving" | "Hackathon" | "Coursework";
  summary: string;
  evidenceLabel: string;
  evidenceUrl?: string;
}

export interface ExploringItem {
  id: string;
  title: string;
  focus: string;
  status: "Currently Exploring" | "Learning in Progress";
  description: string;
}

export const profileConfig = {
  name: "Kaif Sayyad",
  logoText: "kaif.",
  primaryTitle: "AI & Data Science Student",
  secondaryTitle: "Aspiring AI/ML Engineer",
  heroLabel: "ARTIFICIAL INTELLIGENCE & DATA SCIENCE STUDENT",
  degree: "B.Tech in Artificial Intelligence and Data Science",
  institute: "K.K. Wagh Institute of Engineering Education and Research",
  location: "Nashik, Maharashtra, India",
  primaryTagline: "Exploring Intelligence. Building Solutions.",
  alternativeTagline: "Learning, experimenting and building intelligent systems.",
  heroIntro:
    "An AI & Data Science undergraduate exploring machine learning, intelligent agents and neural networks through practical projects and continuous learning.",
  aboutParagraphs: [
    "I am an Artificial Intelligence and Data Science undergraduate at K.K. Wagh Institute of Engineering Education and Research, Nashik, passionate about understanding how intelligent systems learn, reason and solve real-world problems.",
    "My technical work focuses on applying core Machine Learning, Deep Learning, Reinforcement Learning, Generative AI and Agentic AI concepts through hands-on experimentation—ranging from classical supervised classifiers and ensemble models to PyTorch neural networks and LLM-powered agents with strict grounding guardrails.",
    "Alongside building projects, I sharpen my algorithmic thinking through consistent Data Structures and Algorithms practice on LeetCode (358+ problems solved) with the long-term goal of growing into a capable AI/ML engineer building reliable, responsible systems.",
  ],
  academicTimeline: [
    {
      id: "btech-aids",
      stage: "UNDERGRADUATE",
      degree: "B.Tech / B.E. — Artificial Intelligence and Data Science",
      institution:
        "K.K. Wagh Institute of Engineering Education and Research, Nashik",
      period: "2024 – Present",
      metrics: ["First-Year CGPA: 8.14", "Second-Year CGPA: 8.06"],
      details:
        "Core coursework and practical experimentation in Machine Learning, Deep Learning, Data Science, Natural Language Processing, and Data Structures & Algorithms.",
      status: "In Progress",
    },
    {
      id: "class-xii",
      stage: "HIGHER SECONDARY",
      degree: "Class XII — Maharashtra State Board",
      institution: "Maharashtra State Board of Secondary & Higher Secondary Education",
      period: "2024",
      metrics: ["Score: 76%"],
      details: "Completed higher secondary education prior to B.Tech admission.",
      status: "Completed",
    },
    {
      id: "class-x",
      stage: "SECONDARY",
      degree: "Class X — Maharashtra State Board",
      institution: "Maharashtra State Board of Secondary & Higher Secondary Education",
      period: "2022",
      metrics: ["Score: 88%"],
      details: "Completed secondary school education.",
      status: "Completed",
    },
  ] satisfies AcademicItem[],
  social: {
    githubUsername: "kaif-sayyad",
    github: "https://github.com/kaif-sayyad",
    githubRepos: "https://github.com/kaif-sayyad?tab=repositories",
    linkedin: "https://www.linkedin.com/in/kaif-sayyad-a52391323/",
    leetcodeUsername: "kaif_sayyad",
    leetcode: "https://leetcode.com/u/kaif_sayyad/",
    email: "kaifsayyad11196@gmail.com",
    phone: "+91 86685 92402",
    // Place an exported PDF at public/resume/Kaif_Sayyad_Resume.pdf or use the built-in printable /resume page
    resumePath: "/resume",
  },
  contactMessage:
    "Interested in AI/ML internships, technical collaborations and opportunities to learn and build meaningful projects.",
  languages: ["English", "Hindi", "Marathi"],
  currentlyExploring: [
    {
      id: "mcp",
      title: "Model Context Protocol (MCP)",
      focus: "Standardized Tool & Context Interfaces",
      status: "Currently Exploring",
      description:
        "Understanding how AI agents connect to external tools, structured data sources, and local/remote capabilities through open protocol standards.",
    },
    {
      id: "mlops",
      title: "MLOps",
      focus: "Reproducible Training & Experiment Tracking",
      status: "Learning in Progress",
      description:
        "Studying dataset versioning, reproducible pipelines, model packaging, and evaluation workflows beyond standalone notebooks.",
    },
    {
      id: "llmops",
      title: "LLMOps",
      focus: "Evaluation, Guardrails & Latency",
      status: "Currently Exploring",
      description:
        "Building on hands-on guardrail experiments (like number-grounding checks and fallback chains) toward systematic prompt evaluation and observability.",
    },
    {
      id: "prod-ai",
      title: "AI Deployment & Production Systems",
      focus: "Reliable Inference & Serving",
      status: "Learning in Progress",
      description:
        "Transitioning prototypes from Jupyter Notebooks and Streamlit apps to resilient API-backed web services with graceful degradation.",
    },
  ] satisfies ExploringItem[],
  achievements: [
    {
      id: "leetcode-dsa",
      code: "ACH_01",
      title: "358+ Algorithmic Problems Solved on LeetCode",
      category: "DSA & Problem Solving",
      summary:
        "Consistent problem-solving across arrays, trees, graphs, dynamic programming, and greedy algorithms (verified on LeetCode profile kaif_sayyad).",
      evidenceLabel: "View LeetCode Profile",
      evidenceUrl: "https://leetcode.com/u/kaif_sayyad/",
    },
    {
      id: "sih-prototype",
      code: "ACH_02",
      title: "Smart India Hackathon (SIH) Prototype — SkillPath Portal",
      category: "Hackathon",
      summary:
        "Built an end-to-end AI-assisted vocational counselling prototype for an MSDE problem statement featuring Gemini RAG, number-level hallucination guardrails, and an offline Dart/Flutter backend port.",
      evidenceLabel: "View SIH-prototype Repo",
      evidenceUrl: "https://github.com/kaif-sayyad/SIH-prototype",
    },
    {
      id: "aiml-course",
      code: "ACH_03",
      title: "Completed Course: Artificial Intelligence & Machine Learning",
      category: "Coursework",
      summary:
        "Completed structured AI & ML coursework covering supervised learning, feature engineering, model evaluation, and neural network foundations (listed on resume; provider/certificate ID editable in profile.ts).",
      evidenceLabel: "Verified on Resume",
    },
  ] satisfies AchievementItem[],
  // Fallback snapshot used only if live LeetCode GraphQL fetch fails
  leetcodeFallback: {
    username: "kaif_sayyad",
    ranking: 404434,
    totalSolved: 358,
    easySolved: 187,
    mediumSolved: 153,
    hardSolved: 18,
  },
  // Editable notes for information not publicly accessible via LinkedIn/GitHub without login
  editablePlaceholdersNote: [
    "LinkedIn profile details (specific certificate issuers, dates, or additional hackathon awards) could not be scraped without authentication; edit data/profile.ts -> achievements to add exact issuer names or credential URLs.",
    "Expected B.Tech graduation year is omitted to avoid fabrication; update data/profile.ts -> academicTimeline[0].period when desired.",
    "To serve a static binary PDF file for Download Resume instead of the printable /resume route, drop your PDF at public/Kaif_Sayyad_Resume.pdf and update social.resumePath.",
  ],
};
