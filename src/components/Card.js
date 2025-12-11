import styles from "./Card.module.css";

export default function Card({ icon, title, children, highlight = false }) {
  return (
    <div className={`${styles.card} ${highlight ? styles.highlight : ""}`}>
      {icon && <span className={styles.icon}>{icon}</span>}
      {title && <h3 className={styles.title}>{title}</h3>}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
