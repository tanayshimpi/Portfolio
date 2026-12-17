/**
 * Tanay Nitin Shimpi — Single Source of Truth for Portfolio Content
 *
 * RULES:
 * 1. All components MUST read copy and metrics from this file.
 * 2. Every figure matches TanayMasterResume.pdf verbatim. Never invent metrics.
 * 3. Missing URLs or details are explicitly marked "TODO".
 * 4. NEVER include DOB, phone number, or home address anywhere in this file.
 */

export type ActId = "signal" | "capital" | "flow" | "intelligence" | "build";

export interface Profile {
  fullName: string;
  displayName: string;
  monogram: string;
  program: string;
  institution: string;
  shortInstitution: string;
  placementCycle: string;
  tracks: readonly string[];
  tagline: string;
  goal: string;
  email: string;
  links: {
    linkedin: string;
    github: string;
    resumePdf: string;
  };
  hobbies: readonly string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  year: string;
  period?: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  durationMonths: number;
  contextLabel: string;
  highlights: readonly string[];
  stack: readonly string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: readonly string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  /** True only for "bad/late" data states rendered in coral (#FF5C5C). */
  isAlert?: boolean;
}

export interface ProjectEntry {
  id: string;
  shortTitle: string;
  title: string;
  act: ActId;
  secondaryActs?: readonly ActId[];
  summary: string;
  highlights: readonly string[];
  metrics: readonly ProjectMetric[];
  tags: readonly string[];
  repoUrl: string;
  liveUrl: string;
}

export interface AchievementEntry {
  id: string;
  title: string;
  category: "hackathon" | "patent";
  issuer: string;
  period: string;
  detail: string;
  referenceNumber?: string;
}

export interface ResumeData {
  profile: Profile;
  education: readonly EducationEntry[];
  experience: readonly ExperienceEntry[];
  internship: readonly ExperienceEntry[];
  skills: readonly SkillGroup[];
  projects: readonly ProjectEntry[];
  achievements: readonly AchievementEntry[];
}

