import { useState } from "react";
import { G, css } from "../styles/theme";
import { callAI } from "../lib/ai";

export default function Leave({ leaves, setLeaves }) {
  const [aiSuggestion, setAiSuggestion] = useState({});
  const [loadingId,    setLoadingId]    = useState(null);

  const approve = (id) => setLeaves(ls => ls.map(l => l.id === id ? { ...l, status: "approved" } : l));
  const deny    = (id) => setLeaves(ls => ls.map(l => l.id === id ? { ...l, status: "denied"   } : l));

  const aiAdvise = async (leave) => {
    setLoadingId(leave.id);
    const result = await callAI(
      "You are an HR leave policy advisor. Be brief and practical.",
      `Leave request: ${leave.emp} requesting ${leave.days} day(s) of ${leave.type} from ${leave.from} to ${leave.to}. Should this be approved? Give a one-sentence recommendation and one risk consideration.`
    );
    setAiSuggestion(s => ({ ...s, [leave.id]: result }));
    setLoadingId(null);
  };

  const statusColor = { pending: G.warn, approved: G.success, denied: G.danger };

  return (
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Leave Management</h2>
      <div style={{ display: "grid", gap: 12 }}>
        {leaves.map((l) => (
          <div key={l.id} style={{ ...css.card, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ ...css.avatar(l.emp), width: 40, height: 40 }}>
                  {l.emp.split(" ").map(w => w[0]).join("")}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{l.emp}</div>
                  <div style={{ fontSize: 12, color: G.muted }}>
                    {l.type} · {l.from} → {l.to} · {l.days}d
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={css.badge(statusColor[l.status])}>{l.status}</span>
                {l.status === "pending" && (
                  <>
                    <button onClick={() => approve(l.id)} style={{ ...css.btn("primary"),    padding: "5px 12px", fontSize: 12 }}>Approve</button>
                    <button onClick={() => deny(l.id)}    style={{ ...css.btn("secondary"),  padding: "5px 12px", fontSize: 12 }}>Deny</button>
                  </>
                )}
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${G.border}`, paddingTop: 10 }}>
              {!aiSuggestion[l.id] ? (
                <button
                  onClick={() => aiAdvise(l)}
                  disabled={loadingId === l.id}
                  style={{ fontSize: 12, background: "none", border: `1px solid ${G.border}`, color: "#8b5cf6", borderRadius: 6, padding: "5px 12px", cursor: "pointer" }}
                >
                  {loadingId === l.id ? "Analyzing…" : "✦ AI recommendation"}
                </button>
              ) : (
                <div style={{ fontSize: 12, color: G.muted, lineHeight: 1.6 }}>
                  <span style={{ color: "#8b5cf6", fontWeight: 600 }}>✦ AI: </span>
                  {aiSuggestion[l.id]}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
