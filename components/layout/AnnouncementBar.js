import styles from "./AnnouncementBar.module.css";
import { announcements } from "@/lib/site";

// Upar chalti hui patti (marquee). Content do dafa hai taa ke loop seamless ho.
export default function AnnouncementBar() {
  const items = [...announcements, ...announcements];
  return (
    <div className={styles.bar} id="top">
      <div className={styles.track}>
        {[0, 1].map((g) => (
          <div className={styles.group} key={g} aria-hidden={g === 1 || undefined}>
            {items.map((t, i) => (
              <span key={i}>{t}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
