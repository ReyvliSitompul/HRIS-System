import { useState } from "react";
import { G, css } from "../styles/theme";
import { DEPT_COLORS } from "../data/employees";
import { fmt } from "../lib/format";
import { callAI } from "../lib/ai";
import Gauge from "../components/charts/Gauge";

export default function Employees({ employees, setEmployees }) {
  const [search,    setSearch]    = useState("");
  const [dept,      setDept]      = useState("All");
  const [selected,  setSelected]  = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult,  setAiResult]  = useState("");

  const depts    = ["All", ...new Set(employees.map(e => e.dept))];
  const filtered = employees.filter(e =>
    (dept === "All" || e.dept === dept) &&
    (e.name.toLowerCase().includes(search.toLowerCase()) ||
     e.role.toLowerCase().includes(search.toLowerCase()))
  );

  const riskColor = { low: G.success, medium: G.warn, high: G.danger };

  const aiReview = async (emp) => {
    setAiLoading(true);
    setAiResult("");
    const prompt = `Employee profile:
Name: ${emp.name}, Role: ${emp.role}, Dept: ${emp.dept}
Performance score: ${emp.perf}/100, Tenure start: ${emp.start}
Skills: ${emp.skills.join(", ")}, Retention risk: ${emp.risk}
Salary: ${fmt(emp.salary)}

Provide a concise 3-part HR analysis:
1. Performance assessment (2 sentences)
2. Retention risk analysis (2 sentences)
3. Two concrete recommended actions for this employee

Keep it sharp and actionable. No markdown headers, use plain text with numbered sections.`;

    const result = await callAI(
      "You are an expert HR advisor. Be concise, data-driven, and specific.",
      prompt
    );
    setAiResult(result);
    setAiLoading(false);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 360px" : "1fr", gap: 20 }}>
      <div>
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          <input
            style={{ ...css.input, maxWidth: 260 }}
            placeholder="Search employees…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select style={{ ...css.input, width: "auto" }} value={dept} onChange={e => setDept(e.target.value)}>
            {depts.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>

        <div style={css.card}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${G.border}` }}>
                {["Employee", "Role", "Department", "Performance", "Risk", "Salary"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 10px", fontSize: 11, color: G.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr
                  key={e.id}
                  onClick={() => { setSelected(e); setAiResult(""); }}
                  style={{ borderBottom: `1px solid ${G.border}`, cursor: "pointer", background: selected?.id === e.id ? G.accentDim : "transparent", transition: "background 0.1s" }}
                >
                  <td style={{ padding: "12px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={css.avatar(e.avatar)}>{e.avatar}</div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{e.name}</div>
                        <div style={{ fontSize: 11, color: G.muted }}>{e.location}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 10px", fontSize: 13, color: G.muted }}>{e.role}</td>
                  <td style={{ padding: "12px 10px" }}>
                    <span style={css.badge(DEPT_COLORS[e.dept] || G.muted)}>{e.dept}</span>
                  </td>
                  <td style={{ padding: "12px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ height: 4, width: 60, borderRadius: 2, background: G.border }}>
                        <div style={{ height: 4, width: `${e.perf * 0.6}px`, borderRadius: 2, background: e.perf > 90 ? G.success : e.perf > 75 ? G.accent : G.warn }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{e.perf}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px 10px" }}>
                    <span style={css.badge(riskColor[e.risk])}>{e.risk}</span>
                  </td>
                  <td style={{ padding: "12px 10px", fontSize: 13, fontWeight: 600 }}>{fmt(e.salary)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div style={{ ...css.card, display: "flex", flexDirection: "column", gap: 16, height: "fit-content" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ ...css.avatar(selected.avatar), width: 48, height: 48, fontSize: 15 }}>{selected.avatar}</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{selected.name}</div>
                <div style={{ fontSize: 12, color: G.muted }}>{selected.role}</div>
              </div>
            </div>
            <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: G.muted, cursor: "pointer", fontSize: 18 }}>×</button>
          </div>

          <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 14, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              ["Email",    selected.email],
              ["Dept",     selected.dept],
              ["Location", selected.location],
              ["Since",    selected.start],
              ["Salary",   fmt(selected.salary)],
              ["Status",   selected.status],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontSize: 10, color: G.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>{k}</div>
                <div style={{ fontSize: 13, marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>

          <div>
            <div style={{ fontSize: 11, color: G.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Skills</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {selected.skills.map(s => (
                <span key={s} style={{ ...css.badge(G.accent), fontSize: 11 }}>{s}</span>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <Gauge value={selected.perf} label="Perf score" color={selected.perf > 90 ? G.success : G.accent} />
          </div>

          {/* AI review */}
          <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 14 }}>
            <div style={{ fontSize: 12, color: "#8b5cf6", fontWeight: 600, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
              ✦ AI Employee Analysis
            </div>
            {!aiResult && !aiLoading && (
              <button onClick={() => aiReview(selected)} style={css.btn("primary")}>
                Generate AI Review
              </button>
            )}
            {aiLoading && <div style={{ fontSize: 13, color: G.muted }}>Analyzing employee data…</div>}
            {aiResult && (
              <div style={{ fontSize: 12, lineHeight: 1.7, color: G.text, background: G.surface, borderRadius: 8, padding: 12, border: `1px solid ${G.border}` }}>
                {aiResult}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
