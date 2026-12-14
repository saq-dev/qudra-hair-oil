import styles from "./Order.module.css";
import OrderForm from "@/components/product/OrderForm";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { delay, rs, waLink } from "@/lib/utils";

export default function Order() {
  const ticks = [
    ["cash", "Pay cash when the parcel arrives"],
    ["truck", `Delivery in ${site.deliveryDays}`],
    ["spark", `Free delivery on orders over ${rs(site.freeDeliveryFrom)}`],
  ];
  return (
    <section className={`section ${styles.section}`} id="order">
      <div className={`wrap ${styles.split}`}>
        <div className={styles.intro}>
          <h2 data-reveal="left">Order in one minute</h2>
          <p data-reveal="left" style={delay(100)}>
            Fill in your details and tap send. WhatsApp opens with your order already typed, so there is nothing to copy.
            We confirm your order and delivery time in the same chat.
          </p>
          <ul className={styles.ticks}>
            {ticks.map(([icon, text], i) => (
              <li key={text} data-reveal="left" style={delay(200 + i * 100)}>
                <Icon name={icon} /> {text}
              </li>
            ))}
          </ul>
          <p className={styles.call} data-reveal="left" style={delay(500)}>
            Prefer to chat? WhatsApp us at{" "}
            <a href={waLink()} target="_blank" rel="noopener noreferrer">
              {site.phoneDisplay}
            </a>
          </p>
        </div>
        <div data-reveal="right" style={delay(150)}>
          <OrderForm />
        </div>
      </div>
    </section>
  );
}
