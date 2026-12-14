import styles from "./Products.module.css";
import SectionHead from "@/components/ui/SectionHead";
import ProductCard from "@/components/product/ProductCard";
import { products, site } from "@/lib/site";

export default function Products() {
  return (
    <section className="section" id="products">
      <div className="wrap">
        <SectionHead title="Choose your pack" text="One oil, four sizes. Bigger packs cost less per bottle and last a family a full season." />
        <div className={styles.grid}>
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
        {site.showSampleNote && <p className={styles.note}>Prices, offers and delivery charges shown are samples until the final price list is set.</p>}
      </div>
    </section>
  );
}
