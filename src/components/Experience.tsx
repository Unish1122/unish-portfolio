import Section from "./Section";
import styles from "./Experience.module.css";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Track record"
      title="Experience"
      intro="Professional roles, verified against source material."
    >
      <ol className={styles.list}>
        {experience.map((role) => (
          <li className={styles.item} key={role.id}>
            <div className={styles.meta}>
              <span className={styles.dates}>{role.dates}</span>
              <span className={styles.location}>{role.location}</span>
            </div>

            <div className={styles.body}>
              <h3 className={styles.role}>{role.role}</h3>
              <p className={styles.company}>{role.company}</p>

              <ul className={styles.highlights}>
                {role.highlights.map((h) => (
                  <li key={h.text.slice(0, 24)}>{h.text}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
