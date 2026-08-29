import { skills, projects, identity } from "./content";

const naf = projects.find((p) => p.id === "feedback-survey-platform")!;

export type PipelineStageContent = {
  key: string;
  title: string;
  /** Short journey phase verb shown above the stage counter in the 3D panel. */
  phase: string;
  blurb: string;
  chips: string[] | readonly string[];
  evidence: "VERIFIED" | "LIMITED";
};

/**
 * Same 9-stage narrative as the 2D Pipeline component (Section 6), but with
 * real content attached per stage — pulled from the content model so the 3D
 * experience can't drift from what's actually verified.
 */
export const PIPELINE_STAGES: PipelineStageContent[] = [
  {
    key: "IDEA",
    title: "Idea",
    phase: "Identify the problem",
    blurb:
      "Every build starts with a real problem, not a tech stack to show off — in this case, " +
      "an organization needing a way to run structured feedback and surveys at scale.",
    chips: [],
    evidence: "VERIFIED",
  },
  {
    key: "INTELLIGENCE",
    title: "Intelligence",
    phase: "Scope the solution",
    blurb:
      `${naf.overview.split(",")[0]}, scoped into 10+ application modules before a line of ` +
      "code was written.",
    chips: [],
    evidence: "VERIFIED",
  },
  {
    key: "ARCHITECTURE",
    title: "Architecture",
    phase: "Design the system",
    blurb:
      "A layered ASP.NET Core backend with Entity Framework Core, designed around clear " +
      "separation of concerns and role-based access from the start.",
    chips: naf.technology.backend ?? [],
    evidence: "VERIFIED",
  },
  {
    key: "ENGINEERING",
    title: "Engineering",
    phase: "Build it",
    blurb:
      "20+ REST API endpoints, JWT authentication, RBAC, and centralized exception handling, " +
      "backed by a React frontend.",
    chips: [...(naf.technology.frontend ?? []), ...(naf.technology.backend ?? [])],
    evidence: "VERIFIED",
  },
  {
    key: "APPLICATION",
    title: "Application",
    phase: "Ship the product",
    blurb: naf.oneLiner,
    chips: naf.features ?? [],
    evidence: "VERIFIED",
  },
  {
    key: "AI",
    title: "AI",
    phase: "Apply intelligence",
    blurb:
      "Foundational, not production-depth — an IBM SkillsBuild certification plus beginner " +
      "applied exercises in classification and LLM API integration. Honestly scoped, still growing.",
    chips: [...skills.aiFundamentals.items],
    evidence: "LIMITED",
  },
  {
    key: "CLOUD",
    title: "Cloud",
    phase: "Deploy to cloud",
    blurb:
      "Azure infrastructure provisioned with Terraform and secured with Key Vault, RBAC, and " +
      "Managed Identity.",
    chips: skills.cloud.filter((s) => s !== "Microsoft Azure"),
    evidence: "VERIFIED",
  },
  {
    key: "DEVOPS",
    title: "DevOps",
    phase: "Automate the pipeline",
    blurb:
      "Docker images built and pushed through a 5+ stage Azure DevOps YAML pipeline, deployed " +
      "to Kubernetes and managed with kubectl.",
    chips: skills.devops,
    evidence: "VERIFIED",
  },
  {
    key: "PRODUCTION",
    title: "Production",
    phase: "Monitor & measure",
    blurb: naf.resultsNote
      ? `${naf.results?.join(". ")}. ${naf.resultsNote}`
      : (naf.results?.join(". ") ?? ""),
    chips: ["Azure Monitor", "Application Insights"],
    evidence: "VERIFIED",
  },
];

export const experienceMeta = {
  name: identity.name,
  headline: identity.headline,
};
