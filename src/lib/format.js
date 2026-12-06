// ── Formatting utilities ──────────────────────────────────────────────────────

/** Format a number as USD currency, no cents. */
export const fmt = (n) =>
  new Intl.NumberFormat("en-US", {
    style:                 "currency",
    currency:              "USD",
    maximumFractionDigits: 0,
  }).format(n);

/** Format a number as a percentage string. */
export const pct = (n) => `${n}%`;

/** Return a colour for a perf/KPI score. */
export const perfColor = (v, G) =>
  v >= 90 ? G.success : v >= 80 ? G.accent : v >= 70 ? G.warn : G.danger;

/** Return a human-readable label for a perf/KPI score. */
export const perfLabel = (v) =>
  v >= 90 ? "Exceptional" : v >= 80 ? "Strong" : v >= 70 ? "Developing" : "Needs improvement";
