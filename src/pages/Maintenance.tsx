import { Wrench, Brain, FileText, TrendingUp, Lightbulb } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { SeverityBadge } from "../components/Badges";
import { RCA_INSIGHTS, WORK_ORDERS } from "../data/mock";

const STATUS_LABEL: Record<string, string> = {
  open: "Open",
  in_progress: "In progress",
  closed: "Closed",
};

export function Maintenance() {
  return (
    <div>
      <PageHeader
        title="Maintenance Intelligence & RCA"
        subtitle="Fuses work-order history, failure records, OEM manuals and live conditions into predictions and root-cause analysis."
        icon={<Wrench className="h-5 w-5" />}
      />

      {/* RCA insights */}
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
        <Brain className="h-4 w-4 text-ember-500" /> Root-cause analysis
      </h2>
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {RCA_INSIGHTS.map((r) => (
          <div key={r.id} className="ui-card p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs text-gray-400">{r.id} · {r.asset}</span>
              <SeverityBadge value={r.severity} />
            </div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">{r.title}</h3>

            <div className="mt-3 rounded-lg bg-rose-50/60 p-3 dark:bg-rose-900/15">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Root cause
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-700 dark:text-gray-300">{r.rootCause}</p>
            </div>

            <div className="mt-3 rounded-lg bg-emerald-50/60 p-3 dark:bg-emerald-900/15">
              <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                <Lightbulb className="h-3 w-3" /> Recommendation
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-700 dark:text-gray-300">{r.recommendation}</p>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Evidence</span>
                {r.contributingDocs.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1 rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                  >
                    <FileText className="h-2.5 w-2.5" /> {d}
                  </span>
                ))}
              </div>
              <span className="text-xs font-semibold text-brand-600 dark:text-brand-300">
                {r.confidence}% conf.
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Predictive work orders */}
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
        <TrendingUp className="h-4 w-4 text-brand-500" /> Predictive work orders
      </h2>
      <div className="ui-card overflow-hidden">
        <div className="hidden grid-cols-12 gap-3 border-b border-gray-100 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:border-gray-700 sm:grid">
          <div className="col-span-2">Work Order</div>
          <div className="col-span-4">Issue</div>
          <div className="col-span-3">Prediction</div>
          <div className="col-span-3">Recommendation</div>
        </div>
        {WORK_ORDERS.map((w) => (
          <div
            key={w.id}
            className="grid grid-cols-1 gap-3 border-b border-gray-100 px-4 py-3 last:border-0 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800/50 sm:grid-cols-12"
          >
            <div className="sm:col-span-2">
              <p className="font-mono text-xs text-gray-500 dark:text-gray-400">{w.id}</p>
              <p className="text-xs font-medium text-gray-800 dark:text-gray-200">{w.asset}</p>
              <span className="mt-1 inline-block text-[10px] text-gray-400">{STATUS_LABEL[w.status]}</span>
            </div>
            <div className="sm:col-span-4">
              <div className="mb-1">
                <SeverityBadge value={w.severity} />
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{w.title}</p>
            </div>
            <div className="sm:col-span-3">
              {w.predictedFailure ? (
                <p className="text-xs text-ember-600 dark:text-ember-400">⚠ {w.predictedFailure}</p>
              ) : (
                <p className="text-xs text-gray-400">—</p>
              )}
            </div>
            <div className="sm:col-span-3">
              <p className="text-xs text-gray-600 dark:text-gray-300">{w.recommendation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
