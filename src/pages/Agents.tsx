import {
  Bot,
  Network,
  MessagesSquare,
  Wrench,
  ShieldCheck,
  Lightbulb,
  Activity,
  Gauge,
  Timer,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { AgentStatusBadge } from "../components/Badges";
import { AGENTS } from "../data/mock";

const ICONS: Record<string, LucideIcon> = {
  Network,
  MessagesSquare,
  Wrench,
  ShieldCheck,
  Lightbulb,
};

const ACCENT: Record<string, string> = {
  brand: "from-brand-500 to-brand-700",
  emerald: "from-emerald-500 to-teal-600",
  ember: "from-ember-500 to-orange-600",
  teal: "from-teal-500 to-cyan-600",
  rose: "from-rose-500 to-red-600",
};

export function Agents() {
  return (
    <div>
      <PageHeader
        title="Knowledge Agents"
        subtitle="Each problem is solved by a dedicated agent. Their outputs are stitched together by the ontology builder."
        icon={<Bot className="h-5 w-5" />}
        actions={
          <span className="ui-pill bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
            <Activity className="h-3 w-3" /> {AGENTS.filter((a) => a.status === "active").length} active
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {AGENTS.map((agent) => {
          const Icon = ICONS[agent.icon] ?? Bot;
          return (
            <div key={agent.id} className="ui-card flex flex-col p-5">
              <div className="mb-3 flex items-start gap-3">
                <div
                  className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${
                    ACCENT[agent.accent] ?? ACCENT.brand
                  } text-white shadow-sm`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold leading-tight text-gray-900 dark:text-white">{agent.name}</h3>
                    <AgentStatusBadge value={agent.status} />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">{agent.mission}</p>
                </div>
              </div>

              {/* Metrics */}
              <div className="mb-3 grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-gray-50 p-2.5 text-center dark:bg-gray-800/60">
                  <Gauge className="mx-auto mb-1 h-3.5 w-3.5 text-emerald-500" />
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{agent.successRate}%</p>
                  <p className="text-[10px] text-gray-400">success</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-2.5 text-center dark:bg-gray-800/60">
                  <Timer className="mx-auto mb-1 h-3.5 w-3.5 text-brand-500" />
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {(agent.avgLatencyMs / 1000).toFixed(1)}s
                  </p>
                  <p className="text-[10px] text-gray-400">avg latency</p>
                </div>
                <div className="rounded-lg bg-gray-50 p-2.5 text-center dark:bg-gray-800/60">
                  <Activity className="mx-auto mb-1 h-3.5 w-3.5 text-ember-500" />
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{agent.runs.toLocaleString()}</p>
                  <p className="text-[10px] text-gray-400">runs</p>
                </div>
              </div>

              {/* Capabilities */}
              <div className="mb-3 flex flex-wrap gap-1.5">
                {agent.capabilities.map((c) => (
                  <span
                    key={c}
                    className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-300"
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Sample outputs */}
              <div className="mt-auto space-y-1.5 border-t border-gray-100 pt-3 dark:border-gray-700">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Recent output</p>
                {agent.sampleOutputs.map((o, i) => (
                  <div key={i} className="flex items-start gap-1.5 text-xs text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-emerald-500" />
                    <span>{o}</span>
                  </div>
                ))}
                <p className="pt-1 text-[10px] text-gray-400">Last run {agent.lastRun}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
