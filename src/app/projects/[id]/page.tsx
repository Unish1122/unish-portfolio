import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/content";
import StatusBadge from "@/components/StatusBadge";
import styles from "./project.module.css";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `${project.title} — Unish B`,
    description: project.oneLiner,
  };
}

function formatLabel(key: string) {
  const map: Record<string, string> = {
    frontend: "Frontend",
    backend: "Backend",
    database: "Database",
    cloudDevOps: "Cloud & DevOps",
    messaging: "Messaging",
  };
  return map[key] ?? key;
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  const status = project.status === "shipped" ? "shipped" : "planned";
  const techGroups = Object.entries(project.technology).filter(
    ([, list]) => Array.isArray(list) && list.length > 0
  ) as [string, string[]][];

  return (
    <main id="main" className={styles.page}>
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <Link href="/#projects" className={styles.backLink}>
            ← All projects
          </Link>
        </div>
      </div>

      <article className={`container ${styles.article}`}>
        <header className={styles.header}>
          <StatusBadge status={status} />
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.oneLiner}>{project.oneLiner}</p>
        </header>

        {/* Overview */}
        <section className={styles.section} aria-labelledby="overview-heading">
          <h2 id="overview-heading" className={styles.sectionLabel}>
            Overview
          </h2>
          <p className={styles.prose}>{project.overview}</p>
        </section>

        {/* Technology */}
        {techGroups.length > 0 && (
          <section className={styles.section} aria-labelledby="tech-heading">
            <h2 id="tech-heading" className={styles.sectionLabel}>
              Technology
            </h2>
            <div className={styles.techGroups}>
              {techGroups.map(([group, items]) => (
                <div className={styles.techGroup} key={group}>
                  <span className={styles.techGroupLabel}>{formatLabel(group)}</span>
                  <div className={styles.chips}>
                    {items.map((t) => (
                      <span className={styles.chip} key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Features */}
        {project.features && project.features.length > 0 && (
          <section className={styles.section} aria-labelledby="features-heading">
            <h2 id="features-heading" className={styles.sectionLabel}>
              Features
            </h2>
            <ul className={styles.list}>
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Architecture */}
        {project.architecture && (
          <>
            <section className={styles.section} aria-labelledby="arch-heading">
              <h2 id="arch-heading" className={styles.sectionLabel}>
                Delivery pipeline
              </h2>
              <ol className={styles.pipeline}>
                {project.architecture.pipeline.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>

            {project.architecture.security && project.architecture.security.length > 0 && (
              <section className={styles.section} aria-labelledby="security-heading">
                <h2 id="security-heading" className={styles.sectionLabel}>
                  Security
                </h2>
                <ul className={styles.list}>
                  {project.architecture.security.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.architecture.messaging && project.architecture.messaging.length > 0 && (
              <section className={styles.section} aria-labelledby="messaging-heading">
                <h2 id="messaging-heading" className={styles.sectionLabel}>
                  Messaging
                </h2>
                <ul className={styles.list}>
                  {project.architecture.messaging.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </section>
            )}

            <section className={styles.section}>
              <Link href="/architecture" className={styles.archLink}>
                View full architecture diagram →
              </Link>
            </section>
          </>
        )}

        {/* Results */}
        {project.results && project.results.length > 0 && (
          <section className={styles.section} aria-labelledby="results-heading">
            <h2 id="results-heading" className={styles.sectionLabel}>
              Results
            </h2>
            <ul className={styles.resultsList}>
              {project.results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {"resultsNote" in project && project.resultsNote && (
              <p className={styles.note}>{project.resultsNote}</p>
            )}
          </section>
        )}

        {/* Planned-project note */}
        {"displayNote" in project && project.displayNote && (
          <section className={styles.section}>
            <div className={styles.plannedNotice}>
              <span className={styles.plannedNoticeLabel}>Status</span>
              <p>
                This project has not been built yet. It&apos;s listed here as a stated learning
                goal, not as completed work — check back for updates as it progresses.
              </p>
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
