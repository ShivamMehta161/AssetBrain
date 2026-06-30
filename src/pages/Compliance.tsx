import { ShieldCheck, FileCheck2, AlertTriangle, FileText, Download } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { GapBadge } from "../components/Badges";
import { COMPLIANCE } from "../data/mock";

export function Compliance() {
  const compliant = COMPLIANCE.filter((c) => c.status === "compliant").length;
  const atRisk = COMPLIANCE.filter((c) => c.status === "at_risk").length;
  const gaps = COMPLIANCE.filter((c) => c.status === "gap").length;

  const summary = [
    { label: "Compliant", value: compliant, tone: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-300" },
    { label: "At risk", value: atRisk, tone: "text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-300" },
    { label: "Gaps", value: gaps, tone: "text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-300" },
  ];

  return (
    <div>
      <PageHeader
        title="Quality & Regulatory Compliance"
        subtitle="Regulations mapped to live procedures and equipment states — gaps flagged before they escalate."
        icon={<ShieldCheck className="h-5 w-5" />}
        actions={
          <button className="ui-btn ui-btn-secondary">
            <Download className="h-4 w-4" /> Audit evidence pack
          </button>
        }
      />

      <div className="mb-6 grid grid-cols-3 gap-4">
        {summary.map((s) => (
          <div key={s.label} className="ui-card p-5 text-center">
            <div className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl ${s.tone}`}>
              {s.label === "Compliant" ? (
                <FileCheck2 className="h-5 w-5" />
              ) : (
                <AlertTriangle className="h-5 w-5" />
              )}
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="ui-card overflow-hidden">
        <div className="hidden grid-cols-12 gap-3 border-b border-gray-100 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:border-gray-700 md:grid">
          <div className="col-span-3">Regulation / Clause</div>
          <div className="col-span-4">Requirement</div>
          <div className="col-span-2">Mapped procedure</div>
          <div className="col-span-1 text-center">Evidence</div>
          <div className="col-span-2 text-right">Status</div>
        </div>
        {COMPLIANCE.map((c) => (
          <div
            key={c.id}
            className="grid grid-cols-1 gap-3 border-b border-gray-100 px-4 py-3 last:border-0 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800/50 md:grid-cols-12"
          >
            <div className="md:col-span-3">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{c.regulation}</p>
              <p className="text-xs text-gray-400">{c.clause}</p>
            </div>
            <div className="md:col-span-4">
              <p className="text-sm text-gray-700 dark:text-gray-300">{c.requirement}</p>
              <p className="mt-0.5 text-[11px] text-gray-400">Last reviewed {c.lastReviewed}</p>
            </div>
            <div className="md:col-span-2">
              {c.mappedProcedure ? (
                <span className="inline-flex items-center gap-1 text-xs text-brand-600 dark:text-brand-300">
                  <FileText className="h-3 w-3" /> {c.mappedProcedure}
                </span>
              ) : (
                <span className="text-xs text-rose-500">No mapping</span>
              )}
            </div>
            <div className="md:col-span-1 md:text-center">
              <span
                className={`text-sm font-semibold ${
                  c.evidence === 0 ? "text-rose-500" : "text-gray-700 dark:text-gray-300"
                }`}
              >
                {c.evidence}
              </span>
            </div>
            <div className="md:col-span-2 md:text-right">
              <GapBadge value={c.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
