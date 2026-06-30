import { useMemo, useState } from "react";
import {
  FileStack,
  Search,
  UploadCloud,
  FileText,
  GitBranch,
  ClipboardList,
  ListChecks,
  ScanLine,
  AlertOctagon,
  Scale,
  BookOpen,
  Sheet,
  Mail,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { IngestBadge } from "../components/Badges";
import { DOCS } from "../data/mock";
import { useAuth } from "../context/AuthContext";
import type { DocType, KnowledgeDoc } from "../types";

const TYPE_META: Record<DocType, { label: string; icon: typeof FileText; tone: string }> = {
  pid: { label: "P&ID", icon: GitBranch, tone: "text-brand-600 bg-brand-50 dark:bg-brand-900/30 dark:text-brand-300" },
  drawing: { label: "Drawing", icon: GitBranch, tone: "text-brand-600 bg-brand-50 dark:bg-brand-900/30 dark:text-brand-300" },
  work_order: { label: "Work Order", icon: ClipboardList, tone: "text-ember-600 bg-ember-50 dark:bg-ember-900/30 dark:text-ember-300" },
  procedure: { label: "Procedure", icon: ListChecks, tone: "text-cyan-600 bg-cyan-50 dark:bg-cyan-900/30 dark:text-cyan-300" },
  inspection: { label: "Inspection", icon: ScanLine, tone: "text-violet-600 bg-violet-50 dark:bg-violet-900/30 dark:text-violet-300" },
  incident: { label: "Incident", icon: AlertOctagon, tone: "text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-300" },
  regulation: { label: "Regulation", icon: Scale, tone: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-300" },
  manual: { label: "Manual", icon: BookOpen, tone: "text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-300" },
  spreadsheet: { label: "Spreadsheet", icon: Sheet, tone: "text-teal-600 bg-teal-50 dark:bg-teal-900/30 dark:text-teal-300" },
  email: { label: "Email", icon: Mail, tone: "text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300" },
};

const FILTERS: { id: DocType | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pid", label: "P&IDs" },
  { id: "work_order", label: "Work Orders" },
  { id: "procedure", label: "Procedures" },
  { id: "inspection", label: "Inspections" },
  { id: "incident", label: "Incidents" },
  { id: "regulation", label: "Regulatory" },
  { id: "manual", label: "Manuals" },
  { id: "spreadsheet", label: "Spreadsheets" },
];

function DocRow({ doc }: { doc: KnowledgeDoc }) {
  const meta = TYPE_META[doc.type];
  const Icon = meta.icon;
  return (
    <div className="flex items-center gap-4 border-b border-gray-100 px-4 py-3 transition-colors last:border-0 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800/50">
      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${meta.tone}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate font-medium text-gray-900 dark:text-white">{doc.title}</span>
          {doc.asset && (
            <span className="flex-shrink-0 rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
              {doc.asset}
            </span>
          )}
        </div>
        <p className="truncate text-xs text-gray-400">
          {meta.label} · {doc.source} · {doc.pages} pages · {doc.entities} entities
        </p>
      </div>
      <div className="hidden flex-shrink-0 text-right sm:block">
        <p className="text-xs text-gray-400">Extraction</p>
        <p
          className={`text-sm font-semibold ${
            doc.confidence >= 90
              ? "text-emerald-600 dark:text-emerald-400"
              : doc.confidence >= 75
              ? "text-amber-600 dark:text-amber-400"
              : "text-gray-400"
          }`}
        >
          {doc.confidence ? `${doc.confidence}%` : "—"}
        </p>
      </div>
      <div className="flex-shrink-0">
        <IngestBadge value={doc.status} />
      </div>
    </div>
  );
}

export function Documents() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<DocType | "all">("all");

  const filtered = useMemo(() => {
    return DOCS.filter((d) => {
      if (filter !== "all" && d.type !== filter) return false;
      if (query && !`${d.title} ${d.asset ?? ""} ${d.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase()))
        return false;
      return true;
    });
  }, [query, filter]);

  return (
    <div>
      <PageHeader
        title="Document Intelligence"
        subtitle="Every ingested record — P&IDs, work orders, procedures, inspections, incidents and regulations — unified and queryable."
        icon={<FileStack className="h-5 w-5" />}
        actions={
          isAdmin && (
            <button className="ui-btn ui-btn-primary">
              <UploadCloud className="h-4 w-4" /> Ingest documents
            </button>
          )
        }
      />

      {isAdmin && (
        <div className="mb-5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50/60 px-6 py-7 text-center dark:border-gray-600 dark:bg-gray-800/40">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
            <UploadCloud className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Drop documents to start ingestion
          </p>
          <p className="text-xs text-gray-400">
            PDFs, P&IDs, scanned forms, spreadsheets and email archives — OCR + entity extraction run automatically.
          </p>
        </div>
      )}

      {/* Search + filters */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, asset tag or keyword…"
            className="ui-input pl-9"
          />
        </div>
      </div>
      <div className="ui-tabs-shell mb-4">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`ui-tab-btn ${filter === f.id ? "ui-tab-btn-active" : "ui-tab-btn-inactive"}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="ui-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-400">No documents match your filters.</div>
        ) : (
          filtered.map((d) => <DocRow key={d.id} doc={d} />)
        )}
      </div>
    </div>
  );
}
