import styles from "./SectionHead.module.css";
import { cx } from "@/lib/utils";

export default function SectionHead({ title, text, light }) {
  return (
    <div className={cx(styles.head, light && styles.light)}>
      <h2 data-reveal="">{title}</h2>
      {text && (
        <p data-reveal="" style={{ "--d": "120ms" }}>
          {text}
        </p>
      )}
    </div>
  );
}
