import styles from "./Pipeline.module.css";

const STAGES = [
  "IDEA",
  "INTELLIGENCE",
  "ARCHITECTURE",
  "ENGINEERING",
  "APPLICATION",
  "AI",
  "CLOUD",
  "DEVOPS",
  "PRODUCTION",
] as const;

/**
 * The build pipeline — this is not decoration. It is the literal sequence
 * this site (and this engineer's work) moves through, per the core
 * narrative: idea through to production. Order carries real information,
 * which is why it's rendered as labeled, numbered stages rather than a
 * generic ornamental strip.
 */
export default function Pipeline({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`${styles.pipeline} ${compact ? styles.compact : ""}`}
      role="img"
      aria-label={`Build pipeline: ${STAGES.join(" through ")}`}
    >
      <div className={styles.track}>
        <div className={styles.trackLine} />
        <div className={styles.pulse} aria-hidden="true" />
        {STAGES.map((stage, i) => (
          <div className={styles.node} key={stage}>
            <span className={styles.dot} style={{ animationDelay: `${i * 90}ms` }} />
            <span className={styles.label}>{stage}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
