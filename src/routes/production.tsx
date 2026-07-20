import { createFileRoute } from "@tanstack/react-router";
import { Activity, Gauge, AlertOctagon, Layers } from "lucide-react";
import { Shell, PageHeader, SectionHeader } from "@/components/hameem/Shell";

export const Route = createFileRoute("/production")({
  component: ProductionPage,
  head: () => ({ meta: [{ title: "Production Operations — Ha-Meem OS" }, { name: "description", content: "OEE, line efficiency, bottlenecks, and shift comparison across 26 factories." }] }),
});

const trend = [72, 76, 74, 78, 82, 79, 84, 86, 83, 88, 91, 90, 92, 94, 93, 95, 94, 93, 92, 94, 96, 95, 94, 94];
const lines = [
  { name: "F01 · Line 1", eff: 96, oee: 88 }, { name: "F01 · Line 2", eff: 94, oee: 86 },
  { name: "F07 · Line 3", eff: 84, oee: 76 }, { name: "F12 · Line 5", eff: 71, oee: 62 },
  { name: "F17 · Line 2", eff: 82, oee: 74 }, { name: "F08 · Line 1", eff: 98, oee: 91 },
  { name: "F13 · Line 4", eff: 95, oee: 87 }, { name: "F21 · Line 2", eff: 94, oee: 85 },
];
const bottlenecks = [
  { factory: "F12", stage: "Cutting", loss: "8.2 pts", cause: "Gerber cutter offline" },
  { factory: "F17", stage: "Wet Processing", loss: "5.1 pts", cause: "Chemical batch delay" },
  { factory: "F07", stage: "Sewing", loss: "3.8 pts", cause: "Operator absenteeism" },
];

function ProductionPage() {
  const max = Math.max(...trend);
  return (
    <Shell>
      <PageHeader
        kicker="Enterprise · Production"
        title="Operations, in one view."
        subtitle="Line-level efficiency, OEE, and bottleneck detection across every factory."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <Kpi icon={Gauge} label="Avg Line Efficiency" value="94%" delta="+2.1" />
        <Kpi icon={Activity} label="OEE" value="83%" delta="+0.8" />
        <Kpi icon={Layers} label="WIP Total" value="912k" delta="-14k" />
        <Kpi icon={AlertOctagon} label="Bottlenecks" value="3" delta="-1" tone="warn" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 card-editorial p-6">
          <SectionHeader kicker="24-Hour Trend" title="Enterprise line efficiency" compact />
          <div className="h-56 flex items-end gap-1 mt-4">
            {trend.map((v, i) => (
              <div key={i} className="flex-1 rounded-t bg-copper/60 hover:bg-copper transition-colors animate-bar-rise" style={{ height: `${(v / max) * 100}%`, animationDelay: `${i * 15}ms` }} />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[10px] text-ink-mute font-mono">
            <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>Now</span>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 card-editorial p-6">
          <SectionHeader kicker="Shift Comparison" title="Day vs Night" compact />
          <div className="space-y-5 mt-4">
            <ShiftBar label="Day Shift" pct={94} />
            <ShiftBar label="Night Shift" pct={88} />
            <ShiftBar label="Weekend" pct={81} />
          </div>
          <div className="mt-6 pt-4 border-t hairline text-[12px] text-ink-soft leading-relaxed">
            Night shift trailing day by 6 pts — driven by cutting under-utilisation at F12 and F17.
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 card-editorial p-6">
          <SectionHeader kicker="Line Utilisation" title="Top and bottom lines" compact />
          <div className="space-y-3 mt-4">
            {lines.map((l, i) => (
              <div key={l.name} className="flex items-center gap-4 animate-float-in" style={{ animationDelay: `${i * 40}ms` }}>
                <div className="w-32 text-[12px] font-mono text-ink-soft">{l.name}</div>
                <div className="flex-1 h-2 rounded-full bg-surface-2 overflow-hidden">
                  <div className={`h-full rounded-full ${l.eff < 80 ? "bg-critical" : l.eff < 90 ? "bg-warning" : "bg-success"}`} style={{ width: `${l.eff}%` }} />
                </div>
                <div className="w-14 text-right text-[12px] font-mono tabular-nums text-ink">{l.eff}%</div>
                <div className="w-14 text-right text-[11px] font-mono tabular-nums text-ink-mute">OEE {l.oee}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 card-editorial p-6">
          <SectionHeader kicker="Bottlenecks" title="Where flow is breaking" compact />
          <div className="space-y-3 mt-4">
            {bottlenecks.map((b, i) => (
              <div key={i} className="p-4 rounded-xl border hairline hover:border-copper/30 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <div className="font-display text-[16px] text-ink">{b.factory} · {b.stage}</div>
                  <span className="text-[11px] font-mono text-critical">-{b.loss}</span>
                </div>
                <div className="text-[12px] text-ink-soft">{b.cause}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

function Kpi({ icon: Icon, label, value, delta, tone }: { icon: typeof Gauge; label: string; value: string; delta: string; tone?: "warn" }) {
  return (
    <div className="card-editorial p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">{label}</div>
        <Icon className={`w-4 h-4 ${tone === "warn" ? "text-warning" : "text-ink-mute"}`} strokeWidth={1.6} />
      </div>
      <div className="flex items-baseline gap-2">
        <div className="font-display text-[32px] text-ink tabular-nums">{value}</div>
        <div className={`text-[11px] font-mono ${delta.startsWith("-") ? "text-critical" : "text-success"}`}>{delta}</div>
      </div>
    </div>
  );
}

function ShiftBar({ label, pct }: { label: string; pct: number }) {
  return (
    <div>
      <div className="flex justify-between text-[12px] mb-1.5">
        <span className="text-ink">{label}</span>
        <span className="font-mono text-ink-mute">{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-surface-2 overflow-hidden">
        <div className="h-full rounded-full copper-brushed" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
