import { Link } from "@tanstack/react-router";
import { Ship, Plane, Truck, ArrowUpRight, AlertTriangle } from "lucide-react";
import { shipments, statusMeta } from "@/lib/hameem-shipping";
import { SectionHeader } from "./Shell";

const modeIcon = { Sea: Ship, Air: Plane, Rail: Truck } as const;

export function ShippingPulse() {
  const watch = shipments
    .filter((s) => s.status !== "delivered")
    .sort((a, b) => b.risk - a.risk)
    .slice(0, 5);

  return (
    <section className="mt-10">
      <SectionHeader
        kicker="Shipping & Export"
        title="What is moving right now"
        subtitle="34 shipments in transit · on-time rate 94.2% · BDT 41 Lakh airfreight month-to-date."
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-8 card-editorial p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-display text-[20px] text-ink">Shipments needing your eye</h4>
            <Link
              to="/shipping"
              className="text-[12px] text-copper font-medium inline-flex items-center gap-1 hover:gap-2 transition-all"
            >
              Open Shipping Control <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          <div className="space-y-2">
            {watch.map((s, i) => {
              const M = modeIcon[s.mode];
              const meta = statusMeta[s.status];
              return (
                <div
                  key={s.id}
                  className="group flex items-center gap-4 p-3.5 rounded-xl border border-transparent hover:border-hairline hover:bg-surface-2/70 transition-all animate-float-in"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="w-9 h-9 rounded-lg bg-surface-2 flex items-center justify-center shrink-0">
                    <M className="w-4 h-4 text-ink-soft" strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[13.5px] font-medium text-ink">{s.id}</span>
                      <span className={`text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full font-medium ${meta.tone}`}>
                        {meta.label}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[12px] text-ink-soft truncate">
                      {s.buyer} · {s.style} · {s.origin} → {s.destination}
                    </div>
                    <div className="mt-2 h-1 rounded-full bg-hairline overflow-hidden">
                      <div
                        className="h-full rounded-full copper-brushed"
                        style={{ width: `${s.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute">ETA</div>
                    <div className="text-[13px] text-ink tabular-nums">{s.eta}</div>
                    <div
                      className={`text-[11px] tabular-nums mt-0.5 ${
                        s.risk > 60 ? "text-critical" : s.risk > 30 ? "text-warning" : "text-success"
                      }`}
                    >
                      risk {s.risk}%
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="col-span-12 xl:col-span-4 card-editorial p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-3.5 h-3.5 text-warning" strokeWidth={1.8} />
            <span className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">
              Export Exposure Today
            </span>
          </div>
          <div className="font-display text-[40px] leading-none text-ink tabular-nums">
            USD 3.78<span className="text-ink-mute text-[20px] font-sans ml-1">M</span>
          </div>
          <p className="mt-2 text-[12.5px] text-ink-soft leading-relaxed">
            Value on water and at port across 8 active bookings. Two shipments carry a
            contractual discount clause if they slip further.
          </p>

          <div className="mt-6 space-y-3">
            {[
              { k: "Vessel cut-offs in 48h", v: "3 bookings" },
              { k: "Containers stuffed today", v: "22 × 40'HC" },
              { k: "Awaiting customs release", v: "1 air, 1 sea" },
              { k: "Documents pending (BL / COO)", v: "4 files" },
            ].map((r) => (
              <div key={r.k} className="flex items-center justify-between text-[12.5px]">
                <span className="text-ink-soft">{r.k}</span>
                <span className="text-ink font-medium tabular-nums">{r.v}</span>
              </div>
            ))}
          </div>

          <Link
            to="/shipping"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-ink text-primary-foreground text-[12px] font-medium hover:bg-ink-soft transition-colors"
          >
            Review shipping board
          </Link>
        </div>
      </div>
    </section>
  );
}
