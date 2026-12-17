/**
 * Tanay Nitin Shimpi — Single Source of Truth for SIGNAL TO DECISION Portfolio
 *
 * STRICT RULES:
 * 1. Components MUST read all copy, labels, and numerical values from this file.
 * 2. Every figure matches TanayMasterResume.pdf verbatim. Never invent metrics,
 *    employers, dates, bull/bear arguments, or live deployment URLs.
 * 3. Simulated results are explicitly flagged with `isSimulated: true`.
 * 4. Missing links or unverified details are explicitly marked "TODO".
 * 5. NEVER include DOB, phone number, or home address anywhere.
 */

export type StationId =
  | "hero"
  | "signal"
  | "capital"
  | "flow"
  | "intelligence"
  | "build";

export interface ProfileData {
  conceptName: string;
  tagline: string;
  positioningStatement: string;
  fullName: string;
  displayName: string;
  monogram: string;
  tracks: readonly string[];
  currentProgram: string;
  currentInstitution: string;
  shortInstitution: string;
  placementCycle: string;
  careerTargets: readonly string[];
  heroHeadlinePrefix: string;
  heroHeadlineEmphasis: string;
  heroSubheading: string;
  hobbies: readonly string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  period?: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  durationMonths: number;
  kind: "work" | "internship";
  highlights: readonly string[];
  stack: readonly string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: readonly string[];
}

export interface MetricItem {
  label: string;
  value: string;
  isAlert?: boolean;
  isSimulated?: boolean;
}

export interface ProjectItem {
  id: string;
  shortTitle: string;
  title: string;
  act: Exclude<StationId, "hero">;
  summary: string;
  highlights: readonly string[];
  metrics: readonly MetricItem[];
  tags: readonly string[];
  isSimulatedData?: boolean;
  dataQualityTodo?: string;
  repoUrl: string;
  liveUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: "hackathon" | "patent-application";
  issuer: string;
  period: string;
  detail: string;
  publicationNumber?: string;
  statusNote?: string;
}

export interface ContactData {
  headline: string;
  supportingCopy: string;
  email: string;
  linkedin: string;
  github: string;
  resumePdf: string;
}

export interface ResumeContent {
  profile: ProfileData;
  education: readonly EducationItem[];
  experience: readonly ExperienceItem[];
  internship: readonly ExperienceItem[];
  skills: readonly SkillGroup[];
  projects: readonly ProjectItem[];
  achievements: readonly AchievementItem[];
  contact: ContactData;
}

