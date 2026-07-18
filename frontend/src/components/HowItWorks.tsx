import styles from "./HowItWorks.module.css";

const steps = [
  {
    num: "01",
    title: "Enter your number",
    desc: "No app, no login needed. Type your number above and hit call.",
  },
  {
    num: "02",
    title: "Vidya calls you",
    desc: "Within seconds your phone rings. Pick up and ask your doubt naturally in any language.",
  },
  {
    num: "03",
    title: "Get clarity",
    desc: "Vidya explains from basics, checks if you understood, and keeps going until your doubt is resolved.",
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>How it works</p>
        <h2 className={styles.heading}>Three steps to your answer</h2>

        <div className={styles.grid}>
          {steps.map((step, i) => (
            <div key={step.num} className={`${styles.step} ${i < steps.length - 1 ? styles.stepArrow : ""}`}>
              <span className={styles.num}>{step.num}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
