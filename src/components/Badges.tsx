import type { AgentStatus, GapStatus, IngestStatus, Severity } from "../types";

const SEVERITY: Record<Severity, string> = {
  critical: "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  high: "bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  medium: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  low: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export function SeverityBadge({ value }: { value: Severity }) {
  return <span className={`ui-pill capitalize ${SEVERITY[value]}`}>{value}</span>;
}

const INGEST: Record<IngestStatus, { c: string; label: string }> = {
  indexed: { c: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300", label: "Indexed" },
  processing: { c: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300", label: "Processing" },
  queued: { c: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300", label: "Queued" },
  failed: { c: "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300", label: "Failed" },
};

export function IngestBadge({ value }: { value: IngestStatus }) {
  const s = INGEST[value];
  return <span className={`ui-pill ${s.c}`}>{s.label}</span>;
}

const GAP: Record<GapStatus, { c: string; label: string }> = {
  compliant: { c: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300", label: "Compliant" },
  at_risk: { c: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300", label: "At risk" },
  gap: { c: "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300", label: "Gap" },
};

export function GapBadge({ value }: { value: GapStatus }) {
  const s = GAP[value];
  return <span className={`ui-pill ${s.c}`}>{s.label}</span>;
}

const AGENT: Record<AgentStatus, { c: string; label: string }> = {
  active: { c: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300", label: "Active" },
  idle: { c: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300", label: "Idle" },
  degraded: { c: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300", label: "Degraded" },
  offline: { c: "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300", label: "Offline" },
};

export function AgentStatusBadge({ value }: { value: AgentStatus }) {
  const s = AGENT[value];
  return (
    <span className={`ui-pill ${s.c}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
}