export const resume: ResumeData = {
  profile: {
    fullName: "Tanay Nitin Shimpi",
    displayName: "Tanay Shimpi",
    monogram: "TS",
    program: "PGDM Research & Business Analytics 2026-28",
    institution:
      "S P Mandali's Prin. L. N. Welingkar Institute of Management Development and Research",
    shortInstitution: "WeSchool (Welingkar)",
    placementCycle: "Summer Placements 2026-27",
    tracks: ["Finance & Analytics", "Operations", "AI", "Technology"],
    tagline: "Think like an analyst. Ship like an engineer.",
    goal: "Summer placements in analytics, consulting, ops-tech, and AI product.",
    email: "2rba2026-tanay.shimpi@welingkar.org",
    links: {
      linkedin: "TODO",
      github: "TODO",
      resumePdf: "TODO",
    },
    hobbies: [
      "Cooking",
      "Biking",
      "Doodling",
      "Trekking",
      "Reading",
      "Gymming & Running",
    ],
  },

  education: [
    {
      id: "weschool-pgdm",
      degree: "PGDM — Research & Business Analytics (R&BA)",
      institution: "WeSchool (Welingkar)",
      year: "2026",
      period: "2026-28",
      scoreLabel: "C.G.P.A",
      scoreValue: "7.50",
    },
    {
      id: "kkwagh-be",
      degree: "B.E Artificial Intelligence & Data Science",
      institution: "K.K Wagh Institute of Engineering Education & Research, Nashik",
      year: "2024",
      scoreLabel: "CGPA",
      scoreValue: "8.95/10 (81.98%)",
    },
    {
      id: "hpt-hsc",
      degree: "HSC (Science)",
      institution: "H.P.T Arts & R.Y.K Science College, Nashik",
      year: "2020",
      scoreLabel: "Percentage",
      scoreValue: "80.42%",
    },
    {
      id: "new-era-ssc",
      degree: "SSC",
      institution: "New Era English School, Nashik",
      year: "2018",
      scoreLabel: "Percentage",
      scoreValue: "93%",
    },
  ],

  experience: [
    {
      id: "oneopen-frontend",
      role: "Frontend Developer",
      organization: "OneOpen Educare Federation",
      period: "05/2024 – 05/2026",
      durationMonths: 24,
      contextLabel: "Work Experience — Prior to WeSchool",
      highlights: [
        "Delivered React.js frontends with RESTful API integration for real-time data rendering, serving users under high-traffic production load.",
        "Deployed and managed infrastructure on AWS (EC2, S3, Route 53) with NGINX as reverse proxy and static server.",
      ],
      stack: ["React.js", "RESTful APIs", "AWS EC2", "AWS S3", "Route 53", "NGINX"],
    },
  ],

  internship: [
    {
      id: "oneopen-intern",
      role: "Project Intern",
      organization: "OneOpen Educare Federation",
      period: "03/2023 – 04/2024",
      durationMonths: 13,
      contextLabel: "Internship — Pre WeSchool",
      highlights: [
        "Set up the Tutor Open edX platform for production (Docker orchestration, plugin configuration, secure HTTPS).",
        "Customized Micro Frontends and configured plugins (forum, ecommerce, discovery, license), improving functionality and course discoverability.",
      ],
      stack: ["Tutor Open edX", "Docker", "Micro Frontends", "HTTPS"],
    },
  ],

  skills: [
    {
      id: "finance",
      category: "Finance",
      items: [
        "Financial Statement & Ratio Analysis",
        "DuPont",
        "Equity Research",
        "Bloomberg Terminal",
        "MS Excel",
      ],
    },
    {
      id: "analytics-bi",
      category: "Analytics & BI",
      items: ["Power BI", "DAX", "Data Modelling", "Google Data Studio"],
    },
    {
      id: "operations",
      category: "Operations",
      items: [
        "Lean",
        "Six Sigma",
        "EOQ",
        "Monte Carlo",
        "Discrete-Event Simulation",
      ],
    },
    {
      id: "ai",
      category: "AI",
      items: ["Agentic AI", "RAG", "AI Evals", "Claude API", "TensorFlow"],
    },
    {
      id: "languages",
      category: "Languages",
      items: ["Python", "JavaScript"],
    },
    {
      id: "libraries-frameworks",
      category: "Libraries & Frameworks",
      items: [
        "React.js",
        "Next.js",
        "React Router",
        "Tailwind CSS",
        "Chart.js",
        "FastAPI",
      ],
    },
    {
      id: "cloud-database",
      category: "Cloud & Database",
      items: [
        "AWS (EC2, S3, RDS)",
        "CICD Pipeline",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
      ],
    },
    {
      id: "tools",
      category: "Tools",
      items: ["Github", "Vite", "ESLint", "NPM", "Postman", "Figma"],
    },
  ],

  projects: [
    {
      id: "powerbi-delivery-analytics",
      shortTitle: "Power BI Delivery Analytics",
      title: "Delivery Performance & Root-Cause Analytics – Power BI Dashboard",
      act: "signal",
      summary:
        "4-page Power BI star-schema dashboard analyzing 50,000 simulated orders to isolate late-delivery root causes and target 80% on-time performance.",
      highlights: [
        "Built a 4-page Power BI dashboard on 50,000 orders (simulated data) with a star-schema model and custom DAX measures; found 56.3% of orders late vs an 80% target.",
        "Quantified the problem: late orders rated 2.73 vs 4.21 and drove 76% of returns.",
        "Isolated processing time as the driver (late rate 41% → 72%) and recommended four fixes targeting 44% → 80% on-time.",
      ],
      metrics: [
        { label: "Orders Analysed", value: "50,000" },
        { label: "Late Orders", value: "56.3%", isAlert: true },
        { label: "Returns from Late Orders", value: "76%", isAlert: true },
        { label: "Late vs On-Time Rating", value: "2.73 vs 4.21", isAlert: true },
        { label: "Target On-Time", value: "44% → 80%" },
      ],
      tags: ["Power BI", "DAX", "Star Schema", "Root-Cause Analytics"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "hal-fra",
      shortTitle: "HAL FRA",
      title: "FRA Project: Financial Analysis of Hindustan Aeronautics Ltd (HAL)",
      act: "capital",
      summary:
        "Equity and financial statement analysis of HAL (HNAL IN Equity) using Bloomberg and the FY26 Annual Report, including DuPont decomposition and peer benchmarking.",
      highlights: [
        "Analysed HAL (HNAL IN Equity) in a 5-member team using Bloomberg and the FY26 Annual Report; computed 40+ ratios and reconciled them to Bloomberg (39 of 59 matched within rounding).",
        "DuPont insight: ROE slipped 26% → 24% despite higher margins as asset turnover fell 0.34x → 0.28x (cash and WIP build-up); debt-free, interest cover >2,000x.",
        "Benchmarked vs BEL, BDL, L&T (net margin 27.5% vs 6.6–22.0%) and built an 8-point bull/bear case: strong fundamentals, growth largely priced in at ~31x FY27E P/E.",
      ],
      metrics: [
        { label: "Ratios Computed", value: "40+" },
        { label: "Bloomberg Reconciled", value: "39 / 59" },
        { label: "ROE Shift (DuPont)", value: "26% → 24%" },
        { label: "Asset Turnover", value: "0.34x → 0.28x" },
        { label: "Net Margin vs Peers", value: "27.5% vs 6.6–22.0%" },
        { label: "Interest Cover", value: ">2,000x" },
        { label: "Valuation", value: "~31x FY27E P/E" },
      ],
      tags: ["Bloomberg Terminal", "DuPont Analysis", "Equity Research", "Financial Ratios"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "opspilot",
      shortTitle: "OpsPilot",
      title: "OpsPilot: AI Control Tower and Dark Store Digital Twin",
      act: "flow",
      secondaryActs: ["intelligence", "build"],
      summary:
        "14-module operations web app and 60 fps discrete-event Digital Twin across 20 SKUs and 3 dark stores, paired with a Claude-powered Ops Copilot.",
      highlights: [
        "Built a 14-module operations web app where one shared state links forecasting, inventory, queueing and KPIs across 20 SKUs and 3 dark stores, with 23 automated tests.",
        "Developed a live discrete-event Digital Twin at 60 fps whose waiting times matched M/M/c theory within 12%; its staffing optimiser cut labour cost by INR 9,720 a day while holding simulated SLA breach at 9.7% (target 10%).",
        "Applied lean, Six Sigma, EOQ and Monte Carlo methods; a lean package cut simulated SLA breaches from 8.6% to 4.8%.",
        "Added a Claude-powered Ops Copilot that turns plain-English what-ifs into parameter changes and generates a one-page S&OP brief.",
      ],
      metrics: [
        { label: "Modules / Tests", value: "14 / 23" },
        { label: "Digital Twin Rate", value: "60 fps" },
        { label: "Daily Labour Savings", value: "INR 9,720" },
        { label: "Lean SLA Breach Cut", value: "8.6% → 4.8%" },
        { label: "M/M/c Theory Match", value: "Within 12%" },
      ],
      tags: ["Discrete-Event Simulation", "Lean / Six Sigma", "EOQ", "Monte Carlo", "Claude API"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "fincoachai-tara",
      shortTitle: "FinCoachAI / TARA",
      title: "FinCoachAI (TARA) – AI-Powered Personal Finance & Financial Habit Coaching Platform",
      act: "intelligence",
      secondaryActs: ["capital", "build"],
      summary:
        "Full-stack AI fintech coaching platform combining behavioural nudges, Smart Auto Round-Off Savings, and an AI Portfolio Recommendation System.",
      highlights: [
        "Developed an AI fintech platform with behavioural nudges, expense analytics, gamification and goal-based savings; implemented Smart Auto Round-Off Savings.",
        "Designed an AI Portfolio Recommendation System (risk tolerance, spending behaviour, goals); built full-stack with Next.js, FastAPI, PostgreSQL, JWT and REST APIs.",
      ],
      metrics: [],
      tags: ["Next.js", "FastAPI", "PostgreSQL", "JWT", "AI Recommendations"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "ai-3d-website",
      shortTitle: "AI 3D Website",
      title: "AI-Powered 3D Website Using React",
      act: "build",
      secondaryActs: ["intelligence"],
      summary:
        "Interactive 3D web application combining React.js, Three.js, and OpenAI's DALL·E API for text-to-image texture generation.",
      highlights: [
        "Built a 3D web app with React.js and Three.js plus OpenAI's DALL·E API for text-to-image generation; cut WebGL load time by 30%.",
      ],
      metrics: [{ label: "WebGL Load Time Reduction", value: "-30%" }],
      tags: ["React.js", "Three.js", "OpenAI DALL·E API", "WebGL"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "image-caption-generator",
      shortTitle: "Image Caption Generator",
      title: "Image Caption Generator using Deep Learning",
      act: "intelligence",
      summary:
        "Deep learning image captioning pipeline pairing VGG16 visual feature extraction with an LSTM sequence decoder.",
      highlights: [
        "Built a CNN-RNN captioning model (VGG16 + LSTM); BLEU-1 of 0.519.",
      ],
      metrics: [{ label: "BLEU-1 Score", value: "0.519" }],
      tags: ["Python", "TensorFlow", "VGG16", "LSTM", "Deep Learning"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "handwritten-character-recognition",
      shortTitle: "Handwritten Character Recognition",
      title: "Handwritten Character Recognition",
      act: "intelligence",
      summary:
        "OCR system built to decipher doctors' handwritten prescriptions via image preprocessing and a CNN classifier.",
      highlights: [
        "Developed an OCR system for doctors' handwritten prescriptions: preprocessing (thresholding, denoising, morphology) plus a CNN classifier trained on 10,000+ medical terms.",
      ],
      metrics: [{ label: "Medical Vocabulary", value: "10,000+ terms" }],
      tags: ["Python", "OCR", "CNN", "Computer Vision"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
  ],

  achievements: [
    {
      id: "tiaa-hackathon",
      title: "Runner-Up, Retirement Industry AI Hackathon",
      category: "hackathon",
      issuer: "TIAA",
      period: "Pre WeSchool",
      detail: "Project: AI Driven Solution for Retirement Industry",
    },
    {
      id: "sunhacks-2k22",
      title: "Finalist, SUNHACKS 2K22 Hackathon",
      category: "hackathon",
      issuer: "Sandip University with ESDS Cloud",
      period: "2022 (Pre WeSchool)",
      detail: "Project: OCR Based Doctors Handwriting Recognition",
    },
    {
      id: "design-patent-aquatic",
      title: "Design Patent — A System for Removing Aquatic Vegetation",
      category: "patent",
      issuer: "Design Patent Application",
      period: "2024",
      detail: "Title of Invention: A SYSTEM FOR REMOVING AQUATIC VEGETATION.",
      referenceNumber: "202421030713A",
    },
  ],
};
