import styles from "./Button.module.css";
import { WhatsAppIcon } from "./Icon";
import { cx, waLink } from "@/lib/utils";

// Aik hi button sab jagah: variant = gold | wa | green | line
export default function Button({ href, variant = "gold", block, whatsapp, icon, children, className, ...rest }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={cx(styles.btn, styles[variant], block && styles.block, className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...rest}
    >
      {whatsapp && <WhatsAppIcon />}
      {icon}
      <span>{children}</span>
    </a>
  );
}

// WhatsApp par seedha chat kholne wala button (message pehle se likha hota hai)
export function WhatsAppButton({ message, variant = "wa", children = "Order on WhatsApp", ...rest }) {
  return (
    <Button href={waLink(message)} variant={variant} whatsapp {...rest}>
      {children}
    </Button>
  );
}
