import Link from "next/link";
import Section from "./Section";
import StatusBadge from "./StatusBadge";
import styles from "./Projects.module.css";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Evidence"
      title="Projects"
      intro="What was actually built, how it was shipped, and what's still in progress."
    >
      <div className={styles.grid}>
        {projects.map((p) => {
          const status = p.status === "shipped" ? "shipped" : "planned";
          const techGroups = Object.entries(p.technology).filter(
            ([, list]) => Array.isArray(list) && list.length > 0
          ) as [string, string[]][];

          return (
            <article className={styles.card} key={p.id}>
              <header className={styles.cardHead}>
                <StatusBadge status={status} />
                <h3 className={styles.cardTitle}>{p.title}</h3>
                <p className={styles.cardOneLiner}>{p.oneLiner}</p>
              </header>

              <p className={styles.overview}>{p.overview}</p>

              {techGroups.length > 0 && (
                <div className={styles.techGroups}>
                  {techGroups.map(([group, items]) => (
                    <div className={styles.techGroup} key={group}>
                      <span className={styles.techGroupLabel}>{formatLabel(group)}</span>
                      <div className={styles.techChips}>
                        {items.map((t) => (
                          <span className={styles.chip} key={t}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {p.features && p.features.length > 0 && (
                <ul className={styles.featureList}>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              )}

              {p.architecture && (
                <div className={styles.archBlock}>
                  <span className={styles.techGroupLabel}>Delivery pipeline</span>
                  <ol className={styles.archPipeline}>
                    {p.architecture.pipeline.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              {p.results && p.results.length > 0 && (
                <div className={styles.results}>
                  {p.results.map((r) => (
                    <p className={styles.resultLine} key={r}>
                      {r}
                    </p>
                  ))}
                  {"resultsNote" in p && p.resultsNote && (
                    <p className={styles.resultsNote}>{p.resultsNote}</p>
                  )}
                </div>
              )}
              <Link href={`/projects/${p.id}`} className={styles.detailLink}>
                View full breakdown →
              </Link>
            </article>
          );
        })}
      </div>
    </Section>
  );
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
