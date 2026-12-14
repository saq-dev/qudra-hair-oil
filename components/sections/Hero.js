import styles from "./Hero.module.css";
import Button, { WhatsAppButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import HeroArt from "@/components/art/HeroArt";
import { site } from "@/lib/site";
import { delay } from "@/lib/utils";

const chips = [
  ["leaf", "Herbal formula"],
  ["cash", "Cash on delivery"],
  ["truck", "Delivery all over Pakistan"],
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={`ur ${styles.ur} ${styles.in}`} lang="ur" dir="rtl">
            {site.urduTagline}
          </p>
          <h1 className={`${styles.title} ${styles.in}`} style={delay(100)}>
            Herbal hair oil for <em>strong, thick</em> and healthy hair
          </h1>
          <p className={`${styles.lead} ${styles.in}`} style={delay(220)}>
            Qudra blends amla, rosemary, kalonji and methi into pure coconut and almond oil. Massage it in two or three
            times a week for roots that hold and hair that shines.
          </p>
          <div className={`${styles.cta} ${styles.in}`} style={delay(340)}>
            <WhatsAppButton variant="gold">Order on WhatsApp</WhatsAppButton>
            <Button href="#products" variant="line">
              See prices
            </Button>
          </div>
          <ul className={styles.chips}>
            {chips.map(([icon, text], i) => (
              <li key={text} className={styles.in} style={delay(460 + i * 90)}>
                <Icon name={icon} /> {text}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.art}>
          <HeroArt />
        </div>
      </div>
      <svg className={styles.wave} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 48C240 8 480 0 720 24s480 56 720 16V80H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}
