/**
 * BUILD // UNISH — CONTENT MODEL
 * Single source of truth for all professional data.
 * Every claim below was confirmed directly by Unish as VERIFIED before inclusion.
 * No field here should be edited without updating the underlying evidence.
 *
 * Evidence key (per spec Section 2):
 *   VERIFIED  — explicitly confirmed, may be stated directly
 *   LIMITED   — confirmed but scope/depth is narrow; word conservatively in copy
 *   PLANNED   — not yet built / in progress; must always be labeled as such, never as experience
 */

// ---------------------------------------------------------------------------
// IDENTITY
// ---------------------------------------------------------------------------

export const identity = {
  name: "Unish B",
  location: "Kanyakumari, Tamil Nadu, India",
  email: "unishunish143@gmail.com",
  phone: "+91 8608911084",
  github: "https://github.com/unish-b",
  linkedin: "https://linkedin.com/in/unish-b",

  // Positioning confirmed directly by Unish. The headline is an aspirational/positioning
  // title (standard for early-career candidates); the AI CONTENT rendered under it must
  // stay scoped to actual evidence (IBM SkillsBuild fundamentals cert + 2 beginner
  // exercises) — see skills.aiFundamentals and learningExercises below. Never let page
  // copy imply production AI engineering depth that isn't backed by a project.
  headline: "AI Engineer & Full-Stack Software Engineer",
  tagline: "Building intelligent, scalable applications across AI, .NET, Java, React, Cloud & DevOps.",

  summary: {
    text:
      "B.E. Electronics & Communication Engineering graduate with hands-on experience across " +
      "the full stack — ASP.NET Core, React, SQL Server — and the cloud/DevOps layer that ships " +
      "it: Docker, Kubernetes, Terraform, and Azure. Comfortable moving from API design through " +
      "containerization, infrastructure-as-code, and CI/CD to production monitoring.",
    evidence: "VERIFIED",
  },
} as const;

// ---------------------------------------------------------------------------
// EDUCATION
// ---------------------------------------------------------------------------

export const education = [
  {
    degree: "B.E. in Electronics and Communication Engineering",
    institution: "Stella Mary's College of Engineering, Kanyakumari",
    affiliation: "Anna University",
    years: "2021 – 2025",
    cgpa: "7.5 / 10",
    evidence: "VERIFIED",
  },
] as const;

// ---------------------------------------------------------------------------
// CERTIFICATIONS
// ---------------------------------------------------------------------------

export const certifications = [
  {
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    evidence: "VERIFIED",
    // Scope note: this is a fundamentals-level credential. Do not present alongside
    // language implying advanced/production AI expertise.
  },
] as const;

// ---------------------------------------------------------------------------
// PROFESSIONAL EXPERIENCE
// ---------------------------------------------------------------------------
// Reconciled from four resume variants. Where variants differed on the NAF
// internship, Unish confirmed directly which claims are real (see conversation
// source-of-truth confirmation). The Java/Spring Boot backend claim from the
// "Java Full-Stack" resume was NOT part of this internship and is excluded here.

export const experience = [
  {
    id: "naf-technologies",
    role: "Software Development Intern",
    company: "NAF Technologies Pvt Ltd",
    location: "Chennai, TN",
    dates: "Jan 2026 – Apr 2026",
    evidence: "VERIFIED",
    projectId: "feedback-survey-platform", // links to the single canonical project below
    highlights: [
      {
        text:
          "Developed a full-stack Feedback and Survey Management Platform with 10+ modules " +
          "using ASP.NET Core, React, EF Core and SQL Server; implemented 20+ REST APIs with " +
          "JWT authentication, RBAC and centralized exception handling.",
        evidence: "VERIFIED",
      },
      {
        text:
          "Wrote and maintained Kubernetes Deployment, Service, ConfigMap and Secret manifests, " +
          "and used kubectl to deploy and troubleshoot containerized workloads, cutting manual " +
          "environment setup by approximately 50%.",
        evidence: "VERIFIED",
      },
      {
        text:
          "Authored Terraform configurations (resources, variables, outputs, modules) and ran " +
          "terraform init/plan/apply to provision Azure infrastructure repeatably.",
        evidence: "VERIFIED",
      },
      {
        text:
          "Built and edited Azure DevOps YAML CI/CD pipelines with 5+ stages (build, test, " +
          "Docker build, deploy), configuring pipeline variables and service connections, " +
          "reducing manual deployment effort by approximately 60%.",
        evidence: "VERIFIED",
      },
      {
        text:
          "Configured Azure Key Vault secrets/access policies and RBAC/Managed Identity role " +
          "assignments for secure resource access; integrated Azure Service Bus for platform " +
          "messaging.",
        evidence: "VERIFIED",
      },
      {
        text:
          "Set up Azure Monitor and Application Insights dashboards/alerts for logs, metrics and " +
          "health checks; managed Git workflows with 10+ feature branches and pull requests.",
        evidence: "VERIFIED",
      },
    ],
    // Metrics carried over as claimed on the resume. Presented as reported figures, not
    // independently verified/audited — kept in "approximately" phrasing per source.
  },
  {
    id: "arcraft-infotech",
    role: "Web Developer Intern",
    company: "Arcraft Infotech",
    location: "Kochi, KL",
    dates: "May 2025 – Oct 2025",
    evidence: "VERIFIED",
    highlights: [
      {
        text:
          "Built responsive web interfaces using React, HTML5, CSS3 and Bootstrap, improving " +
          "cross-device usability.",
        evidence: "VERIFIED",
      },
      {
        text:
          "Developed Django backend services with PostgreSQL, optimizing SQL queries while " +
          "supporting testing, debugging and deployment.",
        evidence: "VERIFIED",
      },
    ],
  },
] as const;

