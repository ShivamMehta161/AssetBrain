// ─────────────────────────────────────────────────────────────
// Domain types for the Industrial Knowledge Intelligence platform
// ─────────────────────────────────────────────────────────────

export type RoleId =
  | "operator"
  | "maintenance"
  | "reliability"
  | "compliance"
  | "safety"
  | "manager"
  | "admin";

export interface RoleDef {
  id: RoleId;
  title: string;
  blurb: string;
  /** Short tag shown on the avatar */
  initials: string;
  /** Tailwind gradient classes for the role avatar */
  accent: string;
  /** Capabilities granted to this role */
  capabilities: string[];
  /** Landing route after login */
  home: string;
}

export interface AuthUser {
  role: RoleId;
  title: string;
  /** A generic display handle — no personal names by design */
  handle: string;
}

// ── Documents ─────────────────────────────────────────────────
export type DocType =
  | "pid"
  | "drawing"
  | "work_order"
  | "procedure"
  | "inspection"
  | "incident"
  | "regulation"
  | "manual"
  | "spreadsheet"
  | "email";

export type IngestStatus = "indexed" | "processing" | "queued" | "failed";

export interface KnowledgeDoc {
  id: string;
  title: string;
  type: DocType;
  source: string;
  asset?: string;
  pages: number;
  entities: number;
  status: IngestStatus;
  confidence: number; // 0-100 extraction confidence
  updated: string; // ISO date
  tags: string[];
}

// ── Agents ────────────────────────────────────────────────────
export type AgentStatus = "active" | "idle" | "degraded" | "offline";

export interface KnowledgeAgent {
  id: string;
  name: string;
  mission: string;
  icon: string; // lucide icon key
  status: AgentStatus;
  accent: string; // tailwind color base e.g. "brand" | "ember" | "emerald"
  runs: number;
  successRate: number;
  avgLatencyMs: number;
  lastRun: string;
  capabilities: string[];
  sampleOutputs: string[];
}

// ── Maintenance / RCA ─────────────────────────────────────────
export type Severity = "critical" | "high" | "medium" | "low";

export interface WorkOrder {
  id: string;
  asset: string;
  title: string;
  status: "open" | "in_progress" | "closed";
  severity: Severity;
  opened: string;
  predictedFailure?: string;
  recommendation: string;
}

export interface RcaInsight {
  id: string;
  asset: string;
  title: string;
  severity: Severity;
  rootCause: string;
  contributingDocs: string[];
  confidence: number;
  recommendation: string;
}

// ── Compliance ────────────────────────────────────────────────
export type GapStatus = "compliant" | "gap" | "at_risk";

export interface ComplianceItem {
  id: string;
  regulation: string;
  clause: string;
  requirement: string;
  status: GapStatus;
  mappedProcedure?: string;
  evidence: number; // # of evidence docs
  lastReviewed: string;
}

// ── Lessons learned / Failure intelligence ────────────────────
export interface LessonItem {
  id: string;
  title: string;
  category: "incident" | "near_miss" | "non_conformance" | "audit_finding";
  severity: Severity;
  asset?: string;
  pattern: string;
  occurrences: number;
  recommendation: string;
  date: string;
}

// ── Ontology graph ────────────────────────────────────────────
export type OntologyNodeType =
  | "Asset"
  | "Document"
  | "Procedure"
  | "WorkOrder"
  | "Incident"
  | "Regulation"
  | "Personnel"
  | "Parameter"
  | "Specialty"
  | "FailureMode"
  | "Insight";

export interface OntologyNode {
  id: string;
  type: OntologyNodeType;
  label: string;
  r: number;
  data: Record<string, string>;
  detail?: string;
}

export interface OntologyEdge {
  from: string;
  to: string;
  label: string;
}

// ── Chat / copilot ────────────────────────────────────────────
export interface Citation {
  docId: string;
  title: string;
  page?: number;
  snippet: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  confidence?: number;
  agent?: string;
  timestamp: number;
}
