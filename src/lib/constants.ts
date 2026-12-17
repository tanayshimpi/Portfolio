export const COLORS = {
  background: "#080B12",
  surface: "#101522",
  foreground: "#F5F7FA",
  muted: "#929BAA",
  subtle: "#647084",
  cyan: "#00E5FF",
  violet: "#8B5CF6",
  amber: "#FFB547",
  accent: "#00E5FF",
  coral: "#FF5C5C",
} as const;

export const PERFORMANCE = {
  maxDpr: 2,
  targetFps: 60,
  mobileBreakpointPx: 768,
} as const;

export type EngineId =
  | "intelligence"
  | "operations"
  | "analytics"
  | "finance"
  | "engineering";

export interface EngineDefinition {
  id: EngineId;
  engineName: string;
  domainTitle: string;
  color: string;
  metaphor: string;
  summary: string;
  capabilities: readonly string[];
}

export const NEXUS_ENGINES: readonly EngineDefinition[] = [
  {
    id: "intelligence",
    engineName: "Intelligence Engine",
    domainTitle: "AI & Intelligence",
    color: COLORS.violet,
    metaphor: "Neural synaptic core turning unstructured inputs into reasoning",
    summary:
      "Building agentic workflows, retrieval-augmented generation, evaluation loops, and deep-learning vision/OCR models.",
    capabilities: [
      "Agentic AI",
      "Retrieval-Augmented Generation",
      "AI Evaluations",
      "TensorFlow",
      "Claude API",
    ],
  },
  {
    id: "operations",
    engineName: "Execution Engine",
    domainTitle: "Operations & Systems",
    color: COLORS.amber,
    metaphor: "Real-time queueing topology balancing throughput, staffing & SLAs",
    summary:
      "Designing discrete-event digital twins, inventory optimization, and Lean Six Sigma interventions that cut cost and SLA breaches.",
    capabilities: [
      "Lean Management",
      "Six Sigma",
      "EOQ",
      "Monte Carlo Simulation",
      "Discrete-Event Simulation",
      "Digital Twins",
    ],
  },
  {
    id: "analytics",
    engineName: "Insight Engine",
    domainTitle: "Business Analytics",
    color: COLORS.cyan,
    metaphor: "High-clarity telemetry separating true drivers from surface noise",
    summary:
      "Modelling star schemas, DAX measures, and root-cause diagnostics across tens of thousands of operational records.",
    capabilities: [
      "Power BI",
      "DAX",
      "Data Modelling",
      "Business Intelligence",
      "Root-Cause Analytics",
    ],
  },
  {
    id: "finance",
    engineName: "Decision Engine",
    domainTitle: "Finance & Decision Science",
    color: COLORS.amber,
    metaphor: "Structured capital lenses decomposing ROE, turnover, and valuation",
    summary:
      "Conducting institutional-grade financial statement analysis, DuPont decomposition, Bloomberg reconciliation, and equity research.",
    capabilities: [
      "Financial Statement Analysis",
      "Ratio Analysis",
      "DuPont Analysis",
      "Equity Research",
      "Bloomberg Terminal",
    ],
  },
  {
    id: "engineering",
    engineName: "Infrastructure Engine",
    domainTitle: "Engineering & Development",
    color: COLORS.cyan,
    metaphor: "Production-grade web, API, and cloud backbone built to scale",
    summary:
      "Shipping real-time React/Next.js interfaces, Three.js 3D experiences, FastAPI services, and AWS + NGINX infrastructure.",
    capabilities: [
      "React.js",
      "Next.js",
      "Three.js",
      "FastAPI",
      "Python",
      "JavaScript",
      "AWS",
      "PostgreSQL",
      "MySQL",
    ],
  },
] as const;

export const NAV_SECTIONS = [
  { id: "hero", label: "Core" },
  { id: "dna", label: "DNA" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "achievements", label: "Achievements" },
  { id: "tech-dna", label: "Tech DNA" },
  { id: "beyond", label: "Beyond" },
] as const;

/** Kept for SmoothScrollProvider stage compatibility */
export const ACTS = [
  { id: "signal" as const, indexLabel: "01", label: "Core", domain: "Hero", scrollStart: 0.0, scrollEnd: 0.16 },
  { id: "capital" as const, indexLabel: "02", label: "DNA", domain: "Engines", scrollStart: 0.16, scrollEnd: 0.34 },
  { id: "flow" as const, indexLabel: "03", label: "Projects", domain: "Universe", scrollStart: 0.34, scrollEnd: 0.62 },
  { id: "intelligence" as const, indexLabel: "04", label: "Journey", domain: "Experience", scrollStart: 0.62, scrollEnd: 0.8 },
  { id: "build" as const, indexLabel: "05", label: "Tech DNA", domain: "Constellation", scrollStart: 0.8, scrollEnd: 0.94 },
] as const;
