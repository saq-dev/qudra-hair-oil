import { Bottle, Leaf, Sprig, Amla, Seeds, Drop } from "./Shapes";
import a from "./Art.module.css";

export default function HeroArt() {
  return (
    <svg viewBox="0 0 540 540" role="img" aria-label="Qudra herbal hair oil bottles with amla, rosemary and kalonji">
      <defs>
        <radialGradient id="h-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#f6d27a" stopOpacity=".95" />
          <stop offset=".55" stopColor="#e0a526" stopOpacity=".5" />
          <stop offset="1" stopColor="#e0a526" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="h-plinth" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f2ead6" />
          <stop offset="1" stopColor="#cfc2a0" />
        </linearGradient>
      </defs>
      <circle className={a.glow} cx="290" cy="250" r="250" fill="url(#h-sun)" />
      <circle className={a.orbit} cx="290" cy="250" r="168" fill="none" stroke="#f3d681" strokeOpacity=".4" strokeWidth="1.5" strokeDasharray="2 10" />
      <Leaf x={70} y={250} r={-60} s={1.9} color="#3f7a35" className={a.sway} />
      <Leaf x={120} y={420} r={-100} s={1.6} color="#5f9a4a" className={a.swayR} />
      <Leaf x={470} y={420} r={-120} s={1.8} color="#3f7a35" className={a.sway} />
      <Leaf x={500} y={250} r={-130} s={1.4} color="#6aa653" className={a.swayR} />
      <Sprig x={150} y={430} r={-22} s={1.3} n={11} className={a.sprig} />
      <Sprig x={420} y={440} r={18} s={1.2} n={10} className={a.sprig} />
      <ellipse cx="290" cy="470" rx="220" ry="40" fill="url(#h-plinth)" />
      <path d="M70 470v18q0 40 220 40t220-40v-18q0 40-220 40T70 470Z" fill="#b9aa84" />
      <Bottle size="100 ml" x={110} y={214} s={0.72} className={a.floatSlow} />
      <Bottle size="200 ml" x={218} y={86} s={1.08} className={a.float} />
      <Amla x={128} y={478} r={22} />
      <Amla x={170} y={492} r={18} />
      <Amla x={440} y={484} r={20} />
      <Seeds x={372} y={492} n={16} spread={30} />
      <Seeds x={232} y={500} n={10} spread={18} color="#c9962f" />
      <Drop x={470} y={140} className={a.drip} />
      <Drop x={98} y={166} s={0.72} className={a.drip2} />
    </svg>
  );
}
