import styles from "./Contact.module.css";
import { identity } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className="container">
        <div className={styles.head}>
          <span className="eyebrow">Contact</span>
          <h2 id="contact-heading" className={styles.title}>
            Let&apos;s build something.
          </h2>
          <p className={styles.intro}>
            Open to Entry-Level DevOps, .NET/Java Full-Stack, and AI Programmer roles.
          </p>
        </div>

        <div className={styles.grid}>
          <a href={`mailto:${identity.email}`} className={styles.contactCard}>
            <span className={styles.contactLabel}>Email</span>
            <span className={styles.contactValue}>{identity.email}</span>
          </a>
          <a href={`tel:${identity.phone.replace(/\s+/g, "")}`} className={styles.contactCard}>
            <span className={styles.contactLabel}>Phone</span>
            <span className={styles.contactValue}>{identity.phone}</span>
          </a>
          <a
            href={identity.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactCard}
          >
            <span className={styles.contactLabel}>LinkedIn</span>
            <span className={styles.contactValue}>linkedin.com/in/unish-b</span>
          </a>
          <a
            href={identity.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.contactCard}
          >
            <span className={styles.contactLabel}>GitHub</span>
            <span className={styles.contactValue}>github.com/unish-b</span>
          </a>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <span>© {new Date().getFullYear()} Unish B.</span>
          <span className={styles.footerNote}>{identity.location}</span>
        </div>
      </footer>
    </section>
  );
}
