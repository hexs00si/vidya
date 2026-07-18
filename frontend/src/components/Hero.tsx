import CallCard from "./CallCard";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.eyebrow}>
          <span className={styles.pulse} />
          Live voice agent · Hindi &amp; English
        </div>

        <h1 className={styles.heading}>
          Your UPSC doubts,{" "}
          <em className={styles.accent}>answered instantly</em>
        </h1>

        <p className={styles.sub}>
          Enter your number and Vidya calls you back in seconds — a voice AI
          study buddy that explains History &amp; Geography in Hinglish, the way
          a senior student would.
        </p>

        <CallCard />
      </div>
    </section>
  );
}
