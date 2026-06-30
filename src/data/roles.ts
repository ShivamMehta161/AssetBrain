import type { RoleDef, RoleId } from "../types";

// End users of the Industrial Knowledge Intelligence platform.
// No personal names — login is purely role-based.
export const ROLES: RoleDef[] = [
  {
    id: "operator",
    title: "Field Technician / Operator",
    blurb:
      "On the plant floor. Asks the copilot for procedures, equipment history and safety steps — mobile-first.",
    initials: "FT",
    accent: "from-cyan-500 to-blue-600",
    home: "/copilot",
    capabilities: ["Ask Copilot", "View procedures", "Log observations", "See safety alerts"],
  },
  {
    id: "maintenance",
    title: "Maintenance Engineer",
    blurb:
      "Plans and executes maintenance. Uses RCA support, predictive recommendations and work-order intelligence.",
    initials: "ME",
    accent: "from-amber-500 to-orange-600",
    home: "/maintenance",
    capabilities: ["RCA support", "Work orders", "Predictive maintenance", "Equipment history"],
  },
  {
    id: "reliability",
    title: "Reliability / Asset Engineer",
    blurb:
      "Owns asset knowledge. Builds and curates the ontology and traces relationships across all document types.",
    initials: "RE",
    accent: "from-indigo-500 to-violet-600",
    home: "/ontology",
    capabilities: ["Ontology builder", "Knowledge graph", "Failure modes", "Document linkage"],
  },
  {
    id: "compliance",
    title: "Quality & Regulatory Officer",
    blurb:
      "Maps regulations to procedures, detects gaps and assembles audit-ready compliance evidence packages.",
    initials: "QC",
    accent: "from-emerald-500 to-teal-600",
    home: "/compliance",
    capabilities: ["Compliance mapping", "Gap detection", "Audit packages", "Deviation flags"],
  },
  {
    id: "safety",
    title: "Safety / HSE Officer",
    blurb:
      "Analyses incidents, near-misses and findings to surface systemic patterns and push proactive warnings.",
    initials: "HS",
    accent: "from-rose-500 to-red-600",
    home: "/lessons",
    capabilities: ["Lessons learned", "Incident patterns", "Near-miss analysis", "Proactive warnings"],
  },
  {
    id: "manager",
    title: "Plant Manager / Ops Head",
    blurb:
      "Sees the whole operation. Cross-functional KPIs, downtime risk and knowledge-coverage at a glance.",
    initials: "PM",
    accent: "from-sky-600 to-indigo-700",
    home: "/overview",
    capabilities: ["Executive overview", "All read access", "Cross-function KPIs", "Risk heatmap"],
  },
  {
    id: "admin",
    title: "Knowledge / Document Admin",
    blurb:
      "Onboards documents, configures ingestion pipelines and manages the agents that power the platform.",
    initials: "KA",
    accent: "from-slate-600 to-slate-800",
    home: "/documents",
    capabilities: ["Document ingestion", "Pipeline config", "Manage agents", "Full access"],
  },
];

export const ROLE_MAP: Record<RoleId, RoleDef> = ROLES.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<RoleId, RoleDef>
);
