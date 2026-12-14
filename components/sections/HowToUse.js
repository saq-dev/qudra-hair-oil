import styles from "./HowToUse.module.css";
import SectionHead from "@/components/ui/SectionHead";
import { steps } from "@/lib/site";
import { delay } from "@/lib/utils";

export default function HowToUse() {
  return (
    <section className="section" id="how-to-use">
      <div className="wrap">
        <SectionHead
          title="How to use"
          text="Two or three times a week. Give it six to eight weeks of steady use."
        />
        <div className={styles.track} data-reveal="draw">
          <span className={styles.line} aria-hidden="true" />
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={styles.step}
                data-reveal=""
                style={delay(150 + i * 160)}
              >
                <span className={styles.num}>{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
