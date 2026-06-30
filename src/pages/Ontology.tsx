import { useState } from "react";
import { Network, X, ArrowRight, Info } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { OntologyGraph, NODE_COLORS } from "../components/OntologyGraph";
import { ONTOLOGY_EDGES, ONTOLOGY_NODES } from "../data/mock";
import type { OntologyNodeType } from "../types";

const TYPE_HINT: Record<OntologyNodeType, string> = {
  Asset: "Physical equipment",
  Document: "Source record",
  Procedure: "SOP / instruction",
  WorkOrder: "Maintenance task",
  Incident: "Event / failure",
  Regulation: "Compliance requirement",
  Personnel: "Role / owner",
  Parameter: "Monitored signal",
  Specialty: "Discipline",
  FailureMode: "Failure mechanism",
  Insight: "Agent-generated finding",
};

export function Ontology() {
  const [selectedId, setSelectedId] = useState<string | null>("insight_rca");

  const node = ONTOLOGY_NODES.find((n) => n.id === selectedId) || null;
  const relations = node
    ? ONTOLOGY_EDGES.filter((e) => e.from === node.id || e.to === node.id).map((e) => {
        const otherId = e.from === node.id ? e.to : e.from;
        const other = ONTOLOGY_NODES.find((n) => n.id === otherId)!;
        const dir = e.from === node.id ? "out" : "in";
        return { other, label: e.label, dir };
      })
    : [];

  const typesPresent = Array.from(new Set(ONTOLOGY_NODES.map((n) => n.type)));

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PageHeader
        title="Ontology Builder"
        subtitle="The relationship builder — how every agent's output connects across documents, assets, failures and regulations."
        icon={<Network className="h-5 w-5" />}
        actions={
          <span className="ui-pill bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
            {ONTOLOGY_NODES.length} entities · {ONTOLOGY_EDGES.length} relationships
          </span>
        }
      />

      <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
        {/* Graph */}
        <div className="ui-card relative flex min-h-[420px] flex-1 flex-col overflow-hidden">
          <div className="flex flex-wrap items-center gap-2 border-b border-gray-100 px-4 py-2.5 dark:border-gray-700">
            <Info className="h-3.5 w-3.5 text-gray-400" />
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Drag nodes · scroll to zoom · click to inspect relationships
            </span>
            <div className="ml-auto flex flex-wrap gap-x-3 gap-y-1">
              {typesPresent.map((t) => (
                <span key={t} className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: NODE_COLORS[t] }} />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="min-h-0 flex-1">
            <OntologyGraph
              nodes={ONTOLOGY_NODES}
              edges={ONTOLOGY_EDGES}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>
        </div>

        {/* Detail panel */}
        <div className="ui-card flex w-full flex-col overflow-hidden lg:w-[360px]">
          {!node ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <Network className="mb-3 h-10 w-10 text-gray-300 dark:text-gray-600" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Select a node to inspect its attributes and relationships.
              </p>
            </div>
          ) : (
            <>
              <div
                className="px-5 pb-4 pt-5"
                style={{ borderTop: `3px solid ${NODE_COLORS[node.type]}` }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span
                      className="text-[11px] font-semibold uppercase tracking-wider"
                      style={{ color: NODE_COLORS[node.type] }}
                    >
                      {node.type} · {TYPE_HINT[node.type]}
                    </span>
                    <h3 className="mt-0.5 text-lg font-bold text-gray-900 dark:text-white">{node.label}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedId(null)}
                    className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 pb-5">
                {node.detail && (
                  <p className="rounded-lg border border-gray-100 bg-gray-50 p-3 text-xs leading-relaxed text-gray-600 dark:border-gray-700 dark:bg-gray-800/60 dark:text-gray-300">
                    {node.detail}
                  </p>
                )}

                <div>
                  <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Attributes
                  </h4>
                  <div className="space-y-1">
                    {Object.entries(node.data).map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between border-b border-gray-100 py-1.5 text-sm last:border-0 dark:border-gray-800"
                      >
                        <span className="text-gray-500 dark:text-gray-400">{k}</span>
                        <span className="font-medium text-gray-900 dark:text-white">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Relationships ({relations.length})
                  </h4>
                  <div className="space-y-1.5">
                    {relations.map((r, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedId(r.other.id)}
                        className="flex w-full items-center gap-2.5 rounded-lg border border-gray-200 px-3 py-2 text-left transition-colors hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-700 dark:hover:border-brand-700 dark:hover:bg-brand-900/20"
                      >
                        <span
                          className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                          style={{ background: NODE_COLORS[r.other.type] }}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 text-[11px] text-gray-400">
                            {r.dir === "out" ? (
                              <ArrowRight className="h-3 w-3" />
                            ) : (
                              <ArrowRight className="h-3 w-3 rotate-180" />
                            )}
                            {r.label}
                          </div>
                          <p className="truncate text-sm font-medium text-gray-800 dark:text-gray-200">
                            {r.other.label}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
