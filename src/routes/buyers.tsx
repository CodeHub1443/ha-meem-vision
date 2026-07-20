import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Shell, PageHeader } from "@/components/hameem/Shell";
import { buyers } from "@/lib/hameem-data";

export const Route = createFileRoute("/buyers")({
  component: BuyersPage,
  head: () => ({ meta: [{ title: "Buyer Intelligence — Ha-Meem OS" }, { name: "description", content: "Buyer relationships, revenue, margin, compliance, and risk in one place." }] }),
});

const riskCls = { low: "text-success bg-success/12", med: "text-warning bg-warning/15", high: "text-critical bg-critical/15" } as const;

function BuyersPage() {
  const totalRev = buyers.reduce((a, b) => a + b.revenue, 0);
  return (
    <Shell>
      <PageHeader
        kicker="Enterprise · Buyers"
        title="Buyer intelligence."
        subtitle="Every buyer relationship, quantified. Revenue, margin, on-time delivery, and relationship health."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <MiniKpi label="Total Revenue (M USD)" value={`$${totalRev}`} />
        <MiniKpi label="Active Buyers" value={String(buyers.length)} />
        <MiniKpi label="Avg Margin" value={`${(buyers.reduce((a, b) => a + b.margin, 0) / buyers.length).toFixed(1)}%`} />
        <MiniKpi label="Avg OTD" value={`${Math.round(buyers.reduce((a, b) => a + b.otd, 0) / buyers.length)}%`} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {buyers.map((b, i) => (
          <button key={b.name} className="card-editorial card-hover text-left p-6 animate-float-in" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="font-display text-[24px] text-ink">{b.name}</div>
                <div className="text-[11px] text-ink-mute">{b.country}</div>
              </div>
              <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-medium ${riskCls[b.risk]}`}>{b.risk} risk</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-[12px] mb-4">
              <Cell label="Active Orders" value={String(b.activeOrders)} />
              <Cell label="Revenue" value={`$${b.revenue}M`} />
              <Cell label="Margin" value={`${b.margin}%`} />
              <Cell label="OTD" value={`${b.otd}%`} />
            </div>

            <div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.16em] text-ink-mute mb-1.5">
                <span>Relationship Health</span>
                <span className="font-mono">{b.health}</span>
              </div>
              <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                <div className={`h-full rounded-full ${b.health >= 85 ? "bg-success" : b.health >= 75 ? "bg-warning" : "bg-critical"}`} style={{ width: `${b.health}%` }} />
              </div>
            </div>

            <div className="mt-5 pt-4 border-t hairline flex items-center justify-between text-[12px] text-copper font-medium">
              Open dossier <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </div>
          </button>
        ))}
      </div>
    </Shell>
  );
}

function MiniKpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="card-editorial p-5">
      <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium mb-2">{label}</div>
      <div className="font-display text-[28px] text-ink tabular-nums">{value}</div>
    </div>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-wider text-ink-mute">{label}</div>
      <div className="font-mono text-ink font-medium mt-0.5">{value}</div>
    </div>
  );
}
