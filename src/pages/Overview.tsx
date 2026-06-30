import {
  LayoutDashboard,
  FileStack,
  Network,
  Clock,
  AlertTriangle,
  ShieldAlert,
  TrendingDown,
  Boxes,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "../components/PageHeader";
import { SeverityBadge } from "../components/Badges";
import { useAuth } from "../context/AuthContext";
import { ROLE_MAP } from "../data/roles";
import { ANSWER_TREND, COVERAGE_BY_TYPE, KPIS, RCA_INSIGHTS, WORK_ORDERS } from "../data/mock";

interface KpiCard {
  label: string;
  value: string;
  sub: string;
  icon: typeof FileStack;
  tone: string;
}

const KPI_CARDS: KpiCard[] = [
  {
    label: "Documents indexed",
    value: KPIS.documentsIndexed.toLocaleString(),
    sub: `${KPIS.entitiesExtracted.toLocaleString()} entities extracted`,
    icon: FileStack,
    tone: "text-brand-600 bg-brand-50 dark:bg-brand-900/30 dark:text-brand-300",
  },
  {
    label: "Graph relationships",
    value: (KPIS.graphRelationships / 1_000_000).toFixed(2) + "M",
    sub: "Across all document types",
    icon: Network,
    tone: "text-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 dark:text-indigo-300",
  },
  {
    label: "Avg time to answer",
    value: `${KPIS.avgTimeToAnswerSec}s`,
    sub: `vs ${KPIS.legacySearchMinutes} min legacy search`,
    icon: Clock,
    tone: "text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-300",
  },
  {
    label: "Knowledge coverage",
    value: `${KPIS.knowledgeCoverage}%`,
    sub: "Of critical assets mapped",
    icon: Boxes,
    tone: "text-ember-600 bg-ember-50 dark:bg-ember-900/30 dark:text-ember-300",
  },
];

export function Overview() {
  const { user } = useAuth();
  const roleDef = user ? ROLE_MAP[user.role] : null;

  return (
    <div>
      <PageHeader
        title="Operations Overview"
        subtitle={roleDef ? `Signed in as ${roleDef.title}` : undefined}
        icon={<LayoutDashboard className="h-5 w-5" />}
        actions={
          <div className="flex gap-2">
            <span className="ui-pill bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
              <AlertTriangle className="h-3 w-3" /> {KPIS.downtimeRiskOpen} downtime risks
            </span>
            <span className="ui-pill bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
              <ShieldAlert className="h-3 w-3" /> {KPIS.complianceGaps} compliance gaps
            </span>
          </div>
        }
      />

      {/* KPI cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_CARDS.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="ui-card p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{k.label}</p>
                  <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{k.value}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${k.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-2 text-xs text-gray-400">{k.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Time-to-answer trend */}
        <div className="ui-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <TrendingDown className="h-4 w-4 text-emerald-500" />
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
              Time to answer — platform vs legacy search (min)
            </h3>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ANSWER_TREND} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
                <Line type="monotone" dataKey="legacy" stroke="#f59e0b" strokeWidth={2} dot={false} name="Legacy" />
                <Line type="monotone" dataKey="platform" stroke="#2451e0" strokeWidth={2.5} dot={{ r: 3 }} name="Platform" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Coverage by doc type */}
        <div className="ui-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <FileStack className="h-4 w-4 text-brand-500" />
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Knowledge coverage by document type (%)</h3>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COVERAGE_BY_TYPE} layout="vertical" margin={{ top: 0, right: 16, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="type"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  width={120}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Bar dataKey="coverage" radius={[0, 6, 6, 0]}>
                  {COVERAGE_BY_TYPE.map((d, i) => (
                    <Cell key={i} fill={d.coverage >= 85 ? "#10b981" : d.coverage >= 78 ? "#2451e0" : "#f59e0b"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Risk + insights */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="ui-card p-5">
          <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">Open downtime risks</h3>
          <div className="space-y-2">
            {WORK_ORDERS.filter((w) => w.status !== "closed").map((w) => (
              <div
                key={w.id}
                className="flex items-center gap-3 rounded-lg border border-gray-100 p-3 dark:border-gray-700"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-gray-400">{w.id}</span>
                    <SeverityBadge value={w.severity} />
                  </div>
                  <p className="truncate text-sm font-medium text-gray-800 dark:text-gray-200">{w.title}</p>
                  {w.predictedFailure && (
                    <p className="text-xs text-ember-600 dark:text-ember-400">⚠ {w.predictedFailure}</p>
                  )}
                </div>
                <span className="flex-shrink-0 rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                  {w.asset}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="ui-card p-5">
          <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">Latest RCA insights</h3>
          <div className="space-y-2">
            {RCA_INSIGHTS.map((r) => (
              <div key={r.id} className="rounded-lg border border-gray-100 p-3 dark:border-gray-700">
                <div className="mb-1 flex items-center gap-2">
                  <SeverityBadge value={r.severity} />
                  <span className="text-xs text-gray-400">{r.confidence}% confidence</span>
                </div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{r.title}</p>
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{r.rootCause}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
