// Chhote SVG hisse jo bottle, hero aur ingredients mein istemal hote hain.
// className sirf andar wale <g> par lagti hai, taa ke CSS animation position ko na bigaaRe.

export function Bottle({ size, x = 0, y = 0, s = 1, className }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={className}>
        <use href="#q-bottle" width="200" height="360" />
        <text x="100" y="294" textAnchor="middle" fontSize="13" fill="#8a5a12" style={{ fontFamily: "var(--font-body), sans-serif", fontWeight: 700 }}>
          {size}
        </text>
      </g>
    </g>
  );
}

export function Leaf({ x = 0, y = 0, r = 0, s = 1, color = "#4f8a3c", className }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g className={className}>
        <use href="#q-leaf" x="0" y="-30" width="84" height="60" color={color} />
      </g>
    </g>
  );
}

export function Sprig({ x = 0, y = 0, r = 0, s = 1, n = 9, className }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g className={className}>
        <path d={`M0 0Q4 ${-n * 7} 0 ${-n * 13}`} stroke="#5b6b3a" strokeWidth="2.4" fill="none" />
        {Array.from({ length: n }, (_, i) => (
          <ellipse
            key={i}
            cx={i % 2 ? 10 : -10}
            cy={-10 - i * 12}
            rx="10"
            ry="2.8"
            fill={i % 3 ? "#5f8f52" : "#4c7a43"}
            transform={`rotate(${i % 2 ? -28 : 28} ${i % 2 ? 1 : -1} ${-10 - i * 12})`}
          />
        ))}
      </g>
    </g>
  );
}

export function Amla({ x = 0, y = 0, r = 16 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="url(#q-amla)" />
      <path d={`M0 ${-r}Q${r * 0.45} 0 0 ${r}M0 ${-r}Q${-r * 0.45} 0 0 ${r}`} stroke="#7f9e3e" strokeWidth="1.2" fill="none" opacity=".8" />
    </g>
  );
}

// Beej (kalonji / methi) golden-angle pattern mein
export function Seeds({ x = 0, y = 0, n = 9, color = "#1a1a1a", spread = 26 }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={color}>
      {Array.from({ length: n }, (_, i) => {
        const a = i * 2.4;
        const d = spread * Math.sqrt((i + 0.5) / n);
        const px = (Math.cos(a) * d).toFixed(1);
        const py = (Math.sin(a) * d * 0.55).toFixed(1);
        return <path key={i} d="M0-4C3-2 3 2 0 4C-3 2-3-2 0-4Z" transform={`translate(${px} ${py}) rotate(${(i * 47) % 180})`} />;
      })}
    </g>
  );
}

export function Drop({ x = 0, y = 0, s = 1, className }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path className={className} d="M0-14C0-14-14 4-14 14a14 14 0 0 0 28 0C14 4 0-14 0-14Z" fill="#f3c25a" />
    </g>
  );
}
