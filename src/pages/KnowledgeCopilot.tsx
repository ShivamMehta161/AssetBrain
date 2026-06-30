import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, FileText, Loader2, MessagesSquare, Send, Sparkles, User } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { answerQuery, SUGGESTED_PROMPTS } from "../lib/copilot";
import { AGENTS } from "../data/mock";
import type { ChatMessage } from "../types";

function rich(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*") && p.endsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
    return <span key={i}>{p}</span>;
  });
}

export function KnowledgeCopilot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = useCallback(
    (text: string) => {
      const q = text.trim();
      if (!q || loading) return;
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", content: q, timestamp: Date.now() }]);
      setInput("");
      setLoading(true);
      setTimeout(() => {
        const res = answerQuery(q);
        setMessages((m) => [
          ...m,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content: res.answer,
            citations: res.citations,
            confidence: res.confidence,
            agent: res.agent,
            timestamp: Date.now(),
          },
        ]);
        setLoading(false);
      }, 700);
    },
    [loading]
  );

  const copilotAgent = AGENTS.find((a) => a.id === "AGT-COPILOT");

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PageHeader
        title="Expert Knowledge Copilot"
        subtitle="Ask anything across the full document corpus — answers are grounded with citations, confidence and source links."
        icon={<MessagesSquare className="h-5 w-5" />}
        actions={
          copilotAgent && (
            <span className="ui-pill bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {copilotAgent.successRate}% answer quality
            </span>
          )
        }
      />

      <div className="ui-card flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Messages */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5">
          {messages.length === 0 && (
            <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-ember-50 dark:from-brand-900/30 dark:to-ember-900/20">
                <Sparkles className="h-8 w-8 text-brand-500" />
              </div>
              <h3 className="mb-1 text-lg font-semibold text-gray-900 dark:text-white">
                What do you need to know?
              </h3>
              <p className="mb-6 max-w-md text-sm text-gray-500 dark:text-gray-400">
                I retrieve from P&amp;IDs, OEM manuals, work orders, procedures, inspection and incident records —
                then answer in plain language with the exact sources.
              </p>
              <div className="grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
                {SUGGESTED_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => send(p)}
                    className="rounded-xl border border-gray-200 px-4 py-3 text-left text-sm text-gray-700 transition-all hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-brand-700 dark:hover:bg-brand-900/20"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-ember-100 dark:from-brand-900/40 dark:to-ember-900/30">
                  <Bot className="h-4 w-4 text-brand-600 dark:text-brand-300" />
                </div>
              )}
              <div className="max-w-[78%] space-y-2">
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-brand-600 text-white"
                      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{rich(m.content)}</div>
                </div>

                {m.role === "assistant" && (
                  <div className="flex flex-wrap items-center gap-2">
                    {m.confidence !== undefined && (
                      <span className="ui-pill bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                        {m.confidence}% confidence
                      </span>
                    )}
                    {m.agent && (
                      <span className="ui-pill bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                        <Bot className="h-3 w-3" /> {m.agent}
                      </span>
                    )}
                  </div>
                )}

                {m.citations && m.citations.length > 0 && (
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {m.citations.map((c, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-700 dark:bg-gray-800/60"
                      >
                        <div className="flex items-center gap-1.5">
                          <FileText className="h-3.5 w-3.5 flex-shrink-0 text-brand-500" />
                          <span className="truncate text-xs font-medium text-gray-800 dark:text-gray-200">
                            {c.title}
                          </span>
                          {c.page !== undefined && (
                            <span className="ml-auto flex-shrink-0 text-[10px] text-gray-400">p.{c.page}</span>
                          )}
                        </div>
                        <p className="mt-1 text-[11px] italic leading-snug text-gray-500 dark:text-gray-400">
                          “{c.snippet}”
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {m.role === "user" && (
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700">
                  <User className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-ember-100 dark:from-brand-900/40 dark:to-ember-900/30">
                <Bot className="h-4 w-4 text-brand-600 dark:text-brand-300" />
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl bg-gray-100 px-4 py-3 dark:bg-gray-800">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:300ms]" />
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">Retrieving and grounding answer…</span>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 p-4 dark:border-gray-700">
          <div className="flex items-end gap-2 rounded-xl border border-gray-200 bg-gray-50/60 px-3 py-2 transition-all focus-within:border-brand-400 focus-within:bg-white dark:border-gray-600 dark:bg-gray-800 dark:focus-within:border-brand-500">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Ask about an asset, procedure, failure or regulation…"
              className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-white"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || loading}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white transition-all hover:bg-brand-700 disabled:opacity-30"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
