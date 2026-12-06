import { G } from "../../styles/theme";
import { KPI_CATEGORIES } from "../../data/kpi";

/** Spider / radar chart for KPI category scores. */
export default function RadarChart({ scores, size = 140 }) {
  const labels    = KPI_CATEGORIES;
  const n         = labels.length;
  const cx        = size / 2;
  const cy        = size / 2;
  const r         = size * 0.38;
  const angleStep = (2 * Math.PI) / n;

  const pt = (i, radius) => {
    const a = i * angleStep - Math.PI / 2;
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
  };

  const rings      = [0.25, 0.5, 0.75, 1];
  const dataPoints = scores.map((s, i) => pt(i, (s / 100) * r));
  const polyPts    = dataPoints.map(([x, y]) => `${x},${y}`).join(" ");
  const gridPts    = (frac) =>
    Array.from({ length: n }, (_, i) => pt(i, frac * r))
      .map(([x, y]) => `${x},${y}`)
      .join(" ");

  return (
    <svg width={size} height={size}>
      {/* Grid rings */}
      {rings.map((frac) => (
        <polygon key={frac} points={gridPts(frac)} fill="none" stroke={G.border} strokeWidth={0.8} />
      ))}
      {/* Spokes */}
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = pt(i, r);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={G.border} strokeWidth={0.8} />;
      })}
      {/* Data polygon */}
      <polygon points={polyPts} fill={G.accent + "28"} stroke={G.accent} strokeWidth={1.5} />
      {/* Data points */}
      {dataPoints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3} fill={G.accent} />
      ))}
      {/* Labels */}
      {labels.map((label, i) => {
        const [x, y] = pt(i, r + 14);
        return (
          <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
            fontSize={9} fill={G.muted} fontFamily="DM Sans">
            {label}
          </text>
        );
      })}
    </svg>
  );
}