export const resume: ResumeContent = {
  profile: {
    conceptName: "SIGNAL TO DECISION",
    tagline: "From raw data to meaningful impact.",
    positioningStatement: "I think like an analyst and ship like an engineer.",
    fullName: "Tanay Nitin Shimpi",
    displayName: "Tanay Shimpi",
    monogram: "TS",
    tracks: [
      "Finance & Analytics",
      "Operations",
      "Artificial Intelligence",
      "Technology",
    ],
    currentProgram: "PGDM — Research & Business Analytics",
    currentInstitution:
      "S.P. Mandali's Prin. L. N. Welingkar Institute of Management Development and Research (WeSchool)",
    shortInstitution: "WeSchool",
    placementCycle: "Summer Placements 2026-27",
    careerTargets: [
      "Business Analytics",
      "Management Consulting",
      "Operations & Supply Chain Technology",
      "AI Product Management",
      "Business Intelligence",
      "Technology Strategy",
    ],
    heroHeadlinePrefix: "I turn noise into ",
    heroHeadlineEmphasis: "decisions.",
    heroSubheading:
      "PGDM Research & Business Analytics — Finance, Operations, AI, Technology.",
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
      degree: "PGDM — Research & Business Analytics",
      institution:
        "S.P. Mandali's Prin. L. N. Welingkar Institute of Management Development and Research (WeSchool)",
      year: "2026",
      period: "2026–2028",
      scoreLabel: "C.G.P.A",
      scoreValue: "7.50",
    },
    {
      id: "kkwagh-be",
      degree: "B.E. — Artificial Intelligence & Data Science",
      institution:
        "K.K. Wagh Institute of Engineering Education & Research, Nashik",
      year: "2024",
      scoreLabel: "CGPA",
      scoreValue: "8.95/10 (81.98%)",
    },
    {
      id: "hpt-hsc",
      degree: "HSC — Science",
      institution: "H.P.T. Arts & R.Y.K. Science College, Nashik",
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
      period: "May 2024 – May 2026",
      durationMonths: 24,
      kind: "work",
      highlights: [
        "Delivered React.js frontends with RESTful API integration for real-time data rendering, serving users under high-traffic production load.",
        "Deployed and managed infrastructure on AWS (EC2, S3, Route 53) with NGINX as reverse proxy and static server.",
      ],
      stack: [
        "React.js",
        "RESTful APIs",
        "AWS EC2",
        "AWS S3",
        "Route 53",
        "NGINX",
      ],
    },
  ],

  internship: [
    {
      id: "oneopen-intern",
      role: "Project Intern",
      organization: "OneOpen Educare Federation",
      period: "March 2023 – April 2024",
      durationMonths: 13,
      kind: "internship",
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
      category: "Artificial Intelligence",
      items: ["Agentic AI", "RAG", "AI Evals", "Claude API", "TensorFlow"],
    },
    {
      id: "frontend",
      category: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "React Router",
        "Tailwind CSS",
        "Chart.js",
      ],
    },
    {
      id: "backend",
      category: "Backend",
      items: ["FastAPI", "REST APIs"],
    },
    {
      id: "programming",
      category: "Programming",
      items: ["Python", "JavaScript"],
    },
    {
      id: "cloud",
      category: "Cloud",
      items: ["AWS EC2", "S3", "RDS", "Route 53"],
    },
    {
      id: "databases",
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "MongoDB"],
    },
    {
      id: "other",
      category: "Other",
      items: [
        "GitHub",
        "Vite",
        "ESLint",
        "NPM",
        "Postman",
        "Figma",
        "CI/CD",
      ],
    },
  ],

  projects: [
    {
      id: "powerbi-delivery-analytics",
      shortTitle: "Power BI Delivery Analytics",
      title: "Delivery Performance & Root-Cause Analytics — Power BI Dashboard",
      act: "signal",
      isSimulatedData: true,
      summary:
        "Data doesn't just describe a problem. It reveals where to act.",
      highlights: [
        "Built a 4-page Power BI dashboard on 50,000 orders (simulated data) with a star-schema model and custom DAX measures; found 56.3% of orders late vs an 80% target.",
        "Quantified the problem: late orders rated 2.73 vs 4.21 and drove 76% of returns.",
        "Isolated processing time as the driver (late rate 41% → 72%) and recommended four fixes targeting 44% → 80% on-time.",
      ],
      metrics: [
        { label: "Simulated Orders", value: "50,000", isSimulated: true },
        { label: "Orders Late", value: "56.3%", isAlert: true, isSimulated: true },
        { label: "On-Time Target", value: "80%" },
        { label: "Late vs On-Time Rating", value: "2.73 vs 4.21", isAlert: true, isSimulated: true },
        { label: "Returns from Late Orders", value: "76%", isAlert: true, isSimulated: true },
        { label: "Processing-Time Late Rate", value: "41% → 72%", isAlert: true, isSimulated: true },
        { label: "Target On-Time Lift", value: "44% → 80%" },
      ],
      tags: ["Power BI", "DAX", "Star Schema", "Root-Cause Analytics"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "hal-fra",
      shortTitle: "HAL Financial Analysis",
      title: "FRA Project: Financial Analysis of Hindustan Aeronautics Ltd (HAL)",
      act: "capital",
      summary:
        "Equity and financial statement analysis of HAL (HNAL IN Equity) using Bloomberg and the FY26 Annual Report, including DuPont decomposition and peer benchmarking.",
      dataQualityTodo:
        "TODO: Validate complete underlying ratio reconciliation (40+ ratios computed; 39 of 59 matched Bloomberg within rounding) before rendering a detailed reconciliation chart. Do not invent the 8 bull/bear arguments.",
      highlights: [
        "Analysed HAL (HNAL IN Equity) in a 5-member team using Bloomberg and the FY26 Annual Report; computed 40+ ratios and reconciled them to Bloomberg (39 of 59 matched within rounding).",
        "DuPont insight: ROE slipped 26% → 24% despite higher margins as asset turnover fell 0.34x → 0.28x (cash and WIP build-up); debt-free, interest cover >2,000x.",
        "Benchmarked vs BEL, BDL, L&T (net margin 27.5% vs 6.6–22.0%) and built an 8-point bull/bear case: strong fundamentals, growth largely priced in at ~31x FY27E P/E.",
      ],
      metrics: [
        { label: "Ratios Computed", value: "40+" },
        { label: "Bloomberg Reconciled", value: "39 / 59" },
        { label: "ROE (DuPont)", value: "26% → 24%" },
        { label: "Asset Turnover", value: "0.34x → 0.28x" },
        { label: "Net Margin vs Peers", value: "27.5% vs 6.6–22.0%" },
        { label: "Interest Cover", value: ">2,000x" },
        { label: "Valuation", value: "~31x FY27E P/E" },
      ],
      tags: [
        "Bloomberg Terminal",
        "DuPont Analysis",
        "Equity Research",
        "Ratio Analysis",
      ],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "opspilot",
      shortTitle: "OpsPilot",
      title: "OpsPilot: AI Control Tower and Dark Store Digital Twin",
      act: "flow",
      isSimulatedData: true,
      summary:
        "14-module operations web app and 60 FPS discrete-event Digital Twin across 20 SKUs and 3 dark stores, paired with a Claude-powered Ops Copilot.",
      highlights: [
        "Built a 14-module operations web app where one shared state links forecasting, inventory, queueing and KPIs across 20 SKUs and 3 dark stores, with 23 automated tests.",
        "Developed a live discrete-event Digital Twin at 60 fps whose waiting times matched M/M/c theory within 12%; its staffing optimiser cut labour cost by ₹9,720 a day while holding simulated SLA breach at 9.7% (target 10%).",
        "Applied lean, Six Sigma, EOQ and Monte Carlo methods; a lean package cut simulated SLA breaches from 8.6% to 4.8%.",
        "Added a Claude-powered Ops Copilot that turns plain-English what-ifs into parameter changes and generates a one-page S&OP brief.",
      ],
      metrics: [
        { label: "Modules / Tests", value: "14 / 23" },
        { label: "SKUs / Dark Stores", value: "20 / 3" },
        { label: "Digital Twin", value: "60 FPS" },
        { label: "M/M/c Match", value: "Within 12%", isSimulated: true },
        { label: "Simulated Labour Saved", value: "₹9,720/day", isSimulated: true },
        { label: "Staffed SLA (Target 10%)", value: "9.7%", isSimulated: true },
        { label: "Lean SLA Breach Cut", value: "8.6% → 4.8%", isSimulated: true },
      ],
      tags: [
        "Lean",
        "Six Sigma",
        "EOQ",
        "Monte Carlo",
        "Discrete-Event Simulation",
        "Claude API",
      ],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "fincoachai-tara",
      shortTitle: "TARA — FinCoachAI",
      title:
        "FinCoachAI (TARA) — AI-Powered Personal Finance & Financial Habit Coaching Platform",
      act: "intelligence",
      summary:
        "Full-stack AI fintech coaching platform with behavioural nudges, Smart Auto Round-Off Savings, and an AI Portfolio Recommendation System.",
      highlights: [
        "Developed an AI fintech platform with behavioural nudges, expense analytics, gamification and goal-based savings; implemented Smart Auto Round-Off Savings.",
        "Designed an AI Portfolio Recommendation System (risk tolerance, spending behaviour, goals); built full-stack with Next.js, FastAPI, PostgreSQL, JWT and REST APIs.",
      ],
      metrics: [],
      tags: ["Next.js", "FastAPI", "PostgreSQL", "JWT", "REST APIs"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "image-caption-generator",
      shortTitle: "Image Captioning",
      title: "Image Caption Generator using Deep Learning",
      act: "intelligence",
      summary:
        "CNN-RNN captioning pipeline pairing VGG16 visual encoding with an LSTM sequence decoder.",
      highlights: [
        "Built a CNN-RNN captioning model (VGG16 + LSTM); BLEU-1 of 0.519.",
      ],
      metrics: [{ label: "BLEU-1 Score", value: "0.519" }],
      tags: ["CNN-RNN", "VGG16", "LSTM", "Python", "TensorFlow"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "handwritten-character-recognition",
      shortTitle: "Handwriting OCR",
      title: "Handwritten Character Recognition",
      act: "intelligence",
      summary:
        "Prescription OCR pipeline combining classical image preprocessing with a CNN classifier trained on 10,000+ medical terms.",
      highlights: [
        "Developed an OCR system for doctors' handwritten prescriptions: preprocessing (thresholding, denoising, morphology) plus a CNN classifier trained on 10,000+ medical terms.",
      ],
      metrics: [{ label: "Medical Terms Trained", value: "10,000+" }],
      tags: ["OCR", "Thresholding", "Denoising", "Morphology", "CNN"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "ai-3d-website",
      shortTitle: "AI 3D Website",
      title: "AI-Powered 3D Website Using React",
      act: "build",
      summary:
        "Interactive 3D web app combining React.js, Three.js, and OpenAI's DALL·E API with WebGL load-time optimization.",
      highlights: [
        "Built a 3D web app with React.js and Three.js plus OpenAI's DALL·E API for text-to-image generation; cut WebGL load time by 30%.",
      ],
      metrics: [{ label: "WebGL Load Time Cut", value: "-30%" }],
      tags: ["React.js", "Three.js", "OpenAI DALL·E API", "WebGL"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
  ],

  achievements: [
    {
      id: "tiaa-hackathon",
      title: "Runner-Up — TIAA Retirement Industry AI Hackathon",
      category: "hackathon",
      issuer: "Organised by TIAA",
      period: "Pre WeSchool",
      detail: "Project: AI Driven Solution for Retirement Industry",
    },
    {
      id: "sunhacks-2k22",
      title: "Finalist — SUNHACKS 2K22",
      category: "hackathon",
      issuer: "Sandip University with ESDS Cloud",
      period: "2022 · Pre WeSchool",
      detail: "Project: OCR Based Doctors Handwriting Recognition",
    },
    {
      id: "design-patent-aquatic",
      title: "Design Patent Application — System for Removing Aquatic Vegetation",
      category: "patent-application",
      issuer: "Published Design Patent Application",
      period: "Published Application",
      detail: "Title of Invention: A SYSTEM FOR REMOVING AQUATIC VEGETATION.",
      publicationNumber: "202421030713A",
      statusNote: "Published patent application (not an awarded patent).",
    },
  ],

  contact: {
    headline: "Let's talk.",
    supportingCopy:
      "Have an interesting problem, a bold idea or an opportunity to build something meaningful? Let's connect.",
    email: "2rba2026-tanay.shimpi@welingkar.org",
    linkedin: "TODO",
    github: "TODO",
    resumePdf: "TODO",
  },
};
