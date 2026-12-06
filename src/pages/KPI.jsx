import { useState } from "react";
import { G, css } from "../styles/theme";
import { KPI_CATEGORIES, KPI_QUARTERS } from "../data/kpi";
import { perfColor, perfLabel } from "../lib/format";
import { callAI } from "../lib/ai";
import RadarChart from "../components/charts/RadarChart";
import TrendLine  from "../components/charts/TrendLine";

export default function KPI({ employees, setEmployees, kpiData, setKpiData }) {
  const [selected,    setSelected]    = useState(null);
  const [editScores,  setEditScores]  = useState({});
  const [tab,         setTab]         = useState("overview");
  const [aiLoading,   setAiLoading]   = useState(false);
  const [aiResult,    setAiResult]    = useState("");
  const [filterDept,  setFilterDept]  = useState("All");
  const [sortBy,      setSortBy]      = useState("perf");

  const depts    = ["All", ...new Set(employees.map(e => e.dept))];
  const filtered = [...employees]
    .filter(e => filterDept === "All" || e.dept === filterDept)
    .sort((a, b) => sortBy === "perf" ? b.perf - a.perf : a.name.localeCompare(b.name));

  /* ── category averages across all employees ── */
  const catAvgs = KPI_CATEGORIES.map(cat => ({
    cat,
    avg: Math.round(
      employees.reduce((s, e) => s + (kpiData[e.id]?.find(c => c.category === cat)?.score ?? 0), 0) / employees.length
    ),
  }));

  /* ── summary stats ── */
  const avgKPI     = Math.round(employees.reduce((s, e) => s + e.perf, 0) / employees.length);
  const exceeding  = employees.filter(e => e.perf >= 90).length;
  const belowThreshold = employees.filter(e => e.perf < 75).length;

  /* ── open detail panel ── */
  const openDetail = (emp) => {
    setSelected(emp);
    setTab("overview");
    setAiResult("");
    const cats = kpiData[emp.id] ?? [];
    setEditScores(Object.fromEntries(cats.map(c => [c.category, c.score])));
  };

  /* ── save edited KPI scores → sync perf ── */
  const saveKPI = () => {
    const cats    = kpiData[selected.id].map(c => ({ ...c, score: editScores[c.category] }));
    const newPerf = Math.round(cats.reduce((s, c) => s + c.score * (c.weight / 100), 0));
    setKpiData(prev => ({ ...prev, [selected.id]: cats }));
    setEmployees(prev => prev.map(e => e.id === selected.id ? { ...e, perf: newPerf } : e));
    setSelected(prev => ({ ...prev, perf: newPerf }));
    setTab("overview");
  };

  /* ── AI coaching note ── */
  const aiCoach = async () => {
    setAiLoading(true);
    setAiResult("");
    const cats      = kpiData[selected.id];
    const breakdown = cats.map(c => `${c.category}: ${c.score}/100 (target ${c.target})`).join(", ");
    const result    = await callAI(
      "You are an expert performance coach and HR leader. Be concise, empathetic, and actionable.",
      `Employee: ${selected.name}, ${selected.role} in ${selected.dept}
Overall performance: ${selected.perf}/100 (${perfLabel(selected.perf)})
KPI breakdown: ${breakdown}
Retention risk: ${selected.risk}

Write a coaching note with:
1. One strength to recognize (specific to their scores)
2. One development area (lowest KPI category)
3. Two concrete next-quarter goals with measurable targets

Be direct and specific. 150 words max.`
    );
    setAiResult(result);
    setAiLoading(false);
  };

  /* ── projected overall from slider edits ── */
  const projected = (cats) =>
    Math.round(cats.reduce((s, c) => s + (editScores[c.category] ?? c.score) * 0.25, 0));

  return (
    <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 400px" : "1fr", gap: 20 }}>

      {/* ── LEFT PANEL ── */}
      <div>
        {/* Summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Company avg KPI",  value: avgKPI,        unit: "/100", color: perfColor(avgKPI, G)  },
            { label: "Exceeding target", value: exceeding,     unit: " emp", color: G.success             },
            { label: "Below threshold",  value: belowThreshold,unit: " emp", color: G.danger              },
            { label: "Review cycle",     value: "Q4 '25",      unit: "",     color: G.muted               },
          ].map(s => (
            <div key={s.label} style={css.statCard}>
              <div style={{ fontSize: 10, color: G.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>
                {s.value}<span style={{ fontSize: 12, fontWeight: 400, color: G.muted }}>{s.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Category avg bars */}
        <div style={{ ...css.card, marginBottom: 16 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>KPI category averages — all employees</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 24px" }}>
            {catAvgs.map(({ cat, avg }) => (
              <div key={cat}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
                  <span style={{ color: G.muted }}>{cat}</span>
                  <span style={{ fontWeight: 700, color: perfColor(avg, G) }}>{avg}</span>
                </div>
                <div style={{ height: 6, borderRadius: 3, background: G.border }}>
                  <div style={{ height: 6, borderRadius: 3, background: perfColor(avg, G), width: `${avg}%`, transition: "width 0.6s ease" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <select style={{ ...css.input, width: "auto" }} value={filterDept} onChange={e => setFilterDept(e.target.value)}>
            {depts.map(d => <option key={d}>{d}</option>)}
          </select>
          <select style={{ ...css.input, width: "auto" }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="perf">Sort by score</option>
            <option value="name">Sort by name</option>
          </select>
        </div>

        {/* Employee KPI table */}
        <div style={css.card}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${G.border}` }}>
                {["Employee", "Delivery", "Quality", "Collaboration", "Growth", "Overall", "Trend", "Status"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 10px", fontSize: 10, color: G.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(emp => {
                const cats  = kpiData[emp.id] ?? [];
                const trend = cats[0]?.history ?? [];
                return (
                  <tr key={emp.id}
                    onClick={() => openDetail(emp)}
                    style={{ borderBottom: `1px solid ${G.border}`, cursor: "pointer", background: selected?.id === emp.id ? G.accentDim : "transparent", transition: "background 0.1s" }}>
                    <td style={{ padding: "11px 10px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                        <div style={css.avatar(emp.avatar)}>{emp.avatar}</div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{emp.name}</div>
                          <div style={{ fontSize: 11, color: G.muted }}>{emp.role}</div>
                        </div>
                      </div>
                    </td>
                    {cats.map(c => (
                      <td key={c.category} style={{ padding: "11px 10px" }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: perfColor(c.score, G) }}>{c.score}</div>
                        <div style={{ height: 3, width: 36, borderRadius: 2, background: G.border, marginTop: 3 }}>
                          <div style={{ height: 3, borderRadius: 2, background: perfColor(c.score, G), width: `${c.score}%` }} />
                        </div>
                      </td>
                    ))}
                    <td style={{ padding: "11px 10px" }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: perfColor(emp.perf, G) }}>{emp.perf}</div>
                    </td>
                    <td style={{ padding: "11px 10px" }}>
                      <TrendLine data={trend} color={perfColor(emp.perf, G)} width={72} height={26} />
                    </td>
                    <td style={{ padding: "11px 10px" }}>
                      <span style={css.badge(perfColor(emp.perf, G))}>{perfLabel(emp.perf)}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── RIGHT PANEL — detail ── */}
      {selected && (() => {
        const cats   = kpiData[selected.id] ?? [];
        const scores = cats.map(c => c.score);

        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

            {/* Header card */}
            <div style={css.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{ ...css.avatar(selected.avatar), width: 46, height: 46, fontSize: 15 }}>{selected.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{selected.name}</div>
                    <div style={{ fontSize: 12, color: G.muted }}>{selected.role} · {selected.dept}</div>
                  </div>
                </div>
                <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: G.muted, cursor: "pointer", fontSize: 18 }}>×</button>
              </div>

              {/* Tabs */}
              <div style={{ display: "flex", gap: 4, borderBottom: `1px solid ${G.border}`, paddingBottom: 10, marginBottom: 14 }}>
                {["overview", "edit", "history"].map(t => (
                  <button key={t}
                    onClick={() => setTab(t)}
                    style={{ fontSize: 11, fontWeight: tab === t ? 600 : 400, color: tab === t ? G.accent : G.muted, background: tab === t ? G.accentDim : "none", border: "none", borderRadius: 6, padding: "5px 10px", cursor: "pointer", textTransform: "capitalize" }}>
                    {t === "edit" ? "Edit scores" : t}
                  </button>
                ))}
              </div>

              {/* ── Overview tab ── */}
              {tab === "overview" && (
                <>
                  <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 16 }}>
                    <RadarChart scores={scores} size={130} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 32, fontWeight: 800, color: perfColor(selected.perf, G), letterSpacing: "-1px" }}>{selected.perf}</div>
                      <div style={{ fontSize: 12, color: G.muted }}>Overall KPI score</div>
                      <div style={{ marginTop: 6 }}>
                        <span style={css.badge(perfColor(selected.perf, G))}>{perfLabel(selected.perf)}</span>
                      </div>
                      <div style={{ marginTop: 10, fontSize: 11, color: G.muted }}>Target: <span style={{ color: G.text }}>90 / 100</span></div>
                      <div style={{ marginTop: 4,  fontSize: 11, color: G.muted }}>
                        Gap: <span style={{ color: selected.perf >= 90 ? G.success : G.warn }}>
                          {selected.perf >= 90 ? "+" : ""}{selected.perf - 90} pts
                        </span>
                      </div>
                    </div>
                  </div>
                  {cats.map(c => (
                    <div key={c.category} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                        <span style={{ color: G.muted }}>{c.category}</span>
                        <span style={{ fontWeight: 700, color: perfColor(c.score, G) }}>
                          {c.score} <span style={{ color: G.muted, fontWeight: 400 }}>/ {c.target}</span>
                        </span>
                      </div>
                      <div style={{ height: 6, borderRadius: 3, background: G.border, position: "relative" }}>
                        <div style={{ height: 6, borderRadius: 3, background: perfColor(c.score, G), width: `${c.score}%`, transition: "width 0.5s ease" }} />
                        {/* target marker */}
                        <div style={{ position: "absolute", top: -3, left: `${c.target}%`, width: 2, height: 12, background: G.muted + "88", borderRadius: 1 }} />
                      </div>
                    </div>
                  ))}
                </>
              )}

              {/* ── Edit scores tab ── */}
              {tab === "edit" && (
                <div>
                  <div style={{ fontSize: 12, color: G.muted, marginBottom: 14 }}>
                    Adjust scores for each KPI category. Overall performance will update automatically and sync to the Employees page.
                  </div>
                  {cats.map(c => (
                    <div key={c.category} style={{ marginBottom: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
                        <span style={{ fontWeight: 600 }}>{c.category}</span>
                        <span style={{ fontWeight: 700, color: perfColor(editScores[c.category] ?? c.score, G) }}>
                          {editScores[c.category] ?? c.score}
                        </span>
                      </div>
                      <input type="range" min={40} max={100} step={1}
                        value={editScores[c.category] ?? c.score}
                        onChange={e => setEditScores(prev => ({ ...prev, [c.category]: +e.target.value }))}
                        style={{ width: "100%", accentColor: perfColor(editScores[c.category] ?? c.score, G) }}
                      />
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: G.muted }}>
                        <span>40</span><span>Target: {c.target}</span><span>100</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 12, marginTop: 4 }}>
                    <div style={{ fontSize: 12, color: G.muted, marginBottom: 10 }}>
                      Projected overall:{" "}
                      <span style={{ fontWeight: 700, color: perfColor(projected(cats), G) }}>
                        {projected(cats)}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={saveKPI} style={css.btn("primary")}>Save & sync</button>
                      <button onClick={() => { setEditScores(Object.fromEntries(cats.map(c => [c.category, c.score]))); setTab("overview"); }}
                        style={css.btn("secondary")}>Cancel</button>
                    </div>
                  </div>
                </div>
              )}

              {/* ── History tab ── */}
              {tab === "history" && (
                <div>
                  <div style={{ fontSize: 12, color: G.muted, marginBottom: 14 }}>Score trend over last 6 quarters</div>
                  {cats.map(c => (
                    <div key={c.category} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, padding: "10px 12px", background: G.surface, borderRadius: 8 }}>
                      <div style={{ width: 80, fontSize: 12 }}>
                        <div style={{ color: G.muted, fontSize: 11 }}>{c.category}</div>
                        <div style={{ fontWeight: 700, color: perfColor(c.score, G) }}>{c.score}</div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <TrendLine data={c.history} color={perfColor(c.score, G)} width={180} height={32} />
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, color: G.muted, marginTop: 2 }}>
                          {KPI_QUARTERS.map(q => <span key={q}>{q}</span>)}
                        </div>
                      </div>
                      <div style={{ fontSize: 11, color: c.history[c.history.length - 1] > c.history[0] ? G.success : G.danger }}>
                        {c.history[c.history.length - 1] > c.history[0] ? "↑" : "↓"}{" "}
                        {Math.abs(c.history[c.history.length - 1] - c.history[0])} pts
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* AI Coaching card */}
            <div style={css.card}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#8b5cf6", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                ✦ AI Performance Coach
              </div>
              {!aiResult && !aiLoading && (
                <button onClick={aiCoach}
                  style={{ ...css.btn("primary"), width: "100%", background: "#8b5cf622", color: "#8b5cf6", border: "1px solid #8b5cf644" }}>
                  ✦ Generate coaching note
                </button>
              )}
              {aiLoading && <div style={{ fontSize: 12, color: G.muted }}>Generating coaching insights…</div>}
              {aiResult && (
                <>
                  <div style={{ fontSize: 12, lineHeight: 1.8, color: G.text, whiteSpace: "pre-wrap", background: G.surface, borderRadius: 8, padding: 12, border: `1px solid ${G.border}` }}>
                    {aiResult}
                  </div>
                  <button onClick={aiCoach} style={{ marginTop: 8, fontSize: 11, background: "none", border: "none", color: G.muted, cursor: "pointer" }}>
                    ↻ Regenerate
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
