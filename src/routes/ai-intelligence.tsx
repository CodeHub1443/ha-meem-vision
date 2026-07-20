import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, TrendingUp, Ship, Users, DollarSign, Brain, Cpu } from "lucide-react";
import { Shell, PageHeader, SectionHeader } from "@/components/hameem/Shell";

export const Route = createFileRoute("/ai-intelligence")({
  component: AIPage,
  head: () => ({ meta: [{ title: "AI Intelligence — Ha-Meem OS" }, { name: "description", content: "The AI brain of Ha-Meem OS: predictions, forecasts, and recommendations." }] }),
});

const predictions = [
  { icon: TrendingUp, title: "Demand Forecast — Q4 Denim", body: "Uniqlo and Levi's reorder probability at 84%. Reserve 3.2M yd capacity in Sep.", conf: 84 },
  { icon: Ship, title: "Shipment Risk — Week 31", body: "3 orders at moderate risk. F17 wet-processing is the shared constraint.", conf: 76 },
  { icon: Users, title: "Workforce Optimisation", body: "Rebalance 340 operators across F07, F12, F17 for +2.4 pts avg efficiency.", conf: 91 },
  { icon: DollarSign, title: "Margin Recovery Path", body: "Switching YKK zipper supplier saves BDT 1.2Cr/qtr with equivalent quality.", conf: 88 },
];

const forecasts = [
  { label: "Revenue · Aug", value: "$46.2M", delta: "+8.1%" },
  { label: "Capacity Utilisation", value: "92%", delta: "+3.4%" },
  { label: "Freight Cost Avoided", value: "BDT 4.8Cr", delta: "MTD" },
  { label: "Predicted Delays", value: "2 orders", delta: "next 14d" },
];

function AIPage() {
  return (
    <Shell>
      <PageHeader
        kicker="AI Intelligence"
        title="The brain of Ha-Meem."
        subtitle="Ha-Meem-Intel-4 continuously reasons across production, buyers, logistics, and finance to surface what deserves your attention."
        actions={
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border hairline text-[11px] text-ink-soft bg-card">
            <Cpu className="w-3.5 h-3.5 text-copper" strokeWidth={1.8} />
            Model: Ha-Meem-Intel-4 · Live
          </div>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {forecasts.map((f, i) => (
          <div key={f.label} className="card-editorial p-5 animate-float-in" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium mb-2">{f.label}</div>
            <div className="font-display text-[28px] text-ink tabular-nums">{f.value}</div>
            <div className="text-[11px] text-copper mt-1">{f.delta}</div>
          </div>
        ))}
      </div>

      <SectionHeader kicker="AI Predictions" title="What Ha-Meem-Intel is thinking" subtitle="Ranked by expected business impact." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {predictions.map((p, i) => (
          <article key={i} className="card-editorial card-hover p-6 animate-float-in relative overflow-hidden" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-copper/5 blur-3xl" />
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-copper-tint flex items-center justify-center flex-shrink-0">
                <p.icon className="w-4 h-4 text-copper" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <h4 className="font-display text-[18px] text-ink leading-tight mb-2">{p.title}</h4>
                <p className="text-[13px] text-ink-soft leading-relaxed">{p.body}</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1 h-1 rounded-full bg-surface-2 overflow-hidden">
                    <div className="h-full copper-brushed rounded-full" style={{ width: `${p.conf}%` }} />
                  </div>
                  <span className="text-[11px] font-mono text-ink-mute">Conf {p.conf}%</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6 mt-10">
        <div className="col-span-12 lg:col-span-8 card-editorial p-7 relative overflow-hidden">
          <div className="absolute -left-24 -bottom-24 w-72 h-72 rounded-full bg-copper/8 blur-3xl" />
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-4 h-4 text-copper" strokeWidth={1.8} />
            <span className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">Executive Briefing · AI-generated</span>
          </div>
          <h3 className="font-display text-[28px] text-ink leading-tight mb-4">Your enterprise, in three sentences.</h3>
          <p className="text-[15px] text-ink-soft leading-[1.75] max-w-2xl">
            Production is trending 2.1 points above plan for the quarter, driven mainly by Chittagong and Cumilla clusters. Shipment risk is concentrated in two Zara orders where wet-processing capacity at Factory 17 is the constraint — reallocation would clear both. Buyer sentiment is stable across ten accounts; Zara requires personal escalation this week.
          </p>
          <button className="mt-6 inline-flex items-center gap-2 pl-4 pr-2 py-2.5 rounded-full bg-ink text-primary-foreground text-[12px] font-medium">
            Expand full briefing
            <span className="w-6 h-6 rounded-full copper-brushed" />
          </button>
        </div>

        <div className="col-span-12 lg:col-span-4 card-editorial p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-copper" strokeWidth={1.8} />
            <span className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">Model Confidence</span>
          </div>
          <div className="space-y-4">
            <Conf label="Production forecasts" v={94} />
            <Conf label="Shipment risk" v={88} />
            <Conf label="Buyer sentiment" v={81} />
            <Conf label="Financial forecasts" v={86} />
            <Conf label="Workforce optimisation" v={92} />
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Conf({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <div className="flex justify-between text-[12px] mb-1.5">
        <span className="text-ink-soft">{label}</span>
        <span className="font-mono text-ink">{v}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
        <div className="h-full copper-brushed rounded-full" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}
