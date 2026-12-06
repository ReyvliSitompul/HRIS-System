import { G } from "../../styles/theme";

/** Mini bar-chart sparkline rendered as SVG. */
export default function Sparkline({ data, color = G.accent, height = 40 }) {
  const max  = Math.max(...data);
  const w    = 6;
  const gap  = 4;
  const total = data.length * (w + gap) - gap;

  return (
    <svg width={total} height={height} style={{ display: "block" }}>
      {data.map((v, i) => {
        const h = (v / max) * (height - 4);
        return (
          <rect
            key={i}
            x={i * (w + gap)}
            y={height - h}
            width={w}
            height={h}
            rx={2}
            fill={color}
            opacity={0.7 + (i / data.length) * 0.3}
          />
        );
      })}
    </svg>
  );
}
