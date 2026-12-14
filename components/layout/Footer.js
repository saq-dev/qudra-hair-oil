import styles from "./Footer.module.css";
import { LogoMark } from "@/components/ui/Logo";
import { site } from "@/lib/site";
import { waLink } from "@/lib/utils";

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function Footer() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className={styles.brand}>
            <LogoMark size={44} /> {site.short}
          </p>
          <p className={`ur ${styles.ur}`} lang="ur" dir="rtl">
            {site.urduTagline}
          </p>
          <p className={styles.about}>Herbal hair oil made with amla, rosemary, kalonji and methi. Order on WhatsApp, pay cash on delivery.</p>
        </div>
        <div className={styles.col}>
          <h3>Shop</h3>
          <a href="#products">Products</a>
          <a href="#order">Order form</a>
          <a href="#how-to-use">How to use</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className={styles.col}>
          <h3>Contact</h3>
          <a href={waLink()} {...ext}>
            WhatsApp {site.phoneDisplay}
          </a>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {socials.map(([name, url]) => (
            <a key={name} href={url} {...ext}>
              {name}
            </a>
          ))}
        </div>
      </div>
      <p className={styles.copy}>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