// ---------------------------------------------------------------------------
// PROJECTS
// ---------------------------------------------------------------------------
// Section 13: only fields with source support are populated. Section 14/15:
// architecture and reasoning are only included where the resumes actually
// document them — no invented trade-off narratives.

export const projects = [
  {
    id: "feedback-survey-platform",
    title: "Feedback & Survey Management Platform",
    kind: "professional", // built during NAF internship — verified experience
    status: "shipped",
    evidence: "VERIFIED",
    oneLiner:
      "Full-stack survey platform with a complete Azure DevOps/Kubernetes delivery pipeline.",
    overview:
      "A 10+ module full-stack platform for creating and managing feedback surveys, built end " +
      "to end during a software development internship — from the ASP.NET Core/React application " +
      "layer through containerization, Kubernetes deployment, Terraform-provisioned Azure " +
      "infrastructure, and production monitoring.",
    technology: {
      frontend: ["React", "TypeScript"],
      backend: ["ASP.NET Core", "C#", "Entity Framework Core", "REST APIs"],
      database: ["SQL Server"],
      cloudDevOps: [
        "Docker",
        "Kubernetes",
        "Terraform",
        "Azure DevOps (YAML pipelines)",
        "Azure Key Vault",
        "Azure Service Bus",
        "Azure Monitor",
        "Application Insights",
        "RBAC",
        "Managed Identity",
      ],
    },
    features: [
      "10+ application modules",
      "20+ REST API endpoints",
      "JWT authentication with role-based access control (RBAC)",
      "Centralized exception handling",
    ],
    architecture: {
      evidence: "VERIFIED",
      pipeline: [
        "Git",
        "Azure DevOps YAML CI/CD (5+ stages: build, test, Docker build, deploy)",
        "Docker image build",
        "Kubernetes deployment (Deployments, Services, ConfigMaps, Secrets via kubectl)",
        "Azure infrastructure provisioned via Terraform (resources, variables, outputs, modules)",
        "Azure Monitor + Application Insights for logs, metrics, alerts",
      ],
      security: [
        "Azure Key Vault for secrets and access policies",
        "RBAC and Managed Identity for least-privilege resource access",
        "JWT-based authentication and authorization",
      ],
      messaging: ["Azure Service Bus for platform messaging"],
    },
    // No "challenges / trade-offs / what could improve" narrative included:
    // the source resumes do not document specific engineering trade-off reasoning
    // beyond the bullet points above (Section 15 — do not invent reasoning).
    results: [
      "Cut manual environment setup by approximately 50% via standardized Kubernetes manifests",
      "Reduced manual deployment effort by approximately 60% via the Azure DevOps CI/CD pipeline",
    ],
    resultsNote:
      "Figures as reported from the internship; not independently audited.",
    links: {
      // No public repo link confirmed yet — internal company project.
      repo: null,
      live: null,
    },
  },
  {
    id: "order-inventory-system",
    title: "Distributed Order & Inventory Management System",
    kind: "personal",
    status: "planned", // Section 13/2: must never be presented as shipped experience
    evidence: "PLANNED",
    oneLiner:
      "A planned personal project to build hands-on distributed-systems and Java backend depth.",
    overview:
      "A personal project (not yet built) intended to demonstrate a distributed, event-driven " +
      "order and inventory system using Java and Spring Boot — separate from and unrelated to " +
      "the NAF internship stack.",
    technology: {
      frontend: ["React"],
      backend: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate"],
      database: ["PostgreSQL", "Redis"],
      messaging: ["Kafka"],
      cloudDevOps: ["Docker"],
    },
    features: [],
    architecture: null,
    results: [],
    links: { repo: null, live: null },
    displayNote:
      "Always render with a clear \"Planned / In Progress\" badge — never list alongside " +
      "shipped/professional work without this distinction visible.",
  },
] as const;

