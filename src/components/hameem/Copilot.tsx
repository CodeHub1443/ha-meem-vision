import { Sparkles, X, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

const suggestions = [
  "Why is Factory 7 behind?",
  "Which buyers are becoming risky?",
  "Show factories below 80% efficiency.",
  "Summarize yesterday's operations.",
  "Predict next week's bottlenecks.",
  "Why did margin decrease this week?",
];

const canned = `Factory 7 is running 8 points below plan today. The primary cause is a cutting-department bottleneck: two Gerber cutters went offline at 04:12, and the standby operator was reassigned to Line 3 last week. Downstream sewing lines starved for 1h 20m.

Recommendation: authorise Line 3 reallocation of 22 operators back to cutting for this shift. Projected recovery: 6 points by end of day, and the H&M shipment scheduled for Thursday remains on plan.`;

export function Copilot({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!typing) return;
    let i = 0;
    const t = setInterval(() => {
      i += 3;
      setAnswer(canned.slice(0, i));
      if (i >= canned.length) {
        setTyping(false);
        clearInterval(t);
      }
    }, 12);
    return () => clearInterval(t);
  }, [typing]);

  const ask = (text: string) => {
    setQ(text);
    setAnswer("");
    setTyping(true);
  };

  return (
    <>
      {/* FAB */}
      {!open && (
        <button
          onClick={() => (onClose as any)()}
          className="fixed bottom-8 right-8 z-40 group"
          aria-label="Open AI Copilot"
        >
          <span className="absolute inset-0 rounded-full bg-copper/30 blur-xl group-hover:bg-copper/50 transition-all" />
          <span className="relative flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-ink text-primary-foreground shadow-float text-[13px] font-medium">
            <Sparkles className="w-4 h-4 text-copper-glow" strokeWidth={1.8} />
            AI Copilot
          </span>
        </button>
      )}

      {/* Panel */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          onClick={onClose}
          className={`absolute inset-0 bg-ink/20 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-full max-w-[520px] glass shadow-float flex flex-col transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b hairline">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-ink flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-copper-glow" strokeWidth={1.8}/>
              </div>
              <div>
                <div className="text-[13px] font-medium text-ink">Ha-Meem Copilot</div>
                <div className="text-[10px] text-ink-mute uppercase tracking-wider">
                  Trained on your enterprise
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg hover:bg-surface-2 flex items-center justify-center"
            >
              <X className="w-4 h-4 text-ink-soft" strokeWidth={1.6}/>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {!q && (
              <>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-ink-mute mb-3 font-medium">
                    Good morning, Mr. Sajib
                  </div>
                  <p className="font-display text-2xl text-ink leading-snug">
                    Ask anything about your 26 factories, buyers, or operations.
                  </p>
                </div>
                <div className="space-y-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => ask(s)}
                      className="w-full text-left px-4 py-3 rounded-xl border hairline bg-card hover:border-copper/40 hover:bg-copper-tint transition-all text-[13px] text-ink-soft"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </>
            )}

            {q && (
              <div className="space-y-5 animate-float-in">
                <div className="flex justify-end">
                  <div className="max-w-[85%] px-4 py-2.5 rounded-2xl rounded-br-md bg-ink text-primary-foreground text-[13px]">
                    {q}
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-copper-tint flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-copper" strokeWidth={1.8}/>
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] text-ink leading-relaxed whitespace-pre-line">
                      {answer}
                      {typing && (
                        <span className="inline-block w-1.5 h-4 -mb-0.5 ml-0.5 bg-copper animate-pulse" />
                      )}
                    </div>
                    {!typing && answer && (
                      <div className="mt-4 flex gap-2">
                        <button className="px-3 py-1.5 rounded-lg bg-ink text-primary-foreground text-[11px] font-medium">
                          Approve reallocation
                        </button>
                        <button className="px-3 py-1.5 rounded-lg border hairline text-[11px] font-medium text-ink-soft hover:bg-surface-2">
                          Show plan
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t hairline p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (q.trim()) ask(q);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border hairline bg-card focus-within:border-copper/40 transition-colors"
            >
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Ask Copilot…"
                className="flex-1 bg-transparent text-[13px] text-ink placeholder:text-ink-mute focus:outline-none"
              />
              <button
                type="submit"
                className="w-7 h-7 rounded-lg bg-ink text-primary-foreground flex items-center justify-center hover:bg-ink-soft"
              >
                <ArrowUp className="w-3.5 h-3.5" strokeWidth={2}/>
              </button>
            </form>
          </div>
        </aside>
      </div>
    </>
  );
}
