import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Filter, ArrowRight, AlertTriangle, Users, Activity, Zap } from "lucide-react";
import { Shell, PageHeader } from "@/components/hameem/Shell";
import { factories, type Factory } from "@/lib/hameem-data";

export const Route = createFileRoute("/factories")({
  component: FactoriesPage,
  head: () => ({ meta: [{ title: "Factories — Ha-Meem OS" }, { name: "description", content: "Interactive management of all 26 Ha-Meem factories." }] }),
});

const statusStyle = {
  healthy: "bg-success/15 text-success",
  watch: "bg-warning/15 text-warning",
  critical: "bg-critical/15 text-critical",
} as const;

function FactoriesPage() {
  const [selected, setSelected] = useState<Factory | null>(null);
  const [filter, setFilter] = useState<"all" | "healthy" | "watch" | "critical">("all");

  const list = factories.filter((f) => filter === "all" || f.status === filter);
  const stats = {
    total: factories.length,
    healthy: factories.filter((f) => f.status === "healthy").length,
    watch: factories.filter((f) => f.status === "watch").length,
    critical: factories.filter((f) => f.status === "critical").length,
    workforce: factories.reduce((a, f) => a + f.workforce, 0),
    avgEff: Math.round(factories.reduce((a, f) => a + f.efficiency, 0) / factories.length),
  };

  return (
    <Shell>
      <PageHeader
        kicker="Enterprise · Factories"
        title="26 factories, one console."
        subtitle="Every Ha-Meem facility in real time. Filter by status, drill into a Factory Command Center."
      />

      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-8">
        <Stat label="Total" value={stats.total} />
        <Stat label="Healthy" value={stats.healthy} tone="good" />
        <Stat label="Watch" value={stats.watch} tone="warn" />
        <Stat label="Critical" value={stats.critical} tone="bad" />
        <Stat label="Workforce" value={stats.workforce.toLocaleString()} />
        <Stat label="Avg Efficiency" value={`${stats.avgEff}%`} />
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-mute" strokeWidth={1.6} />
          <input placeholder="Search factory, city, buyer…" className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-card border hairline text-[13px] focus:outline-none focus:border-copper/40" />
        </div>
        {(["all", "healthy", "watch", "critical"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-2 rounded-lg text-[12px] font-medium capitalize transition-all border ${
              filter === f ? "bg-ink text-primary-foreground border-ink" : "border-hairline text-ink-soft hover:bg-card"
            }`}
          >
            {f}
          </button>
        ))}
        <button className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-lg border hairline text-[12px] text-ink-soft hover:bg-card">
          <Filter className="w-3.5 h-3.5" strokeWidth={1.6} /> More filters
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {list.map((f, i) => (
          <button
            key={f.id}
            onClick={() => setSelected(f)}
            className="card-editorial card-hover text-left p-5 animate-float-in"
            style={{ animationDelay: `${i * 20}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-[10px] font-mono text-ink-mute tracking-wider">{f.id} · {f.city}</div>
                <div className="font-display text-[18px] text-ink mt-0.5">{f.name}</div>
              </div>
              <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-medium ${statusStyle[f.status]}`}>{f.status}</span>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-[11px] text-ink-mute mb-1.5">
                <span>Line Efficiency</span>
                <span className="font-mono text-ink">{f.efficiency}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                <div className={`h-full rounded-full ${f.status === "critical" ? "bg-critical" : f.status === "watch" ? "bg-warning" : "bg-success"}`} style={{ width: `${f.efficiency}%` }} />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t hairline text-[11px]">
              <MiniStat label="Buyer" value={f.buyer} />
              <MiniStat label="Workforce" value={f.workforce.toLocaleString()} />
              <MiniStat label="WIP" value={`${(f.wip / 1000).toFixed(1)}k`} />
            </div>
            {f.incidents > 0 && (
              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-warning">
                <AlertTriangle className="w-3 h-3" strokeWidth={1.8} />
                {f.incidents} open incident{f.incidents > 1 ? "s" : ""}
              </div>
            )}
          </button>
        ))}
      </div>

      {selected && <FactoryDrawer factory={selected} onClose={() => setSelected(null)} />}
    </Shell>
  );
}

function Stat({ label, value, tone }: { label: string; value: string | number; tone?: "good" | "warn" | "bad" }) {
  const toneCls = tone === "good" ? "text-success" : tone === "warn" ? "text-warning" : tone === "bad" ? "text-critical" : "text-ink";
  return (
    <div className="card-editorial p-4">
      <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">{label}</div>
      <div className={`font-display text-[26px] tabular-nums mt-1 ${toneCls}`}>{value}</div>
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-wider text-ink-mute">{label}</div>
      <div className="text-[12px] text-ink font-medium mt-0.5 truncate">{value}</div>
    </div>
  );
}

function FactoryDrawer({ factory, onClose }: { factory: Factory; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-ink/25 backdrop-blur-sm animate-float-in" onClick={onClose} />
      <aside className="relative w-full max-w-[560px] h-full glass shadow-float overflow-y-auto animate-slide-right">
        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-[10px] font-mono text-ink-mute tracking-wider mb-1">{factory.id} · {factory.city}</div>
              <h2 className="font-display text-[36px] leading-tight text-ink">{factory.name}</h2>
              <div className="mt-2 flex items-center gap-2">
                <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-medium ${statusStyle[factory.status]}`}>{factory.status}</span>
                <span className="text-[11px] text-ink-mute">Buyer · {factory.buyer}</span>
              </div>
            </div>
            <button onClick={onClose} className="text-ink-mute hover:text-ink text-2xl leading-none">×</button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <DrawerStat icon={Activity} label="Line Efficiency" value={`${factory.efficiency}%`} />
            <DrawerStat icon={Zap} label="Active Lines" value={String(factory.lines)} />
            <DrawerStat icon={Users} label="Workforce" value={factory.workforce.toLocaleString()} />
            <DrawerStat icon={AlertTriangle} label="Open Incidents" value={String(factory.incidents)} />
          </div>

          <div className="card-editorial p-5 mb-4">
            <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium mb-3">Today's Alerts</div>
            {factory.incidents === 0 ? (
              <div className="text-[13px] text-ink-soft">No alerts. Facility operating within parameters.</div>
            ) : (
              <ul className="space-y-2 text-[13px]">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5" /> Cutting bottleneck detected on Line 3 (04:12)</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-warning mt-1.5" /> WIP above threshold in Sewing Zone B</li>
              </ul>
            )}
          </div>

          <div className="card-editorial p-5">
            <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium mb-3">Recommended Action</div>
            <p className="text-[14px] text-ink leading-relaxed">
              Reallocate 22 operators from Line 3 to cutting for this shift. Projected recovery: <span className="text-copper font-medium">+6 efficiency points</span> by end of day.
            </p>
            <button className="mt-4 inline-flex items-center gap-2 pl-4 pr-3 py-2.5 rounded-full bg-ink text-primary-foreground text-[12px] font-medium">
              Open Command Center
              <span className="w-6 h-6 rounded-full copper-brushed flex items-center justify-center"><ArrowRight className="w-3 h-3 text-background" strokeWidth={2} /></span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

function DrawerStat({ icon: Icon, label, value }: { icon: typeof Activity; label: string; value: string }) {
  return (
    <div className="card-editorial p-4">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium mb-2">
        <Icon className="w-3 h-3" strokeWidth={1.8} /> {label}
      </div>
      <div className="font-display text-[24px] text-ink tabular-nums">{value}</div>
    </div>
  );
}
