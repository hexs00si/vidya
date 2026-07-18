import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>
        Vidya<span className={styles.dot}>.</span>
      </span>
      <span className={styles.right}>Built with Vaani AI · Voice Agent Jam 4.0</span>
    </footer>
  );
}
