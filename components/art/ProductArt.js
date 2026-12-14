import { Bottle, Leaf } from "./Shapes";

const layouts = {
  small: [{ x: 70, y: 70, s: 0.78 }],
  1: [{ x: 50, y: 20, s: 0.95 }],
  2: [{ x: 10, y: 48, s: 0.82 }, { x: 116, y: 30, s: 0.88 }],
  3: [{ x: -6, y: 70, s: 0.74 }, { x: 150, y: 70, s: 0.74 }, { x: 66, y: 28, s: 0.86 }],
};

// Product card ki tasveer: 1, 2 ya 3 bottles
export default function ProductArt({ count = 1, size, className }) {
  const one = size.includes("×") ? size.split("×")[1].trim() : size;
  const key = count === 1 && one.startsWith("100") ? "small" : count;
  return (
    <svg className={className} viewBox="0 0 300 360" role="img" aria-label={`Qudra herbal hair oil, ${size}`}>
      <Leaf x={8} y={300} r={-30} s={0.9} />
      <Leaf x={300} y={296} r={-150} s={0.8} color="#6a9c55" />
      {layouts[key].map((b, i) => (
        <Bottle key={i} size={one} {...b} />
      ))}
    </svg>
  );
}
