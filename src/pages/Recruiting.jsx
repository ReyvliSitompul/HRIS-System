import { useState } from "react";
import { G, css } from "../styles/theme";
import { callAI } from "../lib/ai";

export default function Recruiting({ jobs }) {
  const [aiJD,      setAiJD]      = useState({});
  const [loadingId, setLoadingId] = useState(null);

  const genJD = async (job) => {
    setLoadingId(job.id);
    const result = await callAI(
      "You are a senior talent acquisition expert. Write compelling, inclusive job descriptions.",
      `Generate a concise job description for: ${job.title} in ${job.dept} department, ${job.location} location. Include: role summary (2 sentences), 3 key responsibilities, and 3 required qualifications. Keep it modern and inclusive.`
    );
    setAiJD(j => ({ ...j, [job.id]: result }));
    setLoadingId(null);
  };

  const statusColor = { open: G.success, interviewing: G.warn, closed: G.muted };

  return (
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Open Positions</h2>
      <div style={{ display: "grid", gap: 14 }}>
        {jobs.map((j) => (
          <div key={j.id} style={css.card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{j.title}</div>
                <div style={{ fontSize: 12, color: G.muted, marginTop: 3 }}>
                  {j.dept} · {j.location} · Posted {j.posted}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 13, color: G.accent, fontWeight: 600 }}>{j.apps} applicants</span>
                <span style={css.badge(statusColor[j.status])}>{j.status}</span>
              </div>
            </div>

            {aiJD[j.id] ? (
              <div style={{ fontSize: 12, lineHeight: 1.7, color: G.text, background: G.surface, borderRadius: 8, padding: 12, border: `1px solid ${G.border}`, marginTop: 8, whiteSpace: "pre-wrap" }}>
                {aiJD[j.id]}
              </div>
            ) : (
              <button
                onClick={() => genJD(j)}
                disabled={loadingId === j.id}
                style={{ fontSize: 12, background: "none", border: `1px solid ${G.border}`, color: "#8b5cf6", borderRadius: 6, padding: "5px 12px", cursor: "pointer" }}
              >
                {loadingId === j.id ? "Generating…" : "✦ AI-generate job description"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
