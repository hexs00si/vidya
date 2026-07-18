import styles from "./Features.module.css";

const features = [
  {
    icon: "🎙️",
    title: "Speaks your language",
    desc: "Hinglish by default — Hindi, English, or mixed. Vidya switches instantly based on how you speak, never asking you to repeat.",
  },
  {
    icon: "📚",
    title: "Grounded in NCERT",
    desc: "Answers come directly from Class 10 NCERT History and Geography — the exact books that form the UPSC Prelims foundation.",
  },
  {
    icon: "🧑‍🏫",
    title: "Expert when needed",
    desc: "If Vidya can't solve your doubt, she transfers you to a live subject matter expert — with full context, no repetition.",
  },
];

export default function Features() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {features.map((f) => (
          <div key={f.title} className={styles.card}>
            <div className={styles.iconWrap} aria-hidden="true">
              {f.icon}
            </div>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
