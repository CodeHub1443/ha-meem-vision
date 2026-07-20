import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Filter, ArrowUpRight, Package, AlertTriangle, TrendingUp, Ship } from "lucide-react";
import { Shell, PageHeader } from "@/components/hameem/Shell";
import { orders } from "@/lib/hameem-data";

export const Route = createFileRoute("/orders")({
  component: OrdersPage,
  head: () => ({ meta: [{ title: "Orders — Ha-Meem OS" }, { name: "description", content: "Active order management, delays, and AI risk scoring." }] }),
});

const statusPill = {
  "on-track": "bg-success/12 text-success",
  "at-risk": "bg-warning/15 text-warning",
  "delayed": "bg-critical/15 text-critical",
} as const;

function OrdersPage() {
  const [status, setStatus] = useState<"all" | "on-track" | "at-risk" | "delayed">("all");
  const [buyer, setBuyer] = useState<string>("all");

  const list = orders.filter((o) => (status === "all" || o.status === status) && (buyer === "all" || o.buyer === buyer));
  const totalQty = orders.reduce((a, o) => a + o.qty, 0);
  const buyersList = Array.from(new Set(orders.map((o) => o.buyer)));

  return (
    <Shell>
      <PageHeader
        kicker="Enterprise · Orders"
        title="Every order, every risk."
        subtitle="Active production against buyer commitments. AI risk score updates every 15 minutes."
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <Kpi icon={Package} label="Active Orders" value={String(orders.length)} />
        <Kpi icon={TrendingUp} label="Units In Flight" value={`${(totalQty / 1000).toFixed(0)}k`} />
        <Kpi icon={AlertTriangle} label="At Risk" value={String(orders.filter(o => o.status === "at-risk").length)} tone="warn" />
        <Kpi icon={Ship} label="Delayed" value={String(orders.filter(o => o.status === "delayed").length)} tone="bad" />
      </div>

      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-mute" strokeWidth={1.6} />
          <input placeholder="Search order #, style, buyer…" className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-card border hairline text-[13px] focus:outline-none focus:border-copper/40" />
        </div>
        <select value={buyer} onChange={(e) => setBuyer(e.target.value)} className="px-3 py-2.5 rounded-lg border hairline bg-card text-[12px] text-ink-soft">
          <option value="all">All buyers</option>
          {buyersList.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
        {(["all", "on-track", "at-risk", "delayed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setStatus(f)}
            className={`px-3 py-2 rounded-lg text-[12px] font-medium capitalize transition-all border ${
              status === f ? "bg-ink text-primary-foreground border-ink" : "border-hairline text-ink-soft hover:bg-card"
            }`}
          >
            {f.replace("-", " ")}
          </button>
        ))}
        <button className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-lg border hairline text-[12px] text-ink-soft hover:bg-card">
          <Filter className="w-3.5 h-3.5" strokeWidth={1.6} /> More filters
        </button>
      </div>

      <div className="card-editorial overflow-hidden">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b hairline text-[10px] uppercase tracking-[0.14em] text-ink-mute">
              <th className="text-left px-6 py-3 font-medium">Order</th>
              <th className="text-left px-4 py-3 font-medium">Buyer</th>
              <th className="text-left px-4 py-3 font-medium">Factory</th>
              <th className="text-left px-4 py-3 font-medium">Style</th>
              <th className="text-right px-4 py-3 font-medium">Qty</th>
              <th className="text-left px-4 py-3 font-medium">Stage</th>
              <th className="text-left px-4 py-3 font-medium">Ship</th>
              <th className="text-left px-4 py-3 font-medium">AI Risk</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {list.map((o, i) => (
              <tr key={o.id} className="border-b hairline last:border-0 hover:bg-surface-2/50 transition-colors animate-float-in" style={{ animationDelay: `${i * 20}ms` }}>
                <td className="px-6 py-4 font-mono text-ink font-medium">#{o.id}</td>
                <td className="px-4 py-4 text-ink">{o.buyer}</td>
                <td className="px-4 py-4 text-ink-soft font-mono text-[12px]">{o.factory}</td>
                <td className="px-4 py-4 text-ink-soft">{o.style}</td>
                <td className="px-4 py-4 text-right font-mono tabular-nums text-ink">{o.qty.toLocaleString()}</td>
                <td className="px-4 py-4 text-ink-soft">{o.stage}</td>
                <td className="px-4 py-4 text-ink-soft">{o.ship}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-surface-2 overflow-hidden">
                      <div className={`h-full ${o.risk > 60 ? "bg-critical" : o.risk > 30 ? "bg-warning" : "bg-success"}`} style={{ width: `${o.risk}%` }} />
                    </div>
                    <span className="text-[11px] font-mono text-ink-mute">{o.risk}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded-md font-medium ${statusPill[o.status as keyof typeof statusPill]}`}>{o.status.replace("-", " ")}</span>
                </td>
                <td className="px-4 py-4"><ArrowUpRight className="w-4 h-4 text-ink-mute" strokeWidth={1.6} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}

function Kpi({ icon: Icon, label, value, tone }: { icon: typeof Package; label: string; value: string; tone?: "warn" | "bad" }) {
  const cls = tone === "warn" ? "text-warning" : tone === "bad" ? "text-critical" : "text-ink";
  return (
    <div className="card-editorial p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">{label}</div>
        <Icon className="w-4 h-4 text-ink-mute" strokeWidth={1.6} />
      </div>
      <div className={`font-display text-[32px] tabular-nums ${cls}`}>{value}</div>
    </div>
  );
}