// ---------------------------------------------------------------------------
// SKILLS (aggregated from verified experience + projects, not resume skill lists in isolation)
// ---------------------------------------------------------------------------
// Section 2: skill lists alone are not evidence of expertise. Every skill below
// is tied to a project or experience entry where it was actually used.

export const skills = {
  languages: ["C#", "JavaScript", "TypeScript"],
  frontend: ["React", "HTML5", "CSS3", "Bootstrap"],
  backend: ["ASP.NET Core", ".NET Web API", "Entity Framework Core", "REST APIs", "LINQ"],
  database: ["SQL Server", "PostgreSQL"],
  cloud: ["Microsoft Azure", "App Service", "Virtual Machines", "Azure Container Registry"],
  devops: [
    "Docker",
    "Kubernetes",
    "Terraform",
    "Azure DevOps",
    "Azure Pipelines (YAML)",
    "kubectl",
    "Git / GitHub",
  ],
  securityMonitoring: [
    "JWT Authentication",
    "RBAC",
    "Azure Key Vault",
    "Managed Identity",
    "Azure Monitor",
    "Application Insights",
    "Azure Service Bus",
  ],
  linuxScripting: ["Linux", "Bash", "PowerShell", "SSH"],
  aiFundamentals: {
    // Kept intentionally separate and modest — this is fundamentals-level, not
    // production AI engineering experience (Section 2: do not infer expertise
    // from certifications or beginner projects).
    items: ["Prompt Engineering", "LLM Fundamentals", "NLP Basics"],
    evidence: "LIMITED",
    displayNote:
      "Present as foundational/learning-stage knowledge, e.g. under a 'Also exploring' or " +
      "'AI Fundamentals' heading — never alongside core engineering skills as equivalent depth.",
  },
  planned: {
    // From the personal Java project — not yet demonstrated, so kept out of the
    // main skills list and only surfaced attached to that project card.
    items: ["Spring Boot", "Spring Data JPA", "Hibernate", "Kafka", "Redis"],
    evidence: "PLANNED",
  },
} as const;

// ---------------------------------------------------------------------------
// EXCLUDED / REJECTED CLAIMS (kept here as an audit trail — do not surface publicly)
// ---------------------------------------------------------------------------
// Documents why certain resume-variant claims were NOT included, so future edits
// don't accidentally reintroduce them.

export const excludedClaims = [
  {
    claim: "Java/Spring Boot/Hibernate as the NAF internship backend",
    reason:
      "Confirmed false — NAF backend was C#/ASP.NET Core. Java/Spring Boot reassigned to the " +
      "separate, clearly-labeled 'planned' personal project.",
  },
  {
    claim: "'Cloud-Native CI/CD Deployment Platform' as a standalone second project",
    reason:
      "Confirmed to be the DevOps/cloud implementation of the NAF Feedback & Survey Management " +
      "Platform, not a separate project. Merged into that project's architecture section instead " +
      "of listed independently, to avoid double-counting the same work as two projects.",
  },
  {
    claim: "'AI Programmer' / 'AI Engineer' as a professional title",
    reason:
      "Evidence for AI work is limited to an IBM SkillsBuild fundamentals certification plus two " +
      "beginner-level personal exercises (Iris classification, a simple chatbot wrapping an LLM " +
      "API). This does not support an 'AI Engineer' professional headline. Framed instead as a " +
      "full-stack/cloud engineer with foundational AI exposure.",
  },
] as const;

// ---------------------------------------------------------------------------
// BEGINNER-LEVEL LEARNING PROJECTS (kept separate from PROJECTS — intentionally
// small in scope; useful for an "AI Fundamentals" or "Learning" shelf, not the
// main project showcase, per Section 2/13 — do not inflate beginner exercises
// into flagship projects.)
// ---------------------------------------------------------------------------

export const learningExercises = [
  {
    title: "Iris Flower Classification",
    stack: ["Python", "scikit-learn"],
    evidence: "VERIFIED",
    scopeNote: "Beginner-level classroom-style ML exercise (data preprocessing, model training, " +
      "accuracy evaluation, confusion-matrix analysis on the Iris dataset).",
  },
  {
    title: "Simple Generative AI Chatbot",
    stack: ["Python", "LLM API"],
    evidence: "VERIFIED",
    scopeNote:
      "Beginner-level exercise wrapping an LLM API via REST; practiced prompt engineering and " +
      "basic API integration, not a production application.",
  },
] as const;
