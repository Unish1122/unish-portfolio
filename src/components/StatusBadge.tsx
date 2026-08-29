import styles from "./StatusBadge.module.css";

type Status = "shipped" | "planned";

const COPY: Record<Status, string> = {
  shipped: "Shipped · Professional",
  planned: "Personal Project · In Progress",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <span className={styles.dot} aria-hidden="true" />
      {COPY[status]}
    </span>
  );
}
