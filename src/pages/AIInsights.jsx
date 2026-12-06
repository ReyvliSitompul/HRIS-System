import { useState } from "react";
import { G, css } from "../styles/theme";
import { fmt } from "../lib/format";
import { callAI } from "../lib/ai";

export default function AIInsights({ employees }) {
  const [insights,   setInsights]   = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [activeTab,  setActiveTab]  = useState("overview");

  const generate = async () => {
    setLoading(true);
    const summary = employees
      .map(e => `${e.name}: ${e.role}, ${e.dept}, perf=${e.perf}, risk=${e.risk}, salary=${e.salary}`)
      .join("\n");

    const prompt = `Workforce data:\n${summary}\n\nProvide a strategic HR analysis with these 4 sections (use plain text, no markdown):
TALENT_GAPS: Identify 2 skill or role gaps in this workforce (2-3 sentences)
RETENTION_RISKS: Name specific at-risk employees and why, with dollar impact estimate (2-3 sentences)
HIRING_PRIORITIES: Recommend the 2 most critical next hires with rationale (2-3 sentences)
QUICK_WINS: List 3 specific, actionable HR initiatives that can be implemented this quarter

Format each section as SECTION_NAME: content`;

    const result = await callAI(
      "You are a strategic Chief People Officer. Be specific, data-driven, and bold.",
      prompt
    );

    const parse = (key) => {
      const match = result.match(new RegExp(`${key}:\\s*([\\s\\S]*?)(?=\\n[A-Z_]+:|$)`));
      return match ? match[1].trim() : "";
    };

    setInsights({
      talent:    parse("TALENT_GAPS"),
      retention: parse("RETENTION_RISKS"),
      hiring:    parse("HIRING_PRIORITIES"),
      wins:      parse("QUICK_WINS"),
    });
    setLoading(false);
  };

  const tabs = [
    { id: "overview",   label: "Strategic overview"  },
    { id: "retention",  label: "Retention risk"       },
    { id: "hiring",     label: "Hiring priorities"    },
    { id: "wins",       label: "Quick wins"           },
  ];

  const summaryStats = [
    { label: "High performers",   value: employees.filter(e => e.perf >= 90).length,                                                                     icon: "↑" },
    { label: "At-risk employees", value: employees.filter(e => e.risk === "high").length,                                                                 icon: "!" },
    { label: "Avg tenure (yrs)",  value: (employees.reduce((s, e) => s + (2025 - parseInt(e.start)), 0) / employees.length).toFixed(1),                  icon: "⊙" },
    { label: "Payroll / head",    value: fmt(employees.reduce((s, e) => s + e.salary, 0) / employees.length),                                            icon: "$" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>AI Workforce Intelligence</h2>
        <p style={{ margin: "6px 0 0", color: G.muted, fontSize: 13 }}>
          Powered by Claude — strategic HR insights generated from your live workforce data.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 20 }}>
        {summaryStats.map((s) => (
          <div key={s.label} style={{ ...css.statCard, background: "#1a1d2e", border: "1px solid #2d3256" }}>
            <div style={{ fontSize: 18, color: "#8b5cf6" }}>{s.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: G.muted }}>{s.label}</div>
          </div>
        ))}
      </div>

      {!insights && !loading && (
        <div style={{ ...css.card, textAlign: "center", padding: "48px 32px" }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>✦</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Generate AI Strategic Report</div>
          <div style={{ fontSize: 13, color: G.muted, maxWidth: 380, margin: "0 auto 20px" }}>
            Claude will analyze your complete workforce data and surface talent gaps, retention risks, and strategic opportunities.
          </div>
          <button onClick={generate} style={{ ...css.btn("primary"), padding: "12px 28px", fontSize: 14 }}>
            ✦ Run AI Analysis
          </button>
        </div>
      )}

      {loading && (
        <div style={{ ...css.card, textAlign: "center", padding: "48px 32px" }}>
          <div style={{ fontSize: 13, color: G.muted }}>Claude is analyzing {employees.length} employee records…</div>
          <div style={{ marginTop: 16, height: 2, background: G.border, borderRadius: 1, overflow: "hidden" }}>
            <div style={{ height: 2, background: `linear-gradient(90deg, ${G.accent}, #8b5cf6)`, width: "60%" }} />
          </div>
        </div>
      )}

      {insights && (
        <div style={css.card}>
          <div style={{ display: "flex", gap: 6, marginBottom: 20, borderBottom: `1px solid ${G.border}`, paddingBottom: 12 }}>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                style={{ fontSize: 12, background: activeTab === t.id ? G.accentDim : "none", border: "none", color: activeTab === t.id ? G.accent : G.muted, borderRadius: 6, padding: "6px 12px", cursor: "pointer", fontWeight: activeTab === t.id ? 600 : 400 }}>
                {t.label}
              </button>
            ))}
            <button onClick={generate}
              style={{ marginLeft: "auto", fontSize: 12, background: "none", border: `1px solid ${G.border}`, color: G.muted, borderRadius: 6, padding: "6px 12px", cursor: "pointer" }}>
              ↻ Re-run
            </button>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.8, color: G.text, whiteSpace: "pre-wrap" }}>
            {activeTab === "overview"   && insights.talent}
            {activeTab === "retention" && insights.retention}
            {activeTab === "hiring"    && insights.hiring}
            {activeTab === "wins"      && insights.wins}
          </div>
        </div>
      )}
    </div>
  );
}
