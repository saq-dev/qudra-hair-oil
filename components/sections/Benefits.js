import styles from "./Benefits.module.css";
import { Icon } from "@/components/ui/Icon";
import { Leaf, Sprig } from "@/components/art/Shapes";
import { benefits } from "@/lib/site";
import { delay } from "@/lib/utils";

export default function Benefits() {
  return (
    <section className={`section ${styles.section}`} id="benefits">
      <div className={`wrap ${styles.split}`}>
        <div className={styles.intro}>
          <h2 data-reveal="left">What regular oiling does for your hair</h2>
          <p data-reveal="left" style={delay(120)}>
            Our grandmothers were right. A weekly champi with the right herbs feeds the scalp, protects the lengths and
            brings back softness that shampoo alone strips away.
          </p>
          <svg className={styles.art} viewBox="0 0 300 220" aria-hidden="true" data-reveal="zoom" style={delay(200)}>
            <Leaf x={20} y={170} r={-35} s={1.3} />
            <Leaf x={290} y={180} r={-150} s={1.1} color="#6aa653" />
            <Sprig x={240} y={210} r={10} s={1} n={10} />
            <g className={styles.bob}>
              <path d="M150 20S96 90 96 128a54 54 0 0 0 108 0c0-38-54-108-54-108Z" fill="#e9a640" />
              <path d="M150 20S96 90 96 128a54 54 0 0 0 54 54V20Z" fill="#c7781f" />
              <path className={styles.shine} d="M122 130a28 28 0 0 0 22 28" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" fill="none" />
            </g>
          </svg>
        </div>
        <ul className={styles.list}>
          {benefits.map((b, i) => (
            <li key={b.title} data-reveal="" style={delay((i % 2) * 120 + Math.floor(i / 2) * 80)}>
              <Icon name={b.icon} className={styles.icon} />
              <div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
