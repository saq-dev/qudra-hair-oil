"use client";
import { useEffect, useState } from "react";
import styles from "./FloatingWhatsApp.module.css";
import { WhatsAppIcon, Icon } from "./Icon";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";
import { cx, waLink } from "@/lib/utils";

const KEY = "qudra-wa-bubble";

// Neeche kone wala WhatsApp button. Click = seedha is number ki WhatsApp chat (DM) khulti hai.
// Kuch second baad aik chhota chat bubble bhi aata hai (aik dafa band kiya to dobara nahi aata).
export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const href = waLink(site.waGreeting);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {}
    // 7 second baad bubble aata hai, aur 12 second baad khud chala jata hai
    const show = setTimeout(() => setOpen(true), 7000);
    const hide = setTimeout(() => {
      setOpen(false);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
    }, 19000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  };

  return (
    <div className={styles.root}>
      <div className={cx(styles.bubble, open && styles.show)} inert={!open} role="status">
        <button type="button" className={styles.close} onClick={dismiss} aria-label="Close message">
          <Icon name="close" />
        </button>
        <div className={styles.who}>
          <LogoMark size={40} />
          <div>
            <b>{site.name}</b>
            <small>Order on WhatsApp</small>
          </div>
        </div>
        <p className={styles.msg}>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={styles.text}>Assalam o Alaikum! Want to order, or have a question? Message us on WhatsApp.</span>
        </p>
        <a className={styles.chat} href={href} target="_blank" rel="noopener noreferrer" onClick={dismiss}>
          <WhatsAppIcon /> Start chat
        </a>
      </div>

      <a className={styles.fab} href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" onClick={dismiss}>
        <WhatsAppIcon />
        <span className={styles.label}>Order on WhatsApp</span>
      </a>
    </div>
  );
}
