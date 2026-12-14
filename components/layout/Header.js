"use client";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";
import { LogoMark } from "@/components/ui/Logo";
import { WhatsAppButton } from "@/components/ui/Button";
import { nav, site } from "@/lib/site";
import { cx } from "@/lib/utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Scroll par header chhota + shadow, aur jo section screen par hai uska link highlight
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 12);
        if (y < 300) setActive("");
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    nav.forEach(([href]) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  // Menu khula ho to Escape se band
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={cx(styles.header, scrolled && styles.scrolled)}>
      <div className={cx("wrap", styles.inner)}>
        <a href="#top" className={styles.logo} aria-label={`${site.name}, home`}>
          <LogoMark />
          <span>
            {site.short}
            <small>{site.tagline}</small>
          </span>
        </a>

        <nav id="main-nav" className={cx(styles.nav, open && styles.open)} aria-label="Main">
          {nav.map(([href, label], i) => (
            <a key={href} href={href} style={{ "--i": i }} className={active === href ? styles.active : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <WhatsAppButton variant="gold" className={styles.cta}>
          Order now
        </WhatsAppButton>

        <button type="button" className={styles.burger} aria-expanded={open} aria-controls="main-nav" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
