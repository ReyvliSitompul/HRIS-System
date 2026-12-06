import { G, css } from "../styles/theme";
import { DEPT_COLORS } from "../data/employees";
import { fmt } from "../lib/format";

export default function Analytics({ employees }) {
  const byDept = Object.entries(
    employees.reduce((acc, e) => {
      if (!acc[e.dept]) acc[e.dept] = { count: 0, salary: 0, perf: 0 };
      acc[e.dept].count++;
      acc[e.dept].salary += e.salary;
      acc[e.dept].perf   += e.perf;
      return acc;
    }, {})
  ).map(([dept, d]) => ({
    dept,
    count:      d.count,
    avgSalary:  Math.round(d.salary / d.count),
    avgPerf:    Math.round(d.perf   / d.count),
  }));

  const maxSal  = Math.max(...byDept.map(d => d.avgSalary));
  const maxPerf = Math.max(...byDept.map(d => d.avgPerf));

  const perfBuckets = [
    { label: "Exceptional (90+)",      count: employees.filter(e => e.perf >= 90).length,                       color: G.success },
    { label: "Strong (80–89)",         count: employees.filter(e => e.perf >= 80 && e.perf < 90).length,        color: G.accent  },
    { label: "Developing (70–79)",     count: employees.filter(e => e.perf >= 70 && e.perf < 80).length,        color: G.warn    },
    { label: "Needs Improvement (<70)",count: employees.filter(e => e.perf < 70).length,                        color: G.danger  },
  ];

  return (
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Workforce Analytics</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Salary by dept */}
        <div style={css.card}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Avg salary by department</div>
          {[...byDept].sort((a, b) => b.avgSalary - a.avgSalary).map((d) => (
            <div key={d.dept} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: G.muted }}>{d.dept}</span>
                <span style={{ fontWeight: 600 }}>{fmt(d.avgSalary)}</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: G.border }}>
                <div style={{ height: 6, borderRadius: 3, background: DEPT_COLORS[d.dept] || G.accent, width: `${(d.avgSalary / maxSal) * 100}%`, transition: "width 0.5s ease" }} />
              </div>
            </div>
          ))}
        </div>

        {/* Perf by dept */}
        <div style={css.card}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Avg performance by department</div>
          {[...byDept].sort((a, b) => b.avgPerf - a.avgPerf).map((d) => (
            <div key={d.dept} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: G.muted }}>{d.dept}</span>
                <span style={{ fontWeight: 600 }}>{d.avgPerf}</span>
              </div>
              <div style={{ height: 6, borderRadius: 3, background: G.border }}>
                <div style={{ height: 6, borderRadius: 3, width: `${(d.avgPerf / maxPerf) * 100}%`, transition: "width 0.5s ease",
                  background: d.avgPerf > 90 ? G.success : d.avgPerf > 80 ? G.accent : G.warn }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Distribution */}
      <div style={css.card}>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16 }}>Performance distribution</div>
        <div style={{ display: "flex", gap: 8 }}>
          {perfBuckets.map((b) => (
            <div key={b.label} style={{ flex: 1, background: b.color + "18", border: `1px solid ${b.color}44`, borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: b.color }}>{b.count}</div>
              <div style={{ fontSize: 11, color: G.muted, marginTop: 4 }}>{b.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
