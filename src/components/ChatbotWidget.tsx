import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bot,
  FileText,
  Loader2,
  Maximize2,
  Minimize2,
  Send,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";
import type { ChatMessage } from "../types";
import { answerQuery, SUGGESTED_PROMPTS } from "../lib/copilot";

function ConfidenceBadge({ value }: { value: number }) {
  const tone =
    value >= 90
      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
      : value >= 78
      ? "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
      : "bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300";
  return <span className={`ui-pill ${tone}`}>{value}% confidence</span>;
}

function renderRich(text: string) {
  // minimal **bold** + *italic* rendering
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**"))
      return (
        <strong key={i} className="font-semibold">
          {p.slice(2, -2)}
        </strong>
      );
    if (p.startsWith("*") && p.endsWith("*"))
      return (
        <em key={i} className="italic">
          {p.slice(1, -1)}
        </em>
      );
    return <span key={i}>{p}</span>;
  });
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 60);
  }, [open]);

  const send = useCallback(
    (text: string) => {
      const q = text.trim();
      if (!q || loading) return;
      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: q,
        timestamp: Date.now(),
      };
      setMessages((m) => [...m, userMsg]);
      setInput("");
      setLoading(true);

      // Simulate retrieval + generation latency
      setTimeout(() => {
        const res = answerQuery(q);
        const botMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: res.answer,
          citations: res.citations,
          confidence: res.confidence,
          agent: res.agent,
          timestamp: Date.now(),
        };
        setMessages((m) => [...m, botMsg]);
        setLoading(false);
      }, 700);
    },
    [loading]
  );

  // Closed state — floating action button
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-ember-500 text-white shadow-lg shadow-brand-500/30 transition-all hover:scale-110 hover:shadow-xl active:scale-95"
        title="Ask the Knowledge Copilot"
      >
        <Sparkles className="h-6 w-6 transition-transform group-hover:rotate-12" />
        <span className="absolute -right-1 -top-1 flex h-4 w-4">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-300 opacity-60" />
          <span className="relative inline-flex h-4 w-4 rounded-full bg-ember-400" />
        </span>
      </button>
    );
  }

  const w = expanded ? "w-[460px]" : "w-[384px]";
  const h = expanded ? "h-[80vh]" : "h-[560px]";

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 ${w} ${h} flex max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-black/10 animate-scale-in dark:border-gray-700 dark:bg-gray-900`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 bg-gradient-to-r from-brand-600 to-ember-500 px-4 py-3 dark:border-gray-700">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">Knowledge Copilot</h3>
            <p className="text-[11px] text-white/75">Grounded answers with citations</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
              title="Clear"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={() => setExpanded((e) => !e)}
            className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            title={expanded ? "Collapse" : "Expand"}
          >
            {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            title="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto bg-white p-4 dark:bg-gray-900">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center px-2 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-ember-50 dark:from-brand-900/30 dark:to-ember-900/20">
              <Sparkles className="h-7 w-7 text-brand-500" />
            </div>
            <h4 className="mb-1 text-base font-semibold text-gray-900 dark:text-white">
              Ask about any asset or document
            </h4>
            <p className="mb-5 max-w-[280px] text-sm text-gray-500 dark:text-gray-400">
              I search P&amp;IDs, work orders, procedures, inspections and incidents — and cite my sources.
            </p>
            <div className="grid w-full gap-2">
              {SUGGESTED_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="rounded-xl border border-gray-200 px-3.5 py-2.5 text-left text-sm text-gray-700 transition-all hover:border-brand-300 hover:bg-brand-50/50 dark:border-gray-700 dark:text-gray-300 dark:hover:border-brand-700 dark:hover:bg-brand-900/20"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex gap-2.5 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "assistant" && (
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-ember-100 dark:from-brand-900/40 dark:to-ember-900/30">
                <Bot className="h-4 w-4 text-brand-600 dark:text-brand-300" />
              </div>
            )}
            <div className="max-w-[85%] space-y-2">
              <div
                className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                  m.role === "user"
                    ? "bg-brand-600 text-white"
                    : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100"
                }`}
              >
                <div className="whitespace-pre-wrap">{renderRich(m.content)}</div>
              </div>

              {m.role === "assistant" && (m.confidence || m.agent) && (
                <div className="flex flex-wrap items-center gap-2 pl-0.5">
                  {m.confidence !== undefined && <ConfidenceBadge value={m.confidence} />}
                  {m.agent && (
                    <span className="ui-pill bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                      <Bot className="h-3 w-3" /> {m.agent}
                    </span>
                  )}
                </div>
              )}

              {m.citations && m.citations.length > 0 && (
                <div className="space-y-1.5 pl-0.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Sources</p>
                  {m.citations.map((c, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2 dark:border-gray-700 dark:bg-gray-800/60"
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
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700">
                <User className="h-4 w-4 text-gray-600 dark:text-gray-300" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-2.5">
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-100 to-ember-100 dark:from-brand-900/40 dark:to-ember-900/30">
              <Bot className="h-4 w-4 text-brand-600 dark:text-brand-300" />
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl bg-gray-100 px-4 py-3 dark:bg-gray-800">
              <div className="flex gap-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:0ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:150ms]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:300ms]" />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">Searching knowledge graph…</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 p-3 dark:border-gray-700">
        <div className="flex items-end gap-2 rounded-xl border border-gray-200 bg-gray-50/60 px-3 py-2 transition-all focus-within:border-brand-400 focus-within:bg-white dark:border-gray-600 dark:bg-gray-800 dark:focus-within:border-brand-500">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            placeholder="Ask about an asset, procedure or document…"
            className="max-h-24 min-h-[36px] flex-1 resize-none bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-white"
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white transition-all hover:bg-brand-700 disabled:opacity-30"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
