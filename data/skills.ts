export interface SkillDomain {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    evidence?: string;
  }[];
}

export const skillDomains: SkillDomain[] = [
  {
    id: "programming",
    code: "DOM_01",
    title: "Programming",
    subtitle: "Core languages for ML experimentation, DSA, and backend integration",
    skills: [
      { name: "Python", evidence: "AI/ML & Agentic repos" },
      { name: "C++", evidence: "DSA & Competitive Coding" },
      { name: "Java", evidence: "Academic OOP & DSA" },
      { name: "SQL", evidence: "Relational data querying" },
      { name: "TypeScript / Dart", evidence: "SIH-prototype" },
    ],
  },
  {
    id: "machine-learning",
    code: "DOM_02",
    title: "Machine Learning",
    subtitle: "Classical modeling, feature engineering, ensembles, and rigorous evaluation",
    skills: [
      { name: "Supervised Learning", evidence: "CreditWise & Health Risk" },
      { name: "Unsupervised Learning", evidence: "Clustering & Segmentation" },
      { name: "Regression & Classification", evidence: "Logistic, NB, KNN, Trees" },
      { name: "Ensemble Learning", evidence: "Voting & Gradient Boosting" },
      { name: "Scikit-learn", evidence: "Pipelines & metrics" },
      { name: "Pandas & NumPy", evidence: "EDA & feature engineering" },
      { name: "Matplotlib & Seaborn", evidence: "Visualizations & heatmaps" },
    ],
  },
  {
    id: "deep-learning",
    code: "DOM_03",
    title: "Deep Learning & RL",
    subtitle: "Neural architectures implemented and trained with PyTorch",
    skills: [
      { name: "Artificial Neural Networks", evidence: "Linear / MLP layers" },
      { name: "Convolutional Neural Networks (CNN)", evidence: "MNIST 99.06% accuracy" },
      { name: "Recurrent Neural Networks (RNN)", evidence: "MNIST sequential baseline" },
      { name: "Deep Q-Networks (DQN)", evidence: "Flappy Bird RL agent" },
      { name: "GANs", evidence: "Generative modeling concepts" },
      { name: "PyTorch", evidence: "Training loops & checkpoints" },
    ],
  },
  {
    id: "generative-agentic-ai",
    code: "DOM_04",
    title: "Generative AI & Agentic AI",
    subtitle: "LLM orchestration, grounded RAG, and anti-hallucination guardrails",
    skills: [
      { name: "Large Language Models", evidence: "Qwen3-32B, Gemini 2.5 Flash" },
      { name: "Transformers", evidence: "Architecture fundamentals" },
      { name: "Agno Framework", evidence: "AI YouTube Video Analyzer" },
      { name: "LangChain", evidence: "Chain & tool concepts" },
      { name: "Groq API", evidence: "Low-latency inference" },
      { name: "Prompt Engineering", evidence: "Structured agent prompts" },
      { name: "RAG & Number Verification Guards", evidence: "SkillPath & SIH-prototype" },
    ],
  },
  {
    id: "computer-vision",
    code: "DOM_05",
    title: "Computer Vision",
    subtitle: "Image understanding, spatial feature extraction, and object detection tools",
    skills: [
      { name: "OpenCV", evidence: "Image preprocessing" },
      { name: "YOLO", evidence: "Object detection workflows" },
      { name: "SAHI", evidence: "Sliced inference concepts" },
      { name: "MediaPipe", evidence: "Vision pipeline tooling" },
    ],
  },
  {
    id: "databases-tools",
    code: "DOM_06",
    title: "Databases & Development Tools",
    subtitle: "Data persistence, notebooks, interactive demos, and version control",
    skills: [
      { name: "MySQL", evidence: "Relational schemas" },
      { name: "MongoDB", evidence: "Document storage" },
      { name: "Git & GitHub", evidence: "12 public repositories" },
      { name: "Jupyter Notebook", evidence: "Reproducible ML notebooks" },
      { name: "Streamlit", evidence: "AI YouTube Analyzer UI" },
      { name: "Flask / Next.js / Vercel", evidence: "Model & chatbot serving" },
      { name: "VS Code", evidence: "Primary IDE" },
    ],
  },
];
