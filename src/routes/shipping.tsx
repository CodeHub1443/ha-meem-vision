import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Ship,
  Plane,
  Truck,
  Sparkles,
  ArrowUpRight,
  Anchor,
  FileText,
} from "lucide-react";
import { Shell, PageHeader, SectionHeader } from "@/components/hameem/Shell";
import {
  shipments,
  shippingKpis,
  portStatus,
  shippingAlerts,
  statusMeta,
  type ShipStatus,
} from "@/lib/hameem-shipping";
import { useCountUp } from "@/hooks/use-count-up";

export const Route = createFileRoute("/shipping")({
  component: ShippingPage,
  head: () => ({
    meta: [
      { title: "Shipping & Export Control — Ha-Meem OS" },
      {
        name: "description",
        content:
          "Daily export command view for Ha-Meem Group: shipments in transit, vessel cut-offs, port congestion, customs status, and airfreight exposure.",
      },
      { property: "og:title", content: "Shipping & Export Control — Ha-Meem OS" },
      {
        property: "og:description",
        content:
          "Track every Ha-Meem shipment from factory floor to buyer door — sea, air, and inland, with AI risk on each booking.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const modeIcon = { Sea: Ship, Air: Plane, Rail: Truck } as const;

const filters: { key: "all" | ShipStatus; label: string }[] = [
  { key: "all", label: "All" },
  { key: "on-water", label: "On Water" },
  { key: "at-port", label: "At Port" },
  { key: "customs", label: "Customs" },
  { key: "trucking", label: "Inland" },
  { key: "delayed", label: "Delayed" },
  { key: "delivered", label: "Delivered" },
];

function ShippingPage() {
  const [filter, setFilter] = useState<"all" | ShipStatus>("all");
  const rows = filter === "all" ? shipments : shipments.filter((s) => s.status === filter);

  return (
    <Shell>
      <PageHeader
        kicker="Logistics · Export"
        title="Shipping & Export Control"
        subtitle="Every booking from factory floor to buyer door — sea, air and inland — with vessel cut-offs, port congestion and AI risk on each shipment."
        actions={
          <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-ink text-primary-foreground text-[12.5px] font-medium shadow-soft hover:shadow-float transition-all">
            <FileText className="w-3.5 h-3.5" strokeWidth={1.8} />
            Export daily shipping brief
          </button>
        }
      />

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {shippingKpis.map((k, i) => (
          <Kpi key={k.label} {...k} delay={i * 70} />
        ))}
      </div>

      <SectionHeader
        kicker="AI Shipping Intelligence"
        title="What could go wrong before Friday"
        subtitle="Predictions ranked by financial exposure."
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {shippingAlerts.map((a, i) => (
          <article
            key={a.title}
            className="card-editorial card-hover p-6 flex flex-col animate-float-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-copper" strokeWidth={1.8} />
              <span className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">
                {a.confidence}% confidence
              </span>
            </div>
            <h4 className="font-display text-[19px] leading-tight text-ink mb-2.5">{a.title}</h4>
            <p className="text-[12.5px] text-ink-soft leading-relaxed flex-1">{a.detail}</p>
            <div className="mt-4 text-[12.5px] text-ink font-medium">{a.action}</div>
            <div className="mt-4 pt-4 border-t hairline flex items-center justify-between text-[12px]">
              <span className="text-ink-mute">{a.impact}</span>
              <span className="text-copper font-medium inline-flex items-center gap-1">
                Act <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
              </span>
            </div>
          </article>
        ))}
      </div>

      <SectionHeader
        kicker="Live Board"
        title="Shipments in motion"
        subtitle="Filter by leg to see exactly where value is sitting."
      />
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3.5 py-1.5 rounded-full text-[12px] border transition-all ${
              filter === f.key
                ? "bg-ink text-primary-foreground border-transparent"
                : "hairline text-ink-soft hover:text-ink hover:bg-surface-2"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="card-editorial overflow-hidden">
        <div className="hidden lg:grid grid-cols-[110px_1fr_120px_130px_100px_90px_80px] gap-4 px-6 py-3 border-b hairline text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">
          <span>Booking</span>
          <span>Buyer · Style · Lane</span>
          <span>Vessel / Flight</span>
          <span>Status</span>
          <span className="text-right">Value</span>
          <span className="text-right">ETA</span>
          <span className="text-right">Risk</span>
        </div>
        {rows.map((s, i) => {
          const M = modeIcon[s.mode];
          const meta = statusMeta[s.status];
          return (
            <div
              key={s.id}
              className="grid lg:grid-cols-[110px_1fr_120px_130px_100px_90px_80px] gap-2 lg:gap-4 px-6 py-4 border-b hairline last:border-0 items-center hover:bg-surface-2/60 transition-colors animate-float-in"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="flex items-center gap-2">
                <M className="w-3.5 h-3.5 text-ink-mute" strokeWidth={1.7} />
                <span className="text-[13px] font-medium text-ink">{s.id}</span>
              </div>
              <div className="min-w-0">
                <div className="text-[13px] text-ink truncate">
                  {s.buyer} · {s.style}
                </div>
                <div className="text-[11.5px] text-ink-soft truncate">
                  {s.unit} · {s.origin} → {s.destination} · {s.incoterm} · {s.qty.toLocaleString()} pcs / {s.cartons} ctn
                </div>
                <div className="mt-2 h-1 max-w-[320px] rounded-full bg-hairline overflow-hidden">
                  <div className="h-full rounded-full copper-brushed" style={{ width: `${s.progress}%` }} />
                </div>
                <div className="mt-1.5 text-[11.5px] text-ink-mute">{s.note}</div>
              </div>
              <div className="text-[11.5px] text-ink-soft leading-snug">{s.vessel}</div>
              <div>
                <span className={`text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full font-medium ${meta.tone}`}>
                  {meta.label}
                </span>
                <div className="mt-1 text-[11px] text-ink-mute">ETD {s.etd}</div>
              </div>
              <div className="lg:text-right text-[13px] text-ink tabular-nums">
                ${(s.valueUsd / 1000).toFixed(0)}K
              </div>
              <div className="lg:text-right text-[13px] text-ink tabular-nums">{s.eta}</div>
              <div
                className={`lg:text-right text-[13px] tabular-nums font-medium ${
                  s.risk > 60 ? "text-critical" : s.risk > 30 ? "text-warning" : "text-success"
                }`}
              >
                {s.risk}%
              </div>
            </div>
          );
        })}
      </div>

      <SectionHeader
        kicker="Gateways"
        title="Port & air cargo conditions"
        subtitle="Congestion and dwell time driving today's cut-off decisions."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {portStatus.map((p, i) => (
          <div
            key={p.name}
            className="card-editorial p-5 animate-float-in"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Anchor className="w-3.5 h-3.5 text-ink-mute" strokeWidth={1.7} />
              <span className="text-[13px] font-medium text-ink">{p.name}</span>
            </div>
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute">Congestion</div>
                <div className="font-display text-[26px] text-ink tabular-nums leading-none mt-1">
                  {p.congestion}%
                </div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute">Dwell</div>
                <div className="text-[13px] text-ink mt-1">{p.dwell}</div>
              </div>
            </div>
            <div className="h-1.5 rounded-full bg-hairline overflow-hidden">
              <div
                className={`h-full rounded-full ${p.tone === "good" ? "bg-success" : "bg-warning"}`}
                style={{ width: `${p.congestion}%` }}
              />
            </div>
            <p className="mt-3 text-[12px] text-ink-soft leading-snug">{p.note}</p>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function Kpi({
  label,
  value,
  suffix,
  decimals,
  sub,
  tone,
  delay,
}: {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  sub: string;
  tone: "good" | "warn" | "neutral";
  delay: number;
}) {
  const v = useCountUp(value, 1200, decimals ?? 0);
  return (
    <div className="card-editorial p-5 animate-float-in" style={{ animationDelay: `${delay}ms` }}>
      <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">{label}</div>
      <div className="font-display text-[32px] leading-none text-ink tabular-nums mt-2.5">
        {v.toLocaleString(undefined, { minimumFractionDigits: decimals ?? 0 })}
        {suffix && <span className="text-ink-mute text-[18px] font-sans">{suffix}</span>}
      </div>
      <div
        className={`mt-2 text-[12px] ${
          tone === "good" ? "text-success" : tone === "warn" ? "text-warning" : "text-ink-soft"
        }`}
      >
        {sub}
      </div>
    </div>
  );
}
