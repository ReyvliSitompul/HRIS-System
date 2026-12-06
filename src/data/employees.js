// ── Employee seed database ────────────────────────────────────────────────────
export const INITIAL_EMPLOYEES = [
  { id: 1,  name: "Alexandra Chen",  role: "VP Engineering",    dept: "Engineering", salary: 185000, status: "active",   start: "2019-03-15", avatar: "AC", email: "a.chen@nexus.io",      location: "San Francisco", perf: 94, skills: ["Leadership", "System Design", "Go"],        risk: "low"    },
  { id: 2,  name: "Marcus Williams", role: "Senior Designer",   dept: "Design",       salary: 142000, status: "active",   start: "2020-07-22", avatar: "MW", email: "m.williams@nexus.io",  location: "New York",      perf: 88, skills: ["Figma", "Branding", "Motion"],             risk: "medium" },
  { id: 3,  name: "Priya Sharma",    role: "Data Scientist",    dept: "Analytics",    salary: 156000, status: "active",   start: "2021-01-10", avatar: "PS", email: "p.sharma@nexus.io",    location: "Austin",        perf: 97, skills: ["Python", "ML", "SQL"],                     risk: "low"    },
  { id: 4,  name: "James O'Brien",   role: "Product Manager",   dept: "Product",      salary: 168000, status: "active",   start: "2018-11-05", avatar: "JO", email: "j.obrien@nexus.io",    location: "Chicago",       perf: 82, skills: ["Roadmapping", "Agile", "Jira"],            risk: "high"   },
  { id: 5,  name: "Sofia Martinez",  role: "Frontend Engineer", dept: "Engineering",  salary: 128000, status: "active",   start: "2022-05-18", avatar: "SM", email: "s.martinez@nexus.io",  location: "Austin",        perf: 91, skills: ["React", "TypeScript", "CSS"],              risk: "low"    },
  { id: 6,  name: "Liam Park",       role: "DevOps Engineer",   dept: "Engineering",  salary: 138000, status: "active",   start: "2021-09-30", avatar: "LP", email: "l.park@nexus.io",      location: "Seattle",       perf: 79, skills: ["AWS", "Terraform", "Docker"],              risk: "medium" },
  { id: 7,  name: "Nina Johansson",  role: "HR Manager",        dept: "People",       salary: 115000, status: "active",   start: "2020-02-14", avatar: "NJ", email: "n.johansson@nexus.io", location: "New York",      perf: 85, skills: ["Recruiting", "HRBP", "Culture"],           risk: "low"    },
  { id: 8,  name: "Derek Okonkwo",   role: "Backend Engineer",  dept: "Engineering",  salary: 132000, status: "on-leave", start: "2022-11-20", avatar: "DO", email: "d.okonkwo@nexus.io",   location: "San Francisco", perf: 88, skills: ["Rust", "PostgreSQL", "gRPC"],              risk: "medium" },
  { id: 9,  name: "Claire Dubois",   role: "Marketing Lead",    dept: "Marketing",    salary: 121000, status: "active",   start: "2023-01-09", avatar: "CD", email: "c.dubois@nexus.io",    location: "Chicago",       perf: 76, skills: ["SEO", "Growth", "Analytics"],              risk: "high"   },
  { id: 10, name: "Raj Patel",       role: "CTO",               dept: "Executive",    salary: 295000, status: "active",   start: "2017-08-01", avatar: "RP", email: "r.patel@nexus.io",     location: "San Francisco", perf: 98, skills: ["Strategy", "Architecture", "Leadership"],  risk: "low"    },
];

export const DEPT_COLORS = {
  Engineering: "#3b82f6",
  Design:      "#8b5cf6",
  Analytics:   "#06b6d4",
  Product:     "#f59e0b",
  People:      "#ec4899",
  Marketing:   "#f97316",
  Executive:   "#10b981",
};
