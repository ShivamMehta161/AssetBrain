import { Lightbulb, AlertOctagon, ShieldAlert, FileWarning, ClipboardCheck, Repeat, ArrowRight } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { SeverityBadge } from "../components/Badges";
import { LESSONS } from "../data/mock";
import type { LessonItem } from "../types";

const CAT_META: Record<
  LessonItem["category"],
  { label: string; icon: typeof AlertOctagon; tone: string }
> = {
  incident: { label: "Incident", icon: AlertOctagon, tone: "text-rose-600 bg-rose-50 dark:bg-rose-900/30 dark:text-rose-300" },
  near_miss: { label: "Near miss", icon: ShieldAlert, tone: "text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-300" },
  non_conformance: { label: "Non-conformance", icon: FileWarning, tone: "text-orange-600 bg-orange-50 dark:bg-orange-900/30 dark:text-orange-300" },
  audit_finding: { label: "Audit finding", icon: ClipboardCheck, tone: "text-violet-600 bg-violet-50 dark:bg-violet-900/30 dark:text-violet-300" },
};

export function LessonsLearned() {
  const totalOccurrences = LESSONS.reduce((s, l) => s + l.occurrences, 0);

  return (
    <div>
      <PageHeader
        title="Lessons Learned & Failure Intelligence"
        subtitle="Systemic patterns mined across incidents, near-misses, non-conformances and audit findings — with proactive warnings."
        icon={<Lightbulb className="h-5 w-5" />}
        actions={
          <span className="ui-pill bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
            <Repeat className="h-3 w-3" /> {totalOccurrences} recurring signals
          </span>
        }
      />

      {/* Proactive warning banner */}
      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-ember-200 bg-ember-50/70 p-4 dark:border-ember-800 dark:bg-ember-900/20">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-ember-500 text-white">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ember-800 dark:text-ember-200">
            Proactive warning — rotating equipment failure pattern forming
          </p>
          <p className="text-xs text-ember-700/80 dark:text-ember-300/80">
            Conditions on <strong>Compressor C-300</strong> match the recurring seal/bearing pattern previously seen on
            P-101A. The engine has pushed an alert to the maintenance and reliability teams.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {LESSONS.map((l) => {
          const meta = CAT_META[l.category];
          const Icon = meta.icon;
          return (
            <div key={l.id} className="ui-card p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className={`ui-pill ${meta.tone}`}>
                  <Icon className="h-3 w-3" /> {meta.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                    <Repeat className="h-3 w-3" /> {l.occurrences}×
                  </span>
                  <SeverityBadge value={l.severity} />
                </div>
              </div>

              <h3 className="text-sm font-bold text-gray-900 dark:text-white">{l.title}</h3>
              {l.asset && (
                <span className="mt-1 inline-block rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                  {l.asset}
                </span>
              )}

              <div className="mt-3 rounded-lg bg-gray-50 p-3 dark:bg-gray-800/60">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Systemic pattern</p>
                <p className="mt-0.5 text-xs leading-relaxed text-gray-700 dark:text-gray-300">{l.pattern}</p>
              </div>

              <div className="mt-3 flex items-start gap-1.5 text-xs text-emerald-700 dark:text-emerald-300">
                <ArrowRight className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                <span>{l.recommendation}</span>
              </div>
              <p className="mt-2 text-[10px] text-gray-400">Identified {l.date}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
