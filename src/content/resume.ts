/**
 * Tanay Nitin Shimpi — Single Source of Truth for NEXUS Portfolio
 *
 * RULES:
 * 1. All components MUST read copy and metrics from this file.
 * 2. Every figure matches TanayMasterResume.pdf verbatim. Never invent metrics or live URLs.
 * 3. Missing URLs or details are explicitly marked "TODO".
 * 4. NEVER include DOB, phone number, or home address anywhere in this file.
 */

export type ActId = "signal" | "capital" | "flow" | "intelligence" | "build";

export interface Profile {
  brandName: string;
  brandTagline: string;
  philosophy: string;
  fullName: string;
  displayName: string;
  monogram: string;
  program: string;
  institution: string;
  shortInstitution: string;
  placementCycle: string;
  tracks: readonly string[];
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroDescription: string;
  tagline: string;
  goal: string;
  email: string;
  links: {
    linkedin: string;
    github: string;
    resumePdf: string;
  };
  hobbies: readonly {
    name: string;
    lens: string;
  }[];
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
  accent: "cyan" | "violet" | "amber";
  items: readonly string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  isAlert?: boolean;
}

export interface ProjectEntry {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  engine: "operations" | "intelligence" | "analytics" | "finance" | "engineering";
  act: ActId;
  isFlagship?: boolean;
  problem: string;
  approach: string;
  features: readonly string[];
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
    brandName: "NEXUS",
    brandTagline: "Intelligence in Motion.",
    philosophy:
      "I build intelligent systems that turn data into decisions and operations into outcomes.",
    fullName: "Tanay Nitin Shimpi",
    displayName: "Tanay Shimpi",
    monogram: "TS",
    program: "PGDM Research & Business Analytics 2026-28",
    institution:
      "S P Mandali's Prin. L. N. Welingkar Institute of Management Development and Research",
    shortInstitution: "WeSchool (Welingkar)",
    placementCycle: "Summer Placements 2026-27",
    tracks: ["AI", "Business Analytics", "Operations", "Technology"],
    heroHeadlineLine1: "Building Intelligence.",
    heroHeadlineLine2: "Engineering Impact.",
    heroDescription:
      "An AI and technology enthusiast pursuing PGDM in Research & Business Analytics, combining engineering, analytical thinking and business strategy to build intelligent solutions.",
    tagline: "Think like an analyst. Ship like an engineer.",
    goal: "Summer placements in analytics, consulting, ops-tech, and AI product.",
    email: "2rba2026-tanay.shimpi@welingkar.org",
    links: {
      linkedin: "TODO",
      github: "https://github.com/tanayshimpi",
      resumePdf: "/resume",
    },
    hobbies: [
      { name: "Cooking", lens: "Iterative experimentation with timing, balance, and precision." },
      { name: "Biking", lens: "Long-distance momentum, focus, and open-road clarity." },
      { name: "Doodling", lens: "Visual thinking and rapid spatial sketching." },
      { name: "Trekking", lens: "Endurance, route planning, and perspective from elevation." },
      { name: "Reading", lens: "Mental models across technology, strategy, and systems." },
      { name: "Gymming & Running", lens: "Structured discipline and measurable daily consistency." },
    ],
  },

  education: [
    {
      id: "weschool-pgdm",
      degree: "PGDM – Research & Business Analytics",
      institution: "WeSchool (Welingkar)",
      year: "2026",
      period: "2026–2028",
      scoreLabel: "C.G.P.A",
      scoreValue: "7.50",
    },
    {
      id: "kkwagh-be",
      degree: "B.E. – Artificial Intelligence & Data Science",
      institution: "K.K. Wagh Institute of Engineering Education & Research, Nashik",
      year: "2024",
      scoreLabel: "CGPA",
      scoreValue: "8.95/10 (81.98%)",
    },
    {
      id: "hpt-hsc",
      degree: "HSC – Science",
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
      period: "March 2023 – April 2024",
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
      id: "ai-ml",
      category: "AI & Machine Learning",
      accent: "violet",
      items: ["Agentic AI", "RAG", "AI Evals", "Claude API", "TensorFlow", "Python"],
    },
    {
      id: "frontend",
      category: "Frontend Engineering",
      accent: "cyan",
      items: ["React.js", "Next.js", "Three.js", "React Router", "Tailwind CSS", "Chart.js", "JavaScript", "Vite", "Figma"],
    },
    {
      id: "backend",
      category: "Backend Development",
      accent: "violet",
      items: ["FastAPI", "REST APIs", "PostgreSQL", "MySQL", "MongoDB", "Postman"],
    },
    {
      id: "cloud-infra",
      category: "Cloud & Infrastructure",
      accent: "cyan",
      items: ["AWS (EC2, S3, RDS, Route 53)", "NGINX", "Docker", "CICD Pipeline", "Github", "ESLint", "NPM"],
    },
    {
      id: "analytics-bi",
      category: "Analytics & BI",
      accent: "cyan",
      items: ["Power BI", "DAX", "Data Modelling", "Google Data Studio", "Root-Cause Analytics"],
    },
    {
      id: "finance-biz",
      category: "Finance & Business",
      accent: "amber",
      items: ["Financial Statement & Ratio Analysis", "DuPont", "Equity Research", "Bloomberg Terminal", "MS Excel"],
    },
    {
      id: "ops-research",
      category: "Operations Research",
      accent: "amber",
      items: ["Lean", "Six Sigma", "EOQ", "Monte Carlo", "Discrete-Event Simulation"],
    },
  ],

  projects: [
    {
      id: "opspilot",
      number: "01",
      shortTitle: "OpsPilot",
      title: "OpsPilot — AI Control Tower & Dark Store Digital Twin",
      engine: "operations",
      act: "flow",
      isFlagship: true,
      problem:
        "Quick-commerce dark stores juggle demand forecasting, inventory replenishment, queueing delays, and shift staffing in silos—causing either high labour spend or SLA breaches.",
      approach:
        "Built a 14-module operations web app backed by one shared state and a live 60 FPS discrete-event Digital Twin across 20 SKUs and 3 dark stores, combining Lean, Six Sigma, EOQ, Monte Carlo, and a Claude-powered Ops Copilot.",
      features: [
        "14 operational modules on one shared state (forecasting, inventory, queueing, KPIs)",
        "Live 60 FPS discrete-event Digital Twin across 20 SKUs & 3 dark stores",
        "Queueing & staffing optimiser validated against M/M/c theory",
        "Claude-powered Ops Copilot turning plain-English what-ifs into parameter shifts & 1-page S&OP briefs",
      ],
      highlights: [
        "Built a 14-module operations web app where one shared state links forecasting, inventory, queueing and KPIs across 20 SKUs and 3 dark stores, with 23 automated tests.",
        "Developed a live discrete-event Digital Twin at 60 fps whose waiting times matched M/M/c theory within 12%; its staffing optimiser cut labour cost by ₹9,720 a day while holding simulated SLA breach at 9.7% (target 10%).",
        "Applied lean, Six Sigma, EOQ and Monte Carlo methods; a lean package cut simulated SLA breaches from 8.6% to 4.8%.",
        "Added a Claude-powered Ops Copilot that turns plain-English what-ifs into parameter changes and generates a one-page S&OP brief.",
      ],
      metrics: [
        { label: "Digital Twin", value: "60 FPS" },
        { label: "Labour Saved / Day", value: "₹9,720" },
        { label: "Lean SLA Cut", value: "8.6% → 4.8%" },
        { label: "M/M/c Theory Match", value: "Within 12%" },
        { label: "Modules / Tests", value: "14 / 23" },
      ],
      tags: ["Discrete-Event Simulation", "Lean", "Six Sigma", "EOQ", "Monte Carlo", "Claude API"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "fincoachai-tara",
      number: "02",
      shortTitle: "FinCoachAI (TARA)",
      title: "FinCoachAI (TARA) — AI Personal Finance & Habit Coaching Platform",
      engine: "intelligence",
      act: "intelligence",
      problem:
        "Retail users struggle to translate financial intent into consistent saving and disciplined portfolio allocation.",
      approach:
        "Engineered a full-stack AI fintech coaching platform combining behavioural nudges, Smart Auto Round-Off Savings, expense analytics, and an AI Portfolio Recommendation System.",
      features: [
        "Smart Auto Round-Off Savings & Goal-Based Savings",
        "Expense Analytics, Behavioural Nudges & Gamification",
        "AI Portfolio Recommendation System (risk tolerance, spending behaviour, goals)",
        "Full-stack architecture with JWT authentication & REST APIs",
      ],
      highlights: [
        "Developed an AI fintech platform with behavioural nudges, expense analytics, gamification and goal-based savings; implemented Smart Auto Round-Off Savings.",
        "Designed an AI Portfolio Recommendation System (risk tolerance, spending behaviour, goals); built full-stack with Next.js, FastAPI, PostgreSQL, JWT and REST APIs.",
      ],
      metrics: [
        { label: "Stack", value: "Next.js + FastAPI" },
        { label: "Database & Auth", value: "PostgreSQL · JWT" },
      ],
      tags: ["Next.js", "FastAPI", "PostgreSQL", "JWT", "REST APIs", "AI"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "powerbi-delivery-analytics",
      number: "03",
      shortTitle: "Delivery Analytics",
      title: "Delivery Performance & Root-Cause Analytics — Power BI Dashboard",
      engine: "analytics",
      act: "signal",
      problem:
        "High late-delivery rates were eroding customer ratings and driving excessive returns without clear visibility into operational root causes.",
      approach:
        "Built a 4-page Power BI dashboard over 50,000 simulated orders using a star-schema data model and custom DAX measures to isolate latency drivers.",
      features: [
        "50,000 simulated orders modeled in a star schema",
        "Four-page Power BI executive & root-cause dashboard",
        "Custom DAX measures quantifying late rates, rating impact, and return concentration",
        "Four targeted operational fixes aimed at lifting on-time delivery from 44% to 80%",
      ],
      highlights: [
        "Built a 4-page Power BI dashboard on 50,000 orders (simulated data) with a star-schema model and custom DAX measures; found 56.3% of orders late vs an 80% target.",
        "Quantified the problem: late orders rated 2.73 vs 4.21 and drove 76% of returns.",
        "Isolated processing time as the driver (late rate 41% → 72%) and recommended four fixes targeting 44% → 80% on-time.",
      ],
      metrics: [
        { label: "Simulated Orders", value: "50,000" },
        { label: "Orders Late", value: "56.3%", isAlert: true },
        { label: "Returns Driven", value: "76%", isAlert: true },
        { label: "Late vs On-Time Rating", value: "2.73 vs 4.21", isAlert: true },
        { label: "Target On-Time", value: "44% → 80%" },
      ],
      tags: ["Power BI", "DAX", "Star Schema", "Root-Cause Analytics"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "hal-fra",
      number: "04",
      shortTitle: "HAL Financial Analysis",
      title: "Financial Analysis of Hindustan Aeronautics Limited (HAL)",
      engine: "finance",
      act: "capital",
      problem:
        "Evaluating whether HAL's strong defence margins justify its market valuation requires decomposing underlying ROE drivers and benchmarking against peers.",
      approach:
        "Analysed HAL (HNAL IN Equity) in a 5-member team using Bloomberg Terminal and the FY26 Annual Report, reconciling ratios, performing DuPont decomposition, and benchmarking against BEL, BDL, and L&T.",
      features: [
        "40+ financial ratios computed & reconciled to Bloomberg (39 of 59 within rounding)",
        "DuPont decomposition uncovering ROE shift (26% → 24%) via asset turnover (0.34x → 0.28x)",
        "Peer benchmarking vs BEL, BDL, and L&T (27.5% net margin vs 6.6–22.0%)",
        "8-point bull/bear investment case at ~31x FY27E P/E",
      ],
      highlights: [
        "Analysed HAL (HNAL IN Equity) in a 5-member team using Bloomberg and the FY26 Annual Report; computed 40+ ratios and reconciled them to Bloomberg (39 of 59 matched within rounding).",
        "DuPont insight: ROE slipped 26% → 24% despite higher margins as asset turnover fell 0.34x → 0.28x (cash and WIP build-up); debt-free, interest cover >2,000x.",
        "Benchmarked vs BEL, BDL, L&T (net margin 27.5% vs 6.6–22.0%) and built an 8-point bull/bear case: strong fundamentals, growth largely priced in at ~31x FY27E P/E.",
      ],
      metrics: [
        { label: "Ratios Computed", value: "40+" },
        { label: "Bloomberg Matched", value: "39 / 59" },
        { label: "ROE (DuPont)", value: "26% → 24%" },
        { label: "Net Margin", value: "27.5%" },
        { label: "Valuation", value: "~31x FY27E P/E" },
      ],
      tags: ["Bloomberg Terminal", "DuPont Analysis", "Equity Research", "Financial Ratios"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "ai-3d-website",
      number: "05",
      shortTitle: "AI 3D Website",
      title: "AI-Powered 3D Website Using React",
      engine: "engineering",
      act: "build",
      problem:
        "Interactive 3D web experiences often suffer from slow asset load times and static textures.",
      approach:
        "Built a 3D web app using React.js and Three.js integrated with OpenAI's DALL·E API for real-time text-to-image texture generation while optimizing WebGL asset loading.",
      features: [
        "Interactive Three.js 3D studio built in React.js",
        "OpenAI DALL·E API integration for on-demand text-to-image generation",
        "WebGL asset pipeline optimization cutting load time by 30%",
      ],
      highlights: [
        "Built a 3D web app with React.js and Three.js plus OpenAI's DALL·E API for text-to-image generation; cut WebGL load time by 30%.",
      ],
      metrics: [{ label: "WebGL Load Time Cut", value: "-30%" }],
      tags: ["React.js", "Three.js", "OpenAI DALL·E API", "WebGL"],
      repoUrl: "TODO",
      liveUrl: "TODO",
    },
    {
      id: "image-caption-generator",
      number: "06",
      shortTitle: "Image Captioning",
      title: "Image Caption Generator using Deep Learning",
      engine: "intelligence",
      act: "intelligence",
      problem:
        "Bridging visual scene understanding and natural-language description requires aligning spatial CNN representations with sequential language decoders.",
      approach:
        "Trained an end-to-end CNN-RNN encoder-decoder pipeline pairing VGG16 visual feature extraction with an LSTM caption decoder.",
      features: [
        "VGG16 convolutional encoder for visual feature extraction",
        "LSTM sequence decoder for natural-language caption generation",
        "Evaluated quantitatively using BLEU-1 scoring",
      ],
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
      number: "07",
      shortTitle: "Medical Prescription OCR",
      title: "Handwritten Character Recognition",
      engine: "intelligence",
      act: "intelligence",
      problem:
        "Illegible handwritten medical prescriptions introduce errors and manual friction in clinical and pharmacy workflows.",
      approach:
        "Developed an OCR pipeline combining classical computer vision preprocessing (thresholding, denoising, morphology) with a CNN classifier trained on 10,000+ medical terms.",
      features: [
        "Multi-stage image preprocessing: thresholding, denoising, morphological operations",
        "CNN character & word classifier trained on 10,000+ medical terms",
        "Finalist project at SUNHACKS 2K22 Hackathon",
      ],
      highlights: [
        "Developed an OCR system for doctors' handwritten prescriptions: preprocessing (thresholding, denoising, morphology) plus a CNN classifier trained on 10,000+ medical terms.",
      ],
      metrics: [{ label: "Medical Vocabulary", value: "10,000+ terms" }],
      tags: ["OCR", "CNN", "OpenCV / Preprocessing", "Python"],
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
      title: "Finalist — SUNHACKS 2K22 Hackathon",
      category: "hackathon",
      issuer: "Sandip University with ESDS Cloud",
      period: "2022 · Pre WeSchool",
      detail: "Project: OCR Based Doctors Handwriting Recognition",
    },
    {
      id: "design-patent-aquatic",
      title: "Design Patent — A System for Removing Aquatic Vegetation",
      category: "patent",
      issuer: "Design Patent Application",
      period: "Published",
      detail: "Title of Invention: A SYSTEM FOR REMOVING AQUATIC VEGETATION.",
      referenceNumber: "202421030713A",
    },
  ],
};
