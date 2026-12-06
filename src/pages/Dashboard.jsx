import { G, css } from "../styles/theme";
import { DEPT_COLORS } from "../data/employees";
import { fmt, pct } from "../lib/format";
import Sparkline from "../components/charts/Sparkline";
import Donut from "../components/charts/Donut";

export default function Dashboard({ employees, leaves, jobs }) {
  const active      = employees.filter(e => e.status === "active").length;
  const avgPerf     = Math.round(employees.reduce((s, e) => s + e.perf, 0) / employees.length);
  const totalSalary = employees.reduce((s, e) => s + e.salary, 0);
  const pending     = leaves.filter(l => l.status === "pending").length;
  const openJobs    = jobs.filter(j => j.status === "open" || j.status === "interviewing").length;
  const atRisk      = employees.filter(e => e.risk === "high").length;

  const deptCounts = Object.entries(
    employees.reduce((acc, e) => {
      acc[e.dept] = (acc[e.dept] || 0) + 1;
      return acc;
    }, {})
  ).map(([label, value]) => ({ label, value, color: DEPT_COLORS[label] || G.muted }));

  const perfTrend = [71, 74, 76, 79, 83, 85, 87, 88, 90, 91, 93, avgPerf];
  const hireTrend = [2, 1, 3, 0, 2, 4, 1, 3, 2, 5, 1, 3];

  const stats = [
    { label: "Total Employees",  value: employees.length,          sub: `${active} active`,                                        color: G.accent    },
    { label: "Avg Performance",  value: pct(avgPerf),              sub: "↑ 3% this quarter",                                       color: G.success   },
    { label: "Payroll (Annual)", value: fmt(totalSalary),          sub: "All departments",                                         color: "#8b5cf6"   },
    { label: "Open Roles",       value: openJobs,                  sub: `${jobs.reduce((s, j) => s + j.apps, 0)} total applicants`, color: G.warn      },
    { label: "Leave Pending",    value: pending,                   sub: "Awaiting approval",                                       color: G.danger    },
    { label: "At-Risk Employees",value: atRisk,                    sub: "Retention risk",                                          color: "#f97316"   },
  ];

  const activity = [
    { icon: "✓", msg: "Sofia Martinez approved vacation Jun 4–11",          time: "2h ago",  c: G.success  },
    { icon: "⚠", msg: "James O'Brien flagged as retention risk by AI",      time: "4h ago",  c: G.warn     },
    { icon: "+", msg: "New applicant for Staff Engineer (47 total)",         time: "5h ago",  c: G.accent   },
    { icon: "!", msg: "Payroll sync completed — 10 employees",               time: "1d ago",  c: G.muted    },
    { icon: "✦", msg: "AI analyzed Q2 performance — report ready",          time: "1d ago",  c: "#8b5cf6"  },
  ];
  
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: "-0.4px" }}>
          Good morning, Admin ✦
        </h1>
        <p style={{ margin: "4px 0 0", color: G.muted, fontSize: 14 }}>
          Here's your workforce snapshot for today.
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        {stats.map((s) => (
          <div key={s.label} style={css.statCard}>
            <div style={{ fontSize: 11, color: G.muted, letterSpacing: "0.05em", textTransform: "uppercase" }}>{s.label}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: s.color, letterSpacing: "-0.5px" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: G.muted }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Sparkline charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={css.card}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
            <span>Performance trend</span>
            <span style={{ color: G.success, fontSize: 12 }}>+{avgPerf - 71}pts YTD</span>
          </div>
          <Sparkline data={perfTrend} color={G.success} height={52} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: G.muted }}>
            <span>Jan</span><span>Jun</span><span>Dec</span>
          </div>
        </div>
        <div style={css.card}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
            <span>Monthly hires</span>
            <span style={{ color: G.muted, fontSize: 12 }}>FY 2025</span>
          </div>
          <Sparkline data={hireTrend} color={G.accent} height={52} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: G.muted }}>
            <span>Jan</span><span>Jun</span><span>Dec</span>
          </div>
        </div>
      </div>

      {/* Donut + activity */}
      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 16 }}>
        <div style={{ ...css.card, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <Donut data={deptCounts} size={130} />
          <div style={{ marginTop: 12, width: "100%" }}>
            {deptCounts.map((d) => (
              <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                <span style={{ fontSize: 11, color: G.muted, flex: 1 }}>{d.label}</span>
                <span style={{ fontSize: 11, fontWeight: 600 }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={css.card}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Recent activity</div>
          {activity.map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, background: a.c + "22", color: a.c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>
                {a.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13 }}>{a.msg}</div>
                <div style={{ fontSize: 11, color: G.muted }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
