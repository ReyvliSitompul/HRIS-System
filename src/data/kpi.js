// ── KPI seed data — linked to employee IDs ────────────────────────────────────
// Each employee has 4 KPI categories (25% weight each).
// Category scores average → overall perf score shown in Employees page.

export const KPI_CATEGORIES = ["Delivery", "Quality", "Collaboration", "Growth"];

export const KPI_QUARTERS = ["Q3 '24", "Q4 '24", "Q1 '25", "Q2 '25", "Q3 '25", "Q4 '25"];

/**
 * Builds KPI category data for one employee.
 * @param {number} empId
 * @param {number} overall  - the employee's current perf score (0-100)
 */
export function buildKPI(empId, overall) {
  const spread = [+6, -4, +2, -4];
  return KPI_CATEGORIES.map((cat, i) => ({
    category: cat,
    target:   90,
    weight:   25,
    score:    Math.min(100, Math.max(40, overall + spread[i] + (empId % 3) - 1)),
    history:  Array.from({ length: 6 }, (_, q) =>
      Math.min(100, Math.max(40, overall + spread[i] - 10 + q * 2 + (empId % 4)))
    ),
  }));
}

// Pre-built KPI map: { [employeeId]: KPICategoryArray }
const PERF_SCORES = [94, 88, 97, 82, 91, 79, 85, 88, 76, 98];

export const INITIAL_KPI_DATA = Object.fromEntries(
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(id => [
    id,
    buildKPI(id, PERF_SCORES[id - 1]),
  ])
);
