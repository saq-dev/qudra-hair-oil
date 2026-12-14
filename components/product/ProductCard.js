import styles from "./ProductCard.module.css";
import ProductArt from "@/components/art/ProductArt";
import { WhatsAppButton } from "@/components/ui/Button";
import { discount, productMessage, rs } from "@/lib/utils";

export default function ProductCard({ product: p, index = 0 }) {
  return (
    <article className={styles.card} data-reveal="" style={{ "--d": `${index * 110}ms` }}>
      <div className={styles.pic}>
        {p.tag && <span className={styles.tag}>{p.tag}</span>}
        {p.was && <span className={styles.off}>−{discount(p)}%</span>}
        <ProductArt className={styles.art} count={p.count} size={p.size} />
      </div>
      <div className={styles.body}>
        <h3>{p.name}</h3>
        <p className={styles.size}>{p.size}</p>
        <p className={styles.price}>
          <b>{rs(p.price)}</b> {p.was && <s>{rs(p.was)}</s>}
          {p.count > 1 && <span className={styles.per}>{rs(p.price / p.count)} per bottle</span>}
        </p>
        <WhatsAppButton message={productMessage(p)} block className={styles.btn}>
          Order on WhatsApp
        </WhatsAppButton>
      </div>
    </article>
  );
}
