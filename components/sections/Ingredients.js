import styles from "./Ingredients.module.css";
import SectionHead from "@/components/ui/SectionHead";
import IngredientArt from "@/components/art/IngredientArt";
import { ingredients } from "@/lib/site";
import { delay } from "@/lib/utils";

export default function Ingredients() {
  return (
    <section className={`section ${styles.section}`} id="ingredients">
      <div className="wrap">
        <SectionHead light title="Herbs you already trust" text="Ingredients used in desi homes for generations, blended into one easy oil." />
        <ul className={styles.grid}>
          {ingredients.map((g, i) => (
            <li key={g.name} data-reveal="zoom" style={delay(i * 90)}>
              <IngredientArt name={g.icon} className={styles.art} />
              <h3>{g.name}</h3>
              <p className={`ur ${styles.ur}`} lang="ur" dir="rtl">
                {g.ur}
              </p>
              <p>{g.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
