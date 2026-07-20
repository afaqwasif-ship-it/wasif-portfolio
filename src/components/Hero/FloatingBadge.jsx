import styles from "./Hero.module.css";

export default function FloatingBadge({
  icon,
  title,
  top,
  left,
  right,
  bottom,
}) {
  return (
    <div
      className={styles.floatingBadge}
      style={{ top, left, right, bottom }}
    >
      <div className={styles.badgeIcon}>{icon}</div>

      <span>{title}</span>
    </div>
  );
}