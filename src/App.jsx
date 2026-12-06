import { useState } from "react";
import { G, css } from "./styles/theme";
import { INITIAL_EMPLOYEES } from "./data/employees";
import { INITIAL_LEAVE_REQUESTS } from "./data/leaves";
import { JOBS } from "./data/jobs";
import { INITIAL_KPI_DATA } from "./data/kpi";

import Dashboard  from "./pages/Dashboard";
import Employees  from "./pages/Employees";
import KPI        from "./pages/KPI";
import Leave      from "./pages/Leave";
import Recruiting from "./pages/Recruiting";
import Analytics  from "./pages/Analytics";
import AIInsights from "./pages/AIInsights";

const NAV = [
  { id: "dashboard",  icon: "⬡", label: "Overview"   },
  { id: "employees",  icon: "⊞", label: "Employees"  },
  { id: "kpi",        icon: "◎", label: "KPI",        badge: { text: "NEW", color: "#22c55e" } },
  { id: "leave",      icon: "◷", label: "Leave"      },
  { id: "recruiting", icon: "◈", label: "Recruiting" },
  { id: "analytics",  icon: "◬", label: "Analytics"  },
  { id: "ai",         icon: "✦", label: "AI Insights", badge: { text: "AI", color: "#8b5cf6" } },
];

export default function App() {
  const [page,      setPage]      = useState("dashboard");
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [leaves,    setLeaves]    = useState(INITIAL_LEAVE_REQUESTS);
  const [kpiData,   setKpiData]   = useState(INITIAL_KPI_DATA);

  const activeEmp = employees.filter(e => e.status === "active").length;

  return (
    <div style={css.app}>
      
      <aside style={css.sidebar}>
        <div style={css.logo}>
          <div style={css.logoMark}>HR</div>
          <div>
            <div style={css.logoText}>IntelliStaff</div>
            <div style={css.logoSub}>HRIS Platform</div>
          </div>
        </div>

        <div style={css.navSection}>
          <div style={css.navLabel}>Workspace</div>
          {NAV.map((n) => (
            <div key={n.id} style={css.navItem(page === n.id)} onClick={() => setPage(n.id)}>
              <span style={{ fontSize: 14, width: 18, textAlign: "center" }}>{n.icon}</span>
              {n.label}
              {n.badge && (
                <span style={{ marginLeft: "auto", fontSize: 9, background: n.badge.color + "22", color: n.badge.color, padding: "2px 6px", borderRadius: 20, fontWeight: 700 }}>
                  {n.badge.text}
                </span>
              )}
            </div>
          ))}
        </div>

        
        <div style={{ marginTop: "auto", padding: "0 12px" }}>
          <div style={{ ...css.navItem(false), cursor: "default" }}>
            <div style={{ ...css.avatar("A"), width: 28, height: 28, fontSize: 11 }}>AD</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: G.text }}>Admin User</div>
              <div style={{ fontSize: 10, color: G.muted }}>HR Director</div>
            </div>
          </div>
        </div>
      </aside>

      
      <main style={css.main}>
        
        <div style={css.header}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>
            {NAV.find(n => n.id === page)?.label ?? page}
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: G.muted }}>
              {employees.length} employees · {activeEmp} active
            </span>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: G.success }} />
          </div>
        </div>

        
        <div style={css.content}>
          {page === "dashboard"  && <Dashboard  employees={employees} leaves={leaves} jobs={JOBS} />}
          {page === "employees"  && <Employees  employees={employees} setEmployees={setEmployees} />}
          {page === "kpi"        && <KPI        employees={employees} setEmployees={setEmployees} kpiData={kpiData} setKpiData={setKpiData} />}
          {page === "leave"      && <Leave      leaves={leaves} setLeaves={setLeaves} />}
          {page === "recruiting" && <Recruiting jobs={JOBS} />}
          {page === "analytics"  && <Analytics  employees={employees} />}
          {page === "ai"         && <AIInsights employees={employees} />}
        </div>
      </main>
    </div>
  );
}
