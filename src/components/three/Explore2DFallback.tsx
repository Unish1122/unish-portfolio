import styles from "./Explore2DFallback.module.css";
import Pipeline from "@/components/Pipeline";
import { PIPELINE_STAGES } from "@/data/pipelineStages";

export default function Explore2DFallback({ reason }: { reason: string }) {
  return (
    <div className={styles.wrap}>
      <p className={styles.reason}>{reason}</p>
      <Pipeline />
      <div className={styles.stages}>
        {PIPELINE_STAGES.map((s) => (
          <div className={styles.stage} key={s.key}>
            {s.phase && (
              <span className={styles.stagePhase}>{s.phase}</span>
            )}
            <span className={styles.stageTitle}>{s.title}</span>
            <p className={styles.stageBlurb}>{s.blurb}</p>
            {s.chips.length > 0 && (
              <div className={styles.chips}>
                {s.chips.map((c) => (
                  <span className={styles.chip} key={c}>
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
