import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <span className={styles.logo}>
          Vidya<span className={styles.dot}>.</span>
        </span>
        <span className={styles.powered}>Powered by Vaani AI</span>
      </div>
    </nav>
  );
}
