import Section from "./Section";
import styles from "./Skills.module.css";
import { skills, learningExercises } from "@/data/content";

const CORE_GROUPS: { label: string; items: readonly string[] }[] = [
  { label: "Languages", items: skills.languages },
  { label: "Frontend", items: skills.frontend },
  { label: "Backend", items: skills.backend },
  { label: "Database", items: skills.database },
  { label: "Cloud", items: skills.cloud },
  { label: "DevOps & Infra", items: skills.devops },
  { label: "Security & Monitoring", items: skills.securityMonitoring },
  { label: "Linux & Scripting", items: skills.linuxScripting },
];

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolkit"
      title="Skills"
      intro="Grouped by where each skill was actually applied — not a keyword list."
    >
      <div className={styles.coreGrid}>
        {CORE_GROUPS.map((g) => (
          <div className={styles.group} key={g.label}>
            <span className={styles.groupLabel}>{g.label}</span>
            <div className={styles.chips}>
              {g.items.map((item) => (
                <span className={styles.chip} key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.divider} />

      <div className={styles.secondaryGrid}>
        <div className={styles.secondaryBlock}>
          <span className={styles.secondaryLabel}>AI fundamentals</span>
          <p className={styles.secondaryNote}>
            Foundational, not production-depth — an IBM SkillsBuild certification plus
            beginner-level applied exercises.
          </p>
          <div className={styles.chips}>
            {skills.aiFundamentals.items.map((item) => (
              <span className={`${styles.chip} ${styles.chipAmber}`} key={item}>
                {item}
              </span>
            ))}
          </div>
          <ul className={styles.exerciseList}>
            {learningExercises.map((ex) => (
              <li key={ex.title}>
                <span className={styles.exerciseTitle}>{ex.title}</span>
                <span className={styles.exerciseStack}>{ex.stack.join(" · ")}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.secondaryBlock}>
          <span className={styles.secondaryLabel}>Building toward</span>
          <p className={styles.secondaryNote}>
            Not yet demonstrated — being learned through the in-progress Order &amp; Inventory
            project.
          </p>
          <div className={styles.chips}>
            {skills.planned.items.map((item) => (
              <span className={`${styles.chip} ${styles.chipMuted}`} key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
