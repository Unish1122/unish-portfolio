import Link from "next/link";
import styles from "./Header.module.css";
import { identity } from "@/data/content";
import { NAV_LINKS } from "@/data/nav";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.mark} aria-label="Unish B — home">
          <span className={styles.markGlyph}>UB</span>
          <span className={styles.markText}>unish&nbsp;b</span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href={identity.github}
            className={styles.iconLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <Link href="/recruiter" className={styles.recruiterLink}>
            Recruiter mode
          </Link>
          <a href="#contact" className={styles.cta}>
            Resume &amp; Contact
          </a>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
