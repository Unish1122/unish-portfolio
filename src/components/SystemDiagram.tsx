import styles from "./SystemDiagram.module.css";

export default function SystemDiagram({
  pipeline,
  security,
  messaging,
}: {
  pipeline: readonly string[];
  security?: readonly string[];
  messaging?: readonly string[];
}) {
  return (
    <div className={styles.wrap}>
      <div className={styles.flowScroll}>
        <div className={styles.flow}>
          {pipeline.map((step, i) => (
            <div className={styles.stageWrap} key={step}>
              <div className={styles.stage}>
                <span className={styles.stageIndex}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.stageLabel}>{step}</span>
              </div>
              {i < pipeline.length - 1 && (
                <div className={styles.arrow} aria-hidden="true">
                  <svg viewBox="0 0 40 12" width="40" height="12">
                    <line x1="0" y1="6" x2="32" y2="6" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M28 1 L36 6 L28 11" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {(security?.length || messaging?.length) && (
        <div className={styles.layers}>
          {security && security.length > 0 && (
            <div className={styles.layer}>
              <span className={styles.layerLabel}>Security layer</span>
              <ul className={styles.layerList}>
                {security.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          {messaging && messaging.length > 0 && (
            <div className={styles.layer}>
              <span className={styles.layerLabel}>Messaging layer</span>
              <ul className={styles.layerList}>
                {messaging.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
