import { Leaf, Sprig, Amla, Seeds } from "./Shapes";

const art = {
  amla: (
    <>
      <Leaf x={14} y={34} r={-40} s={0.5} />
      <Amla x={44} y={58} r={17} />
      <Amla x={66} y={50} r={14} />
    </>
  ),
  rosemary: (
    <>
      <Sprig x={42} y={86} r={-12} s={0.62} n={9} />
      <Sprig x={58} y={88} r={14} s={0.55} n={8} />
    </>
  ),
  kalonji: <Seeds x={50} y={52} n={22} spread={26} />,
  methi: <Seeds x={50} y={52} n={20} spread={26} color="#c48a2c" />,
  coconut: (
    <g transform="translate(50 52)">
      <circle r="26" fill="#7a4a24" />
      <circle r="20" fill="#fbf7ee" />
      <circle r="14" fill="#f3ecdc" />
      <path d="M-22-14l-4-4M18-18l4-4M24 6l5 2" stroke="#5a3418" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  almond: (
    <>
      {[[-14, 4, -30], [12, -4, 25], [0, 14, 80]].map(([dx, dy, r]) => (
        <g key={r} transform={`translate(${50 + dx} ${52 + dy}) rotate(${r})`}>
          <path d="M0-20C12-10 12 10 0 20C-12 10-12-10 0-20Z" fill="#c08a52" />
          <path d="M0-14V14M-4-8l4 3 4-3M-5 2l5 3 5-3" stroke="#8d5d30" strokeWidth="1.3" fill="none" />
        </g>
      ))}
    </>
  ),
};

export default function IngredientArt({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="48" fill="#f6efd9" />
      {art[name]}
    </svg>
  );
}
