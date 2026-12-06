import { G } from "../../styles/theme";

/** Small SVG line chart used in KPI history rows. */
export default function TrendLine({ data, color = G.accent, width = 80, height = 28 }) {
  const min   = Math.min(...data);
  const max   = Math.max(...data);
  const range = max - min || 1;

  const xs = data.map((_, i) => (i / (data.length - 1)) * width);
  const ys = data.map((v) => height - ((v - min) / range) * (height - 4) - 2);

  const path = xs.map((x, i) => `${i === 0 ? "M" : "L"} ${x} ${ys[i]}`).join(" ");

  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <path d={path} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={xs[xs.length - 1]} cy={ys[ys.length - 1]} r={2.5} fill={color} />
    </svg>
  );
}
