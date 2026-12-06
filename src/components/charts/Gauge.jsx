import { G } from "../../styles/theme";

/** Semi-circle gauge chart. */
export default function Gauge({ value, label, color = G.accent }) {
  const r            = 36;
  const cx           = 50;
  const cy           = 50;
  const circumference = Math.PI * r;
  const offset        = circumference * (1 - value / 100);

  return (
    <div style={{ textAlign: "center" }}>
      <svg width={100} height={60} viewBox="0 0 100 60">
        {/* Track */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none" stroke={G.border} strokeWidth={8} strokeLinecap="round"
        />
        {/* Fill */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none" stroke={color} strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.8s ease" }}
        />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize={15} fontWeight={700} fill={G.text} fontFamily="DM Sans">
          {value}
        </text>
      </svg>
      <div style={{ fontSize: 11, color: G.muted, marginTop: -4 }}>{label}</div>
    </div>
  );
}
