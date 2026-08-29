import Link from "next/link";
import styles from "./Hero.module.css";
import Pipeline from "./Pipeline";
import { identity } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className={styles.hero} aria-label="Introduction">
      <div className={`container ${styles.inner}`}>
        <p className={styles.eyebrow}>
          <span className="eyebrow">Software · Intelligence · Cloud</span>
        </p>

        <h1 className={styles.headline}>
          {identity.headline.split(" & ").map((part, i, arr) => (
            <span key={part} className={styles.headlineLine}>
              {part}
              {i < arr.length - 1 && <span className={styles.amp}> &amp; </span>}
            </span>
          ))}
        </h1>

        <p className={styles.tagline}>{identity.tagline}</p>

        <div className={styles.actions}>
          <a href="#projects" className={styles.primaryCta}>
            View work
          </a>
          <Link href="/explore" className={styles.secondaryCta}>
            Explore in 3D
          </Link>
          <a href="#contact" className={styles.secondaryCta}>
            Get resume
          </a>
        </div>
      </div>

      <div className={styles.pipelineWrap}>
        <div className="container">
          <p className={styles.pipelineCaption}>
            How this site — and this engineer — builds software
          </p>
          <Pipeline />
        </div>
      </div>
    </section>
  );
}
