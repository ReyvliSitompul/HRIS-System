import { G } from "../../styles/theme";

/** SVG donut / pie chart. */
export default function Donut({ data, size = 120 }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let angle   = -90;
  const r     = 44;
  const cx    = size / 2;
  const cy    = size / 2;

  const slices = data.map((d) => {
    const sweep = (d.value / total) * 360;
    const a1    = (angle * Math.PI) / 180;
    const a2    = ((angle + sweep) * Math.PI) / 180;
    const x1    = cx + r * Math.cos(a1);
    const y1    = cy + r * Math.sin(a1);
    const x2    = cx + r * Math.cos(a2);
    const y2    = cy + r * Math.sin(a2);
    const large = sweep > 180 ? 1 : 0;
    const path  = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
    angle      += sweep;
    return { path, color: d.color, label: d.label, value: d.value };
  });

  return (
    <svg width={size} height={size}>
      <circle cx={cx} cy={cy} r={r + 8} fill="none" stroke={G.border} strokeWidth={16} />
      {slices.map((s, i) => (
        <path key={i} d={s.path} fill={s.color} opacity={0.85} />
      ))}
      <circle cx={cx} cy={cy} r={28} fill={G.card} />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fill={G.muted} fontFamily="DM Sans">
        {total}
      </text>
    </svg>
  );
}
