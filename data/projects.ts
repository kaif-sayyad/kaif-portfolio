export type ProjectCategory =
  | "Agentic & GenAI"
  | "Deep Learning & RL"
  | "Machine Learning";

export interface MetricItem {
  label: string;
  value: string;
  context?: string;
}

export interface ConfusionMatrixData {
  title: string;
  labels: [string, string];
  matrix: [[number, number], [number, number]];
  note?: string;
}

export interface PipelineStage {
  step: string;
  title: string;
  detail: string;
}

export interface ScreenshotItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectExperiment {
  id: string;
  slug: string;
  title: string;
  repoName: string;
  category: ProjectCategory;
  domain: string;
  featured: boolean;
  isFlagship?: boolean;
  dateLabel: string;
  problemStatement: string;
  shortDescription: string;
  datasetOrInput: string;
  approachSummary: string;
  methodology: string[];
  pipeline: PipelineStage[];
  technologies: string[];
  verifiedResults: MetricItem[];
  confusionMatrices?: ConfusionMatrixData[];
  screenshots?: ScreenshotItem[];
  githubUrl: string;
  liveUrl?: string;
  codeHighlights?: string[];
}

export const projects: ProjectExperiment[] = [
  {
    id: "EXP_001",
    slug: "ai-youtube-video-analyzer",
    title: "AI-Powered YouTube Video Analyzer",
    repoName: "AI-Youtube-Vedio-Analyzer",
    category: "Agentic & GenAI",
    domain: "Agentic AI & LLM Video Intelligence",
    featured: true,
    isFlagship: true,
    dateLabel: "June 2026",
    problemStatement:
      "Long-form technical lectures, tutorials, and talks on YouTube require significant time to skim for structure, key demonstrations, and actionable takeaways.",
    shortDescription:
      "An Agentic AI application built with the Agno framework and Groq inference (Qwen/Qwen3-32B) that inspects public YouTube videos via YouTubeTools and outputs structured overviews, timestamped topic transitions, and organized learning insights.",
    datasetOrInput: "Public YouTube video URLs processed through Agno YouTubeTools",
    approachSummary:
      "Implemented a dedicated Agno Agent configured with Groq's Qwen3-32B model and YouTubeTools, instructed to follow a deterministic 3-phase breakdown—Video Overview, Timestamp Creation, and Content Organization—served through a cached Streamlit UI.",
    methodology: [
      "Configured `build_youtube_agent()` in `analyzer.py` using Agno `Agent` with `Groq(id='qwen/qwen3-32b')` and `YouTubeTools()`.",
      "Engineered structured multi-stage instructions covering metadata detection, content type classification, `[start_time, end_time, detailed_summary]` timestamp markers, and topic progression.",
      "Added explicit anti-hallucination guidelines instructing the agent to verify timestamp accuracy and maintain consistent segment granularity.",
      "Built an interactive frontend in `ui.py` using `@st.cache_resource` to keep the agent instance persistent across user queries.",
    ],
    pipeline: [
      {
        step: "01",
        title: "URL Input",
        detail: "User submits public YouTube URL in Streamlit UI (`ui.py`)",
      },
      {
        step: "02",
        title: "Agent Orchestration",
        detail: "Cached Agno Agent invokes `YouTubeTools()` for video metadata & context",
      },
      {
        step: "03",
        title: "LLM Reasoning",
        detail: "Groq API runs `qwen/qwen3-32b` with 3-phase timestamp & insight prompt",
      },
      {
        step: "04",
        title: "Structured Output",
        detail: "Markdown breakdown of overview, timestamps, and key demonstrations",
      },
    ],
    technologies: [
      "Python",
      "Agno Framework",
      "Groq API",
      "Qwen/Qwen3-32B",
      "YouTubeTools",
      "Streamlit",
      "python-dotenv",
    ],
    verifiedResults: [
      {
        label: "Orchestration",
        value: "Agno Agent",
        context: "Tool-calling agent with YouTubeTools()",
      },
      {
        label: "Inference Model",
        value: "qwen/qwen3-32b",
        context: "Served via Groq OpenAI-compatible API",
      },
      {
        label: "Output Structure",
        value: "3-Stage Analysis",
        context: "Overview, timestamps, and thematic grouping",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/AI-Youtube-Vedio-Analyzer",
    codeHighlights: [
      "analyzer.py — build_youtube_agent() with YouTubeTools & datetime context",
      "ui.py — Streamlit web interface with @st.cache_resource agent caching",
    ],
  },
  {
    id: "EXP_002",
    slug: "handwritten-digit-classification",
    title: "Handwritten Digit Classification (CNN vs. RNN)",
    repoName: "Handwritten-Digit-Classification",
    category: "Deep Learning & RL",
    domain: "Deep Learning & Computer Vision",
    featured: true,
    dateLabel: "June 2026",
    problemStatement:
      "Compare how spatial inductive biases in Convolutional Neural Networks perform against sequential row-by-row processing in Recurrent Neural Networks on 28×28 handwritten digit recognition.",
    shortDescription:
      "Controlled PyTorch benchmark on the MNIST dataset (60,000 train / 10,000 test images) comparing a 2-block CNN against a single-layer RNN, evaluated via test accuracy and 10-class confusion matrices.",
    datasetOrInput: "MNIST Dataset — 70,000 grayscale images (28 × 28 px, 10 classes 0–9)",
    approachSummary:
      "Trained both PyTorch architectures for 5 epochs under identical train/test splits: a 2-stage Conv2d+MaxPool2d network capturing local 2D spatial patterns versus an RNN treating each image as 28 sequential row vectors of dimension 28.",
    methodology: [
      "CNN Architecture (`CNN_MNIST.ipynb`): `Conv2d(1→32, k=3, p=1) → ReLU → MaxPool2d(2) → Conv2d(32→64, k=3, p=1) → ReLU → MaxPool2d(2) → Linear(3136→128) → ReLU → Linear(128→10)`.",
      "RNN Architecture (`RNN_MNIST.ipynb`): Reshaped `28×28` images into sequences (`batch, 28, 28`), fed into `nn.RNN(input_size=28, hidden_size=128, batch_first=True)` followed by `Linear(128→10)` on the final hidden state.",
      "Tracked training loss convergence over 5 epochs: CNN dropped from `0.1582` to `0.0188`; RNN dropped from `0.7555` to `0.1654`.",
      "Evaluated both models on the 10,000-image test set and generated full 10×10 confusion matrices using Scikit-learn and Seaborn.",
    ],
    pipeline: [
      {
        step: "01",
        title: "MNIST Tensor Input",
        detail: "60k train / 10k test normalized 28×28 grayscale images",
      },
      {
        step: "02",
        title: "Spatial Path (CNN)",
        detail: "Two 3×3 Conv+ReLU+MaxPool blocks → 3,136-dim flattened features → MLP",
      },
      {
        step: "03",
        title: "Sequential Path (RNN)",
        detail: "28 row timesteps × 28 features → 128-unit hidden state → Linear(128, 10)",
      },
      {
        step: "04",
        title: "Benchmarking",
        detail: "Test accuracy (99.06% vs 94.39%) & 10-class confusion matrix comparison",
      },
    ],
    technologies: [
      "Python",
      "PyTorch",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
    ],
    verifiedResults: [
      {
        label: "CNN Test Accuracy",
        value: "99.06%",
        context: "Epoch 5 training loss: 0.0188",
      },
      {
        label: "RNN Test Accuracy",
        value: "94.39%",
        context: "Epoch 5 training loss: 0.1654",
      },
      {
        label: "Accuracy Delta",
        value: "+4.67%",
        context: "CNN outperforms RNN due to 2D spatial invariance",
      },
    ],
    screenshots: [
      {
        src: "/projects/handwritten-digit/cnn-accuracy.png",
        alt: "CNN MNIST test accuracy output screenshot",
        caption: "CNN_MNIST.ipynb — Verified 99.06% test accuracy & sample predictions",
      },
      {
        src: "/projects/handwritten-digit/cnn-confusion-matrix.png",
        alt: "CNN 10-class MNIST confusion matrix heatmap",
        caption: "CNN Confusion Matrix across digits 0–9 (10,000 test samples)",
      },
      {
        src: "/projects/handwritten-digit/rnn-accuracy.png",
        alt: "RNN MNIST test accuracy output screenshot",
        caption: "RNN_MNIST.ipynb — Verified 94.39% test accuracy & sample predictions",
      },
      {
        src: "/projects/handwritten-digit/rnn-confusion-matrix.png",
        alt: "RNN 10-class MNIST confusion matrix heatmap",
        caption: "RNN Confusion Matrix across digits 0–9 (e.g., 4/9 and 5/4 confusions)",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/Handwritten-Digit-Classification",
  },
  {
    id: "EXP_003",
    slug: "flappy-bird-dqn",
    title: "Flappy Bird AI using Deep Q-Network (DQN)",
    repoName: "flappy-bird-dqn",
    category: "Deep Learning & RL",
    domain: "Deep Reinforcement Learning",
    featured: true,
    dateLabel: "June 2026",
    problemStatement:
      "Train an autonomous agent from scratch to navigate continuous obstacle pipes in Flappy Bird using only state observations and sparse survival/pass rewards.",
    shortDescription:
      "PyTorch Deep Q-Network reinforcement learning implementation with a 12→256→2 Q-value approximator, 100k-capacity Experience Replay buffer, periodic Target Network synchronization, and YAML-configured epsilon-greedy exploration.",
    datasetOrInput:
      "FlappyBird-v0 Gymnasium environment (12-dim state vector, 2 discrete actions: idle / flap)",
    approachSummary:
      "Decoupled policy learning from environment interaction using off-policy Q-learning with experience replay and a synchronized target network to stabilize temporal-difference updates.",
    methodology: [
      "Designed `DQN(state_dim=12, action_dim=2, hidden_dim=256)` in `dqn.py` using `nn.Linear(12, 256) → ReLU → nn.Linear(256, 2)`.",
      "Implemented an Experience Replay memory buffer (`experience_replay.py`, capacity `100,000`) sampling mini-batches of size `32` to break temporal correlation.",
      "Added Target Network synchronization every `10` steps (`network_sync_rate: 10`) with discount factor `γ = 0.99` and learning rate `α = 0.001`.",
      "Managed exploration via epsilon-greedy decay (`1.0 → 0.05` at rate `0.9995`) configured cleanly in `parameters.yaml`, supporting both `--train` and evaluation modes.",
    ],
    pipeline: [
      {
        step: "01",
        title: "State Observation",
        detail: "12-dimensional environment state from `FlappyBird-v0` Gymnasium",
      },
      {
        step: "02",
        title: "Epsilon-Greedy Policy",
        detail: "Policy DQN estimates Q(s, a) with ε decaying 1.0 → 0.05",
      },
      {
        step: "03",
        title: "Replay Buffer",
        detail: "Store transitions (s, a, r, s', done) up to 100,000 experiences",
      },
      {
        step: "04",
        title: "Target Sync & Update",
        detail: "32-sample mini-batch TD updates with Target Network sync every 10 steps",
      },
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Gymnasium",
      "Flappy Bird Gymnasium",
      "YAML",
    ],
    verifiedResults: [
      {
        label: "Q-Network",
        value: "12 → 256 → 2",
        context: "2-layer ReLU MLP in PyTorch",
      },
      {
        label: "Replay Capacity",
        value: "100,000",
        context: "Mini-batch size: 32 | γ = 0.99 | α = 0.001",
      },
      {
        label: "Exploration Decay",
        value: "1.0 → 0.05",
        context: "Decay factor 0.9995 | Target sync rate: 10",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/flappy-bird-dqn",
  },
  {
    id: "EXP_004",
    slug: "skillpath-ai-counsellor",
    title: "SkillPath AI Career Counsellor",
    repoName: "counselor-chatbot",
    category: "Agentic & GenAI",
    domain: "Generative AI, Guardrails & Bilingual NLP",
    featured: true,
    dateLabel: "October 2026",
    problemStatement:
      "Students and parents exploring ITI trades, apprenticeships, and polytechnic pathways often encounter complex jargon or unverified salary/placement hallucinations from unconstrained LLMs.",
    shortDescription:
      "Deployed bilingual (English & Marathi) career counselling assistant powered by Groq (`qwen/qwen3-32b`) with a deterministic Number Guard against hallucinated statistics and a 4-tier offline fallback chain.",
    datasetOrInput:
      "Verified `knowledge.md` facts + 48+ bilingual entries in `knowledge/faq.json` + 8 parent concern templates",
    approachSummary:
      "Built a Flask serverless backend deployed on Vercel that pairs Groq completions with strict numerical grounding checks—automatically falling back to local FAQ similarity matching and concern templates if unverified numbers appear or the API is unavailable.",
    methodology: [
      "Integrated Groq OpenAI-compatible completions (`qwen/qwen3-32b`) with reasoning tokens stripped and a 10-second timeout + single retry.",
      "Implemented a deterministic **Number Guard** that rejects any LLM output containing numbers absent from verified knowledge files (`knowledge.md`, `knowledge/faq.json`).",
      "Architected a 4-tier fallback chain: Tier 1 Groq API → Tier 2 Local weighted FAQ search (48+ bilingual entries) → Tier 3 Concern category templates (8 family concerns) → Tier 4 Guided concern chips.",
      "Added prompt-injection defenses, CSP `frame-ancestors` origin controls (`ALLOWED_ORIGINS`), Web Speech API voice input/read-aloud (`en-IN`, `mr-IN`), and `unittest` test coverage.",
    ],
    pipeline: [
      {
        step: "01",
        title: "Query & Language",
        detail: "English / Marathi text or Web Speech voice input + URL context params",
      },
      {
        step: "02",
        title: "Groq Qwen3-32B",
        detail: "Serverless Flask API calls Groq with verified system prompt & 10-msg window",
      },
      {
        step: "03",
        title: "Number Guard",
        detail: "Verifies generated digits against `knowledge.md` & `faq.json` allowlist",
      },
      {
        step: "04",
        title: "4-Tier Fallback",
        detail: "Zero-error degradation to local FAQ similarity & concern templates",
      },
    ],
    technologies: [
      "Python",
      "Flask",
      "Groq API",
      "Qwen/Qwen3-32B",
      "Web Speech API",
      "HTML/CSS/JS",
      "Vercel",
    ],
    verifiedResults: [
      {
        label: "Knowledge Base",
        value: "48+ FAQs",
        context: "Bilingual English & Marathi entries + 8 concern templates",
      },
      {
        label: "Reliability",
        value: "4-Tier Fallback",
        context: "Groq API → FAQ Match → Concern Template → Guided Chips",
      },
      {
        label: "Safety Guardrail",
        value: "Number Guard",
        context: "Blocks unverified salary/placement numbers at runtime",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/counselor-chatbot",
    liveUrl: "https://counselor-chatbot-two.vercel.app",
  },
  {
    id: "EXP_005",
    slug: "health-risk-classification",
    title: "Health Risk Classification (Ensemble ML)",
    repoName: "Health-risk-classification-ml",
    category: "Machine Learning",
    domain: "Supervised & Ensemble Machine Learning",
    featured: true,
    dateLabel: "February 2026",
    problemStatement:
      "Classify individuals as Healthy or Unhealthy from multi-dimensional biometric and lifestyle indicators while minimizing false negatives in high-risk cases.",
    shortDescription:
      "Comparative ensemble machine learning study on 9,549 health records (23 features) evaluating a Voting Classifier (Logistic Regression + Random Forest + SVM) against a 200-tree Gradient Boosting Classifier.",
    datasetOrInput:
      "`novagen_dataset.csv` — 9,549 records × 23 clinical & lifestyle features (80/20 stratified split, 1,910 test samples)",
    approachSummary:
      "Standardized numeric features and benchmarked heterogeneous ensemble voting (`VotingClassifier` combining LR, RF-200, and probability-calibrated SVC) alongside sequential residual boosting (`GradientBoostingClassifier`).",
    methodology: [
      "Performed stratified 80/20 train-test split (`7,639` train / `1,910` test) across 22 features including BMI, blood pressure, cholesterol, glucose, sleep, exercise, smoking, and diet encodings.",
      "Built a `VotingClassifier` combining `LogisticRegression(max_iter=1000)`, `RandomForestClassifier(n_estimators=200)`, and `SVC(probability=True)`.",
      "Trained `GradientBoostingClassifier(n_estimators=200, learning_rate=0.1, max_depth=3, random_state=42)` on scaled features.",
      "Achieved **93.51% test accuracy** (94.27% train accuracy) with Gradient Boosting and **93.19% test accuracy** with the Voting Classifier, maintaining 95% recall on class 1.",
    ],
    pipeline: [
      {
        step: "01",
        title: "Stratified Split",
        detail: "9,549 records split 80/20 (`stratify=y`) → 1,910 held-out test samples",
      },
      {
        step: "02",
        title: "Preprocessing",
        detail: "Boolean-to-int encoding & `StandardScaler` normalization",
      },
      {
        step: "03",
        title: "Ensemble Training",
        detail: "Voting (LR + RF + SVC) vs. Gradient Boosting (200 trees, lr=0.1)",
      },
      {
        step: "04",
        title: "Evaluation",
        detail: "Classification reports & confusion matrices on 1,910 test cases",
      },
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Jupyter Notebook",
    ],
    verifiedResults: [
      {
        label: "Gradient Boosting Acc",
        value: "93.51%",
        context: "Test set (1,910 samples) · Train: 94.27%",
      },
      {
        label: "Voting Classifier Acc",
        value: "93.19%",
        context: "LR + RF (200) + SVC ensemble",
      },
      {
        label: "High-Risk Recall",
        value: "0.95",
        context: "949/996 positive cases correctly identified (GB)",
      },
    ],
    confusionMatrices: [
      {
        title: "Gradient Boosting Classifier (Test Set, n = 1,910)",
        labels: ["Healthy (0)", "At-Risk (1)"],
        matrix: [
          [837, 77],
          [47, 949],
        ],
        note: "Test Accuracy: 93.51% · Macro F1: 0.93",
      },
      {
        title: "Voting Classifier (LR + RF + SVC, n = 1,910)",
        labels: ["Healthy (0)", "At-Risk (1)"],
        matrix: [
          [834, 80],
          [50, 946],
        ],
        note: "Test Accuracy: 93.19% · Macro F1: 0.93",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/Health-risk-classification-ml",
  },
  {
    id: "EXP_006",
    slug: "creditwise-loan-approval",
    title: "CreditWise Loan Approval System",
    repoName: "Credit-Wise-Loan-system",
    category: "Machine Learning",
    domain: "Supervised ML & Financial Risk Classification",
    featured: true,
    dateLabel: "January 2026",
    problemStatement:
      "Manual loan screening risks rejecting creditworthy applicants or approving high-risk defaults; an objective ML classifier can pre-screen applications consistently from historical financial records.",
    shortDescription:
      "Binary classification pipeline on 1,000 applicant records benchmarking Logistic Regression, K-Nearest Neighbors, and Gaussian Naive Bayes with nonlinear feature engineering and StandardScaler normalization.",
    datasetOrInput:
      "`loan_approval_data.csv` — 1,000 applicant records × 20 raw columns (income, credit score, DTI ratio, savings, collateral, loan term)",
    approachSummary:
      "Cleaned missing values across 20 applicant attributes, engineered nonlinear transforms (`DTI_Ratio_sq`, `Credit_Score_sq`, `Applicant_Income_log`), scaled features, and compared linear, distance-based, and probabilistic classifiers.",
    methodology: [
      "Explored feature relationships via boxplots and Credit Score histograms across `Approved (1)` and `Rejected (0)` outcomes (722 vs. 278 distribution).",
      "Imputed missing entries across all 1,000 rows, encoded categorical attributes, and split data 80/20 (`200` test samples, `random_state=42`).",
      "Evaluated three baseline models on `StandardScaler`-normalized features: `LogisticRegression`, `KNeighborsClassifier(n_neighbors=5)`, and `GaussianNB`.",
      "Engineered domain transforms (`DTI_Ratio^2`, `Credit_Score^2`, `log1p(Applicant_Income)`) and verified precision/recall trade-offs via confusion matrices.",
    ],
    pipeline: [
      {
        step: "01",
        title: "EDA & Imputation",
        detail: "1,000 rows × 20 columns cleaned; income/credit/DTI distributions analyzed",
      },
      {
        step: "02",
        title: "Feature Engineering",
        detail: "Added `DTI_Ratio_sq`, `Credit_Score_sq`, and `Applicant_Income_log`",
      },
      {
        step: "03",
        title: "Model Benchmark",
        detail: "Trained Logistic Regression, KNN (k=5), and Gaussian Naive Bayes",
      },
      {
        step: "04",
        title: "Risk Metrics",
        detail: "Evaluated Accuracy, Precision, Recall, F1-score, and Confusion Matrices",
      },
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
    ],
    verifiedResults: [
      {
        label: "Logistic Regression",
        value: "86.50% Acc",
        context: "F1: 0.777 · Precision: 0.783 · Recall: 0.770",
      },
      {
        label: "Gaussian Naive Bayes",
        value: "86.50% Acc",
        context: "Precision: 0.804 · F1: 0.769 · Recall: 0.738",
      },
      {
        label: "KNN (k = 5)",
        value: "76.00% Acc",
        context: "F1: 0.571 · Precision: 0.627 · Recall: 0.525",
      },
    ],
    confusionMatrices: [
      {
        title: "Logistic Regression (Test Set, n = 200)",
        labels: ["Rejected (0)", "Approved (1)"],
        matrix: [
          [126, 13],
          [14, 47],
        ],
        note: "Accuracy: 86.5% · F1: 0.7769",
      },
      {
        title: "Gaussian Naive Bayes (Test Set, n = 200)",
        labels: ["Rejected (0)", "Approved (1)"],
        matrix: [
          [128, 11],
          [16, 45],
        ],
        note: "Accuracy: 86.5% · Highest Precision: 0.8036",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/Credit-Wise-Loan-system",
  },
  {
    id: "EXP_007",
    slug: "ecommerce-purchase-prediction",
    title: "E-Commerce Purchase Intent Prediction",
    repoName: "E-commerce-purchase-prediction",
    category: "Machine Learning",
    domain: "Behavioral Analytics & Imbalanced Classification",
    featured: true,
    dateLabel: "January 2026",
    problemStatement:
      "Predict whether an online shopping session will convert into a purchase (`Revenue = 1`) from clickstream behavior under severe class imbalance.",
    shortDescription:
      "Decision Tree classification pipeline on 12,330 online shopping sessions featuring 5 engineered behavioral signals (`EngagementScore`, `ExitBounceDiff`, `TotalPages`, `TotalDuration`, `HighBounce`) and F1 optimization.",
    datasetOrInput:
      "`shop_smart_ecommerce.csv` — 12,330 user sessions × 18 behavioral & metadata attributes (zero missing values)",
    approachSummary:
      "Identified strong signal separation between converting and non-converting sessions (`PageValues` mean 27.26 vs. 1.98; `BounceRates` 0.0051 vs. 0.0253), engineered composite engagement metrics, and trained a depth-regularized Decision Tree evaluated by F1-score.",
    methodology: [
      "Conducted EDA on 12,330 sessions, uncovering class imbalance and high conversion correlation with `PageValues`, `ProductRelated_Duration`, and low `BounceRates`.",
      "Engineered 5 domain features: `TotalPages`, `TotalDuration`, `EngagementScore = TotalDuration / (TotalPages + 1)`, `ExitBounceDiff`, and `HighBounce` indicator.",
      "Trained a regularized `DecisionTreeClassifier(max_depth=6, min_samples_leaf=20, random_state=42)` on an 80/20 stratified split (`2,466` test sessions).",
      "Evaluated using F1-score (`0.6341`) and confusion matrix rather than raw accuracy due to target class imbalance.",
    ],
    pipeline: [
      {
        step: "01",
        title: "Session EDA",
        detail: "Analyzed 12,330 sessions across bounce, exit, duration & page value signals",
      },
      {
        step: "02",
        title: "Feature Synthesis",
        detail: "Derived `TotalPages`, `TotalDuration`, `EngagementScore`, `ExitBounceDiff`",
      },
      {
        step: "03",
        title: "Regularized Tree",
        detail: "`DecisionTreeClassifier(max_depth=6, min_samples_leaf=20)`",
      },
      {
        step: "04",
        title: "Imbalanced Eval",
        detail: "F1-score (0.6341) & confusion matrix on 2,466 stratified test sessions",
      },
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter Notebook",
    ],
    verifiedResults: [
      {
        label: "F1 Score",
        value: "0.6341",
        context: "Evaluated on 2,466 stratified test sessions",
      },
      {
        label: "Dataset Scale",
        value: "12,330 Sessions",
        context: "18 raw attributes + 5 engineered behavioral features",
      },
      {
        label: "PageValues Signal",
        value: "27.26 vs 1.98",
        context: "Mean PageValues for Revenue=True vs Revenue=False",
      },
    ],
    confusionMatrices: [
      {
        title: "Decision Tree Classifier (Test Set, n = 2,466)",
        labels: ["No Purchase (0)", "Purchase (1)"],
        matrix: [
          [1990, 94],
          [161, 221],
        ],
        note: "F1 Score: 0.6341 · Accuracy: 89.66%",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/E-commerce-purchase-prediction",
  },
  {
    id: "EXP_008",
    slug: "sih-skillpath-portal",
    title: "SkillPath Family Counselling Portal (SIH Prototype)",
    repoName: "SIH-prototype",
    category: "Agentic & GenAI",
    domain: "RAG, Agentic Tool Loop & Full-Stack AI Systems",
    featured: true,
    dateLabel: "October 2026",
    problemStatement:
      "Families evaluating vocational education often distrust ungrounded advice and lack shared visibility between students, parents, and human counsellors.",
    shortDescription:
      "Smart India Hackathon (MSDE) prototype combining hybrid CSV/Markdown RAG, Gemini 2.5 Flash grounded generation with number-level verification, an agentic concern-resolution loop, and a complete local Dart/Flutter backend port.",
    datasetOrInput:
      "`knowledge/outcomes.csv`, `knowledge/academic_path.csv`, and `knowledge/guides/*.md` indexed with `gemini-embedding-001`",
    approachSummary:
      "Engineered a dual-target architecture—Next.js/TypeScript web portal plus an offline-capable Flutter/Dart local backend—featuring HMAC parent access codes, hybrid RAG retrieval, number-level hallucination checks, and district-level resistance analytics.",
    methodology: [
      "Built a RAG ingestion & hybrid retrieval pipeline (`lib/rag/ingest.ts`, `lib/rag/retrieval.ts`) over verified trade outcome CSVs and Markdown guides.",
      "Implemented `verifyAnswerGrounding()` (`lib/rag/verification.ts`) to extract and cross-check every numeric figure in Gemini responses before surfacing them to families.",
      "Created an agentic counsellor tool loop (`lib/agent/runner.ts`, `lib/agent/tools.ts`) for concern classification, recommendations, sentiment-shift tracking, and human counsellor escalation.",
      "Ported the entire backend logic—including vector search, HMAC auth, and RAG verification—into local Dart services (`flutter_app/lib/backend/`) for offline execution.",
    ],
    pipeline: [
      {
        step: "01",
        title: "Knowledge Ingest",
        detail: "Normalizes & chunks `outcomes.csv` + guides into vector-indexed records",
      },
      {
        step: "02",
        title: "Hybrid Retrieval",
        detail: "Entity extraction + cosine-similarity retrieval over verified outcomes",
      },
      {
        step: "03",
        title: "Agentic Tool Loop",
        detail: "Classifies parent concerns, recommends trades, or escalates to counsellor",
      },
      {
        step: "04",
        title: "Number Guard & Dual Port",
        detail: "Verifies numeric claims; runs on Next.js (Vercel) & offline Flutter/Dart",
      },
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Gemini 2.5 Flash",
      "gemini-embedding-001",
      "RAG & Vector Search",
      "Flutter / Dart",
      "Vercel",
    ],
    verifiedResults: [
      {
        label: "Architecture",
        value: "Dual Runtime",
        context: "Next.js web portal + offline Dart/Flutter backend port",
      },
      {
        label: "Hallucination Guard",
        value: "verifyAnswerGrounding",
        context: "Extracts and verifies numbers against retrieved CSV chunks",
      },
      {
        label: "Accessibility",
        value: "EN + Marathi",
        context: "Web Speech synthesis + Parent Access Code sharing",
      },
    ],
    githubUrl: "https://github.com/kaif-sayyad/SIH-prototype",
    liveUrl: "https://sih-prototype-three-xi.vercel.app",
  },
];

export function getProjectBySlug(slug: string): ProjectExperiment | undefined {
  return projects.find((project) => project.slug === slug);
}
