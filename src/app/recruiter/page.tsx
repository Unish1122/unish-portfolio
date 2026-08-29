import Link from "next/link";
import styles from "./recruiter.module.css";
import {
  identity,
  experience,
  projects,
  skills,
  education,
  certifications,
} from "@/data/content";
import StatusBadge from "@/components/StatusBadge";

export const metadata = {
  title: "Unish B — Recruiter Overview",
  description: "Quick-scan resume overview: role, core tech, experience, and contact.",
};

const CORE_TECH = [
  ...skills.languages,
  ...skills.backend.slice(0, 3),
  ...skills.frontend.slice(0, 2),
  ...skills.database,
  ...skills.devops.slice(0, 5),
];

export default function RecruiterMode() {
  const shipped = projects.filter((p) => p.status === "shipped");
  const inProgress = projects.filter((p) => p.status !== "shipped");

  return (
    <main id="main" className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.topBarInner}>
          <span className={styles.modeLabel}>Recruiter Mode — quick scan</span>
          <Link href="/" className={styles.exitLink}>
            View full experience →
          </Link>
        </div>
      </div>

      <div className={styles.sheet}>
        {/* Identity block */}
        <header className={styles.header}>
          <div>
            <h1 className={styles.name}>{identity.name}</h1>
            <p className={styles.role}>{identity.headline}</p>
          </div>
          <div className={styles.contactBlock}>
            <a href={`mailto:${identity.email}`}>{identity.email}</a>
            <a href={`tel:${identity.phone.replace(/\s+/g, "")}`}>{identity.phone}</a>
            <span>{identity.location}</span>
            <a href={identity.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/unish-b
            </a>
            <a href={identity.github} target="_blank" rel="noopener noreferrer">
              github.com/unish-b
            </a>
          </div>
        </header>

        <div className={styles.actionRow}>
          <a href="/resume-unish-b.pdf" download className={styles.primaryAction}>
            Download resume (PDF)
          </a>
          <a href={`mailto:${identity.email}`} className={styles.secondaryAction}>
            Email directly
          </a>
        </div>

        {/* Summary */}
        <section className={styles.section} aria-labelledby="summary-heading">
          <h2 id="summary-heading" className={styles.sectionLabel}>
            Summary
          </h2>
          <p className={styles.summary}>{identity.summary.text}</p>
        </section>

        {/* Core tech */}
        <section className={styles.section} aria-labelledby="tech-heading">
          <h2 id="tech-heading" className={styles.sectionLabel}>
            Core technologies
          </h2>
          <div className={styles.chipRow}>
            {CORE_TECH.map((t) => (
              <span className={styles.chip} key={t}>
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Strongest project(s) */}
        <section className={styles.section} aria-labelledby="projects-heading">
          <h2 id="projects-heading" className={styles.sectionLabel}>
            Strongest project
          </h2>
          {shipped.map((p) => (
            <div className={styles.projectBlock} key={p.id}>
              <div className={styles.projectHead}>
                <h3 className={styles.projectTitle}>{p.title}</h3>
                <StatusBadge status="shipped" />
              </div>
              <p className={styles.projectOneLiner}>{p.oneLiner}</p>
              <p className={styles.projectResults}>{p.results?.join("  ·  ")}</p>
            </div>
          ))}

          {inProgress.length > 0 && (
            <div className={styles.inProgressNote}>
              <span className={styles.inProgressLabel}>Also building:</span>{" "}
              {inProgress.map((p) => (
                <span key={p.id}>
                  {p.title}{" "}
                  <span className={styles.inProgressTag}>(personal project, in progress)</span>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Experience */}
        <section className={styles.section} aria-labelledby="exp-heading">
          <h2 id="exp-heading" className={styles.sectionLabel}>
            Experience
          </h2>
          {experience.map((role) => (
            <div className={styles.expBlock} key={role.id}>
              <div className={styles.expHead}>
                <div>
                  <span className={styles.expRole}>{role.role}</span>
                  <span className={styles.expCompany}> · {role.company}</span>
                </div>
                <span className={styles.expDates}>{role.dates}</span>
              </div>
              <ul className={styles.expList}>
                {role.highlights.slice(0, 3).map((h) => (
                  <li key={h.text.slice(0, 20)}>{h.text}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Education & certifications */}
        <section className={styles.section} aria-labelledby="edu-heading">
          <h2 id="edu-heading" className={styles.sectionLabel}>
            Education &amp; certifications
          </h2>
          {education.map((ed) => (
            <p className={styles.eduLine} key={ed.degree}>
              {ed.degree} — {ed.institution} ({ed.years})
            </p>
          ))}
          {certifications.map((c) => (
            <p className={styles.eduLine} key={c.name}>
              {c.name} — {c.issuer}
            </p>
          ))}
        </section>
      </div>
    </main>
  );
}
