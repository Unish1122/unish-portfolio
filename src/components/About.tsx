import Section from "./Section";
import styles from "./About.module.css";
import { identity, education, certifications } from "@/data/content";

export default function About() {
  return (
    <Section id="about" eyebrow="Summary" title="About">
      <div className={styles.grid}>
        <p className={styles.summary}>{identity.summary.text}</p>

        <div className={styles.facts}>
          <div className={styles.factBlock}>
            <span className={styles.factLabel}>Location</span>
            <span className={styles.factValue}>{identity.location}</span>
          </div>

          {education.map((ed) => (
            <div className={styles.factBlock} key={ed.degree}>
              <span className={styles.factLabel}>Education</span>
              <span className={styles.factValue}>{ed.degree}</span>
              <span className={styles.factSub}>
                {ed.institution} · {ed.years}
              </span>
            </div>
          ))}

          {certifications.length > 0 && (
            <div className={styles.factBlock}>
              <span className={styles.factLabel}>Certification</span>
              {certifications.map((c) => (
                <span className={styles.factValue} key={c.name}>
                  {c.name} — {c.issuer}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
