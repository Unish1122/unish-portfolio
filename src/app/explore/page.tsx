import Link from "next/link";
import Experience3D from "@/components/three/Experience3D";
import styles from "./explore.module.css";

export const metadata = {
  title: "3D Experience — Unish B",
  description: "The build pipeline, from idea to production, as a spatial journey.",
};

export default function ExplorePage() {
  return (
    <main id="main" className={styles.page}>
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <Link href="/" className={styles.backLink}>
            ← Unish B
          </Link>
          <span className={styles.hint}>Scroll, swipe, or use ← → to move through the pipeline</span>
        </div>
      </div>
      <Experience3D />
    </main>
  );
}
