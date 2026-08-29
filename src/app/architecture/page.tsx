import Link from "next/link";
import { projects } from "@/data/content";
import SystemDiagram from "@/components/SystemDiagram";
import styles from "./architecture.module.css";

export const metadata = {
  title: "Architecture — Unish B",
  description: "System architecture behind the Feedback & Survey Management Platform.",
};

export default function ArchitecturePage() {
  const documented = projects.filter((p) => p.architecture);
  const undocumented = projects.filter((p) => !p.architecture);

  return (
    <main id="main" className={styles.page}>
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <Link href="/#projects" className={styles.backLink}>
            ← All projects
          </Link>
        </div>
      </div>

      <div className="container">
        <header className={styles.header}>
          <span className="eyebrow">System thinking</span>
          <h1 className={styles.title}>Architecture</h1>
          <p className={styles.intro}>
            This is diagrammed only where real architecture exists in the source project — not
            added because it would look technically impressive.
          </p>
        </header>

        {documented.map((p) => (
          <section className={styles.projectSection} key={p.id}>
            <div className={styles.projectHead}>
              <h2 className={styles.projectTitle}>{p.title}</h2>
              <Link href={`/projects/${p.id}`} className={styles.projectLink}>
                Project details →
              </Link>
            </div>

            <SystemDiagram
              pipeline={p.architecture!.pipeline}
              security={p.architecture!.security}
              messaging={p.architecture!.messaging}
            />
          </section>
        ))}

        {undocumented.length > 0 && (
          <section className={styles.notDocumented}>
            <span className={styles.notDocumentedLabel}>Not yet diagrammed</span>
            <p>
              {undocumented.map((p) => p.title).join(", ")} —{" "}
              {undocumented.length === 1 ? "this project is" : "these projects are"} still in
              progress, so there&apos;s no built architecture to document yet.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
