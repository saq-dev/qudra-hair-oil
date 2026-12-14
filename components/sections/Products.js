import styles from "./Products.module.css";
import SectionHead from "@/components/ui/SectionHead";
import ProductCard from "@/components/product/ProductCard";
import { products, site } from "@/lib/site";

export default function Products() {
  return (
    <section className="section" id="products">
      <div className="wrap">
        <SectionHead title="Our oil" text="One herbal hair oil, made to a single recipe. Cash on delivery all over Pakistan." />
        <div className={`${styles.grid} ${products.length === 1 ? styles.one : ""}`}>
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        {site.showSampleNote && <p className={styles.note}>Prices, offers and delivery charges shown are samples until the final price list is set.</p>}
      </div>
    </section>
  );
}
