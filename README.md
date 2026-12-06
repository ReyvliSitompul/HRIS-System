# IntelliStaff — HRIS Platform

A professional corporate Human Resource Information System (HRIS) built with React.js, featuring AI-powered capabilities via the Anthropic Claude API.

---

## 📁 Project Structure

```
nexus-hris/
├── public/
│   └── index.html              # HTML entry point (loads DM Sans font)
├── src/
│   ├── index.js                # React DOM entry point
│   ├── App.jsx                 # Root layout — sidebar, header, page router
│   │
│   ├── data/                   # In-memory seed database
│   │   ├── employees.js        # 10 employee records + department colours
│   │   ├── leaves.js           # Leave request records
│   │   ├── jobs.js             # Open job positions
│   │   └── kpi.js              # KPI categories, quarters, seed builder
│   │
│   ├── lib/                    # Shared utilities
│   │   ├── ai.js               # Anthropic API helper (callAI)
│   │   └── format.js           # fmt, pct, perfColor, perfLabel
│   │
│   ├── styles/
│   │   └── theme.js            # Design tokens (G) + shared CSS-in-JS objects (css)
│   │
│   ├── components/
│   │   └── charts/
│   │       ├── Sparkline.jsx   # Bar sparkline chart
│   │       ├── Donut.jsx       # Donut / pie chart
│   │       ├── Gauge.jsx       # Semi-circle gauge
│   │       ├── RadarChart.jsx  # Spider / radar chart (used in KPI)
│   │       └── TrendLine.jsx   # Mini line trend chart (used in KPI)
│   │
│   └── pages/
│       ├── Dashboard.jsx       # Overview — stats, sparklines, activity feed
│       ├── Employees.jsx       # Employee table + detail panel + AI review
│       ├── KPI.jsx             # KPI table, radar, edit sliders, AI coach
│       ├── Leave.jsx           # Leave requests + AI recommendation
│       ├── Recruiting.jsx      # Open jobs + AI job description generator
│       ├── Analytics.jsx       # Department salary & performance charts
│       └── AIInsights.jsx      # Strategic AI workforce report
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Install & run

```bash
cd nexus-hris
npm install
npm start
```

The app opens at **http://localhost:3000**.

---

## 🤖 AI Features

All AI features call the Anthropic Claude API via `src/lib/ai.js`.

| Feature | Location | Trigger |
|---|---|---|
| AI Employee Review | Employees page → detail panel | "Generate AI Review" button |
| AI Leave Recommendation | Leave page → each request | "✦ AI recommendation" button |
| AI Job Description | Recruiting page → each job | "✦ AI-generate job description" |
| AI Performance Coach | KPI page → detail panel | "✦ Generate coaching note" |
| AI Strategic Report | AI Insights page | "✦ Run AI Analysis" button |

### Running outside claude.ai

When running locally (not inside the Claude artifact environment), you need to provide your own API key. Uncomment the `x-api-key` header in `src/lib/ai.js` and create a `.env` file:

```
REACT_APP_ANTHROPIC_KEY=sk-ant-...
```

---

## 🔗 KPI ↔ Employees connection

Editing KPI category scores on the **KPI page** (Edit scores tab → Save & sync) recalculates the weighted average and immediately updates the `perf` value shown on the **Employees page**. Both pages share the same React state via `App.jsx`.

---

## 🎨 Design

- **Palette**: dark navy/slate (`#0a0c10` background)
- **Font**: DM Sans (Google Fonts)
- **Charts**: pure SVG — no chart library dependency
- **Styling**: CSS-in-JS via plain objects in `src/styles/theme.js`
