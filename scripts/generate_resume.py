"""
Generates the canonical resume PDF from the reconciled content model
(src/data/content.ts). This supersedes the four separate role-targeted
resumes — it reflects the single source of truth confirmed by Unish:
NAF internship = ASP.NET Core/C# + React + EF Core + SQL Server + the
full Docker/K8s/Terraform/Azure DevOps/Key Vault/Service Bus/Monitor/
RBAC/Managed Identity layer. Java/Spring Boot is NOT part of NAF —
it's the separate, clearly labeled in-progress personal project.
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.lib.enums import TA_LEFT

INK = colors.HexColor("#171b24")
MUTED = colors.HexColor("#5a6472")
SIGNAL = colors.HexColor("#3f6fd1")
LINE = colors.HexColor("#d9dde3")

styles = getSampleStyleSheet()

name_style = ParagraphStyle(
    "Name", parent=styles["Title"], fontName="Helvetica-Bold",
    fontSize=20, leading=22, textColor=INK, alignment=TA_LEFT, spaceAfter=1,
)
role_style = ParagraphStyle(
    "Role", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=11.5, leading=14, textColor=SIGNAL, spaceAfter=2,
)
contact_style = ParagraphStyle(
    "Contact", parent=styles["Normal"], fontName="Helvetica",
    fontSize=8.7, leading=12, textColor=MUTED,
)
section_style = ParagraphStyle(
    "Section", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=9, leading=11, textColor=INK, spaceBefore=6, spaceAfter=3,
    letterSpacing=0.6,
)
body_style = ParagraphStyle(
    "Body", parent=styles["Normal"], fontName="Helvetica",
    fontSize=8.8, leading=11.3, textColor=INK,
)
bullet_style = ParagraphStyle(
    "Bullet", parent=body_style, leftIndent=10, spaceAfter=1, bulletIndent=0,
)
subhead_style = ParagraphStyle(
    "Subhead", parent=styles["Normal"], fontName="Helvetica-Bold",
    fontSize=9.6, leading=13, textColor=INK,
)
subhead_dates_style = ParagraphStyle(
    "SubheadDates", parent=styles["Normal"], fontName="Helvetica-Oblique",
    fontSize=8.6, leading=12, textColor=MUTED, alignment=2,
)
company_style = ParagraphStyle(
    "Company", parent=styles["Normal"], fontName="Helvetica-Oblique",
    fontSize=8.8, leading=12, textColor=MUTED, spaceAfter=3,
)
chip_style = ParagraphStyle(
    "Chip", parent=styles["Normal"], fontName="Helvetica",
    fontSize=8.6, leading=12.5, textColor=INK,
)

doc = SimpleDocTemplate(
    "/home/claude/unish-portfolio/public/resume-unish-b.pdf",
    pagesize=letter,
    topMargin=0.4 * inch, bottomMargin=0.35 * inch,
    leftMargin=0.55 * inch, rightMargin=0.55 * inch,
    title="Unish B - Resume",
)

story = []

# ---- Header ----
story.append(Paragraph("Unish B", name_style))
story.append(Paragraph("AI Engineer &amp; Full-Stack Software Engineer", role_style))
story.append(Paragraph(
    "unishunish143@gmail.com &nbsp;·&nbsp; +91 8608911084 &nbsp;·&nbsp; "
    "Kanyakumari, TN &nbsp;·&nbsp; github.com/unish-b &nbsp;·&nbsp; linkedin.com/in/unish-b",
    contact_style
))
story.append(Spacer(1, 3))
story.append(HRFlowable(width="100%", thickness=1.1, color=LINE))

# ---- Summary ----
story.append(Paragraph("SUMMARY", section_style))
story.append(Paragraph(
    "B.E. Electronics &amp; Communication Engineering graduate with hands-on experience across "
    "the full stack — ASP.NET Core, React, SQL Server — and the cloud/DevOps layer that ships it: "
    "Docker, Kubernetes, Terraform, and Azure. Foundational exposure to AI/LLM concepts (IBM "
    "SkillsBuild certified) with beginner-level applied projects. Comfortable moving from API "
    "design through containerization, infrastructure-as-code, and CI/CD to production monitoring.",
    body_style
))

# ---- Core technologies ----
story.append(Paragraph("CORE TECHNOLOGIES", section_style))
tech_rows = [
    ["Languages", "C#, JavaScript, TypeScript, Python"],
    ["Frontend", "React, HTML5, CSS3, Bootstrap"],
    ["Backend", "ASP.NET Core, .NET Web API, Entity Framework Core, REST APIs, LINQ"],
    ["Database", "SQL Server, PostgreSQL"],
    ["Cloud", "Microsoft Azure, App Service, Virtual Machines, Azure Container Registry"],
    ["DevOps", "Docker, Kubernetes, Terraform, Azure DevOps (YAML Pipelines), kubectl, Git"],
    ["Security & Monitoring", "JWT, RBAC, Azure Key Vault, Managed Identity, Azure Monitor, "
                               "Application Insights, Azure Service Bus"],
    ["AI Fundamentals", "Prompt Engineering, LLM Fundamentals, NLP Basics (foundational level)"],
]
tech_table = Table(
    [[Paragraph(f"<b>{k}</b>", chip_style), Paragraph(v, chip_style)] for k, v in tech_rows],
    colWidths=[1.35 * inch, 5.35 * inch],
)
tech_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("TOPPADDING", (0, 0), (-1, -1), 0.8),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 0.8),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
]))
story.append(tech_table)

# ---- Experience ----
story.append(Paragraph("PROFESSIONAL EXPERIENCE", section_style))

story.append(Table(
    [[Paragraph("Software Development Intern", subhead_style),
      Paragraph("Jan 2026 – Apr 2026", subhead_dates_style)]],
    colWidths=[5 * inch, 1.7 * inch],
    style=TableStyle([("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)])
))
story.append(Paragraph("NAF Technologies Pvt Ltd — Chennai, TN", company_style))
naf_bullets = [
    "Developed a full-stack Feedback and Survey Management Platform with 10+ modules using "
    "ASP.NET Core, React, EF Core and SQL Server; implemented 20+ REST APIs with JWT "
    "authentication, RBAC and centralized exception handling.",
    "Wrote and maintained Kubernetes Deployment, Service, ConfigMap and Secret manifests, and "
    "used kubectl to deploy and troubleshoot containerized workloads, cutting manual environment "
    "setup by approximately 50%.",
    "Authored Terraform configurations (resources, variables, outputs, modules) and ran terraform "
    "init/plan/apply to provision Azure infrastructure repeatably.",
    "Built and edited Azure DevOps YAML CI/CD pipelines with 5+ stages (build, test, Docker "
    "build, deploy), reducing manual deployment effort by approximately 60%.",
    "Configured Azure Key Vault secrets/access policies and RBAC/Managed Identity role "
    "assignments; integrated Azure Service Bus for platform messaging.",
    "Set up Azure Monitor and Application Insights dashboards/alerts; managed Git workflows with "
    "10+ feature branches and pull requests.",
]
for b in naf_bullets:
    story.append(Paragraph(f"•  {b}", bullet_style))

story.append(Spacer(1, 3))
story.append(Table(
    [[Paragraph("Web Developer Intern", subhead_style),
      Paragraph("May 2025 – Oct 2025", subhead_dates_style)]],
    colWidths=[5 * inch, 1.7 * inch],
    style=TableStyle([("TOPPADDING", (0, 0), (-1, -1), 0), ("BOTTOMPADDING", (0, 0), (-1, -1), 0)])
))
story.append(Paragraph("Arcraft Infotech — Kochi, KL", company_style))
for b in [
    "Built responsive web interfaces using React, HTML5, CSS3 and Bootstrap, improving "
    "cross-device usability.",
    "Developed Django backend services with PostgreSQL, optimizing SQL queries while "
    "supporting testing, debugging and deployment.",
]:
    story.append(Paragraph(f"•  {b}", bullet_style))

# ---- Projects ----
story.append(Paragraph("PROJECTS", section_style))

story.append(Paragraph(
    "Feedback &amp; Survey Management Platform &nbsp;—&nbsp; "
    "<font color='#5a6472' size='8'>Shipped · Professional (NAF Technologies)</font>",
    subhead_style
))
story.append(Paragraph(
    "ASP.NET Core · React · SQL Server · EF Core · Docker · Kubernetes · Terraform · Azure DevOps",
    company_style
))
for b in [
    "End-to-end delivery pipeline: Git → Azure DevOps YAML CI/CD → Docker build → Azure Container "
    "Registry → Kubernetes deployment → Azure Monitor.",
    "Applied Key Vault, RBAC and Managed Identity for least-privilege secrets and identity "
    "management; integrated Service Bus for platform messaging.",
]:
    story.append(Paragraph(f"•  {b}", bullet_style))

story.append(Spacer(1, 2))
story.append(Paragraph(
    "Distributed Order &amp; Inventory Management System &nbsp;—&nbsp; "
    "<font color='#5a6472' size='8'>Personal Project · In Progress</font>",
    subhead_style
))
story.append(Paragraph(
    "Planned stack: Java · Spring Boot · Spring Data JPA · Hibernate · React · PostgreSQL · "
    "Redis · Kafka · Docker",
    company_style
))

# ---- Education & Certifications ----
story.append(Paragraph("EDUCATION", section_style))
story.append(Paragraph(
    "<b>B.E. in Electronics and Communication Engineering</b> — Stella Mary's College of "
    "Engineering, Kanyakumari (Anna University) &nbsp;·&nbsp; 2021 – 2025 &nbsp;·&nbsp; CGPA 7.5/10",
    body_style
))

story.append(Paragraph("CERTIFICATIONS", section_style))
story.append(Paragraph(
    "Artificial Intelligence Fundamentals — IBM SkillsBuild",
    body_style
))

doc.build(story)
print("done")
