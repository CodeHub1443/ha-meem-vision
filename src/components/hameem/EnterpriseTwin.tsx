import { useMemo, useState } from "react";
import { units, flows, zones, type EnterpriseUnit } from "@/lib/hameem-enterprise";

const statusColor = {
  healthy: "var(--color-success)",
  watch: "var(--color-warning)",
  critical: "var(--color-critical)",
} as const;

const kindLabel: Record<EnterpriseUnit["kind"], string> = {
  textile: "Textile Mill",
  denim: "Denim Mill",
  spinning: "Spinning",
  print: "Packaging & Print",
  wash: "Washing",
  garment: "Garment Unit",
  sweater: "Sweater Unit",
  sample: "Design & Sample",
};

export function EnterpriseTwin() {
  const [active, setActive] = useState<EnterpriseUnit | null>(null);
  const byId = useMemo(() => Object.fromEntries(units.map((u) => [u.id, u])), []);

  return (
    <section className="card-editorial overflow-hidden relative">
      {/* Header */}
      <div className="flex items-start justify-between p-7 pb-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-ink-mute font-medium mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-copper breathe" />
            Enterprise Twin · Live
          </div>
          <h2 className="font-display text-[30px] leading-[1.05] text-ink">
            Ha-Meem Manufacturing Network
          </h2>
          <p className="mt-1.5 text-[13px] text-ink-soft max-w-lg">
            15 operating units across 4 zones. Hover any node for instant AI context.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-5 text-[11px] pt-1">
          <Legend color="var(--color-success)" label="Healthy" />
          <Legend color="var(--color-warning)" label="Watch" />
          <Legend color="var(--color-critical)" label="Critical" />
        </div>
      </div>

      {/* Canvas */}
      <div className="relative mx-7 mb-7 aspect-[16/9] rounded-2xl border hairline bg-surface/50 overflow-hidden">
        {/* Architectural background */}
        <div className="absolute inset-0 opacity-[0.55] grid-paper" />
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 40% at 12% 20%, color-mix(in oklab, var(--color-copper) 4%, transparent), transparent 60%), radial-gradient(ellipse 60% 40% at 90% 80%, color-mix(in oklab, oklch(0.7 0.06 240) 6%, transparent), transparent 60%)",
        }} />

        {/* Zone column labels */}
        {zones.map((z) => (
          <div
            key={z.id}
            className="absolute top-3 -translate-x-1/2 text-[9px] uppercase tracking-[0.18em] text-ink-mute font-medium whitespace-nowrap"
            style={{ left: `${zoneX(z.col) * 100}%` }}
          >
            <span className="inline-block px-2 py-1 rounded-full bg-card/70 border hairline backdrop-blur-sm">
              {z.label}
            </span>
          </div>
        ))}

        {/* Flow lines (SVG) */}
        <svg viewBox="0 0 1000 562" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--color-copper)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--color-copper)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--color-copper)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {flows.map((f, i) => {
            const a = byId[f.from];
            const b = byId[f.to];
            if (!a || !b) return null;
            const x1 = a.x * 1000;
            const y1 = a.y * 562;
            const x2 = b.x * 1000;
            const y2 = b.y * 562;
            const cx = (x1 + x2) / 2;
            const dip = Math.abs(x2 - x1) * 0.18;
            const path = `M ${x1},${y1} C ${cx},${y1 + dip} ${cx},${y2 - dip} ${x2},${y2}`;
            const isHot = active && (active.id === f.from || active.id === f.to);
            return (
              <g key={i}>
                <path
                  d={path}
                  fill="none"
                  stroke="var(--color-copper)"
                  strokeOpacity={isHot ? 0.35 : 0.10}
                  strokeWidth={isHot ? 1.1 : 0.7}
                  style={{ transition: "stroke-opacity 400ms, stroke-width 400ms" }}
                />
                {/* Flowing particle */}
                <circle r={isHot ? 2.2 : 1.4} fill="var(--color-copper)" opacity={isHot ? 0.9 : 0.55}>
                  <animateMotion dur={`${6 + (i % 5)}s`} repeatCount="indefinite" path={path} />
                </circle>
              </g>
            );
          })}
        </svg>

        {/* Nodes */}
        {units.map((u, i) => (
          <button
            key={u.id}
            onMouseEnter={() => setActive(u)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(u)}
            onBlur={() => setActive(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
            style={{ left: `${u.x * 100}%`, top: `${u.y * 100}%`, animationDelay: `${i * 60}ms` }}
          >
            {/* Breathing halo */}
            <span
              className="absolute -inset-3 rounded-full breathe-halo"
              style={{ background: statusColor[u.status] }}
              aria-hidden
            />
            {/* Core */}
            <span
              className="relative block rounded-full ring-4 ring-background transition-transform duration-500 group-hover:scale-125"
              style={{
                background: statusColor[u.status],
                width: u.kind === "textile" || u.kind === "denim" ? 12 : 9,
                height: u.kind === "textile" || u.kind === "denim" ? 12 : 9,
                boxShadow: `0 0 0 1px color-mix(in oklab, ${statusColor[u.status]} 40%, transparent)`,
              }}
            />
            {/* Label */}
            <span className="absolute left-1/2 -translate-x-1/2 top-4 mt-1 text-[10px] whitespace-nowrap text-ink-soft font-medium tracking-tight opacity-70 group-hover:opacity-100 transition-opacity">
              {u.name}
            </span>
          </button>
        ))}

        {/* Instant AI hover panel */}
        {active && (
          <div
            className="absolute z-10 pointer-events-none -translate-x-1/2 -translate-y-full glass rounded-2xl px-5 py-4 min-w-[280px] max-w-[320px] shadow-float animate-float-in"
            style={{ left: `${active.x * 100}%`, top: `calc(${active.y * 100}% - 22px)` }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: statusColor[active.status] }}
                />
                <span className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">
                  {kindLabel[active.kind]}
                </span>
              </div>
              <span className="text-[10px] font-mono text-ink-mute">{active.id}</span>
            </div>
            <div className="font-display text-[17px] text-ink leading-tight">{active.name}</div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
              <Metric label="Efficiency" value={`${active.efficiency}%`} />
              <Metric label="Trend 7d" value={`${active.trend > 0 ? "+" : ""}${active.trend.toFixed(1)}pt`} tone={active.trend >= 0 ? "good" : "warn"} />
              <Metric label="Confidence" value={active.confidence ? `${active.confidence}%` : "—"} />
            </div>
            <div className="mt-3 pt-3 border-t hairline text-[12px] text-ink-soft leading-relaxed">
              {active.insight}
            </div>
            {active.intervention && (
              <div className="mt-2 text-[12px]">
                <span className="text-[10px] uppercase tracking-[0.16em] text-copper font-medium">
                  Suggested
                </span>
                <div className="text-ink mt-0.5">{active.intervention}</div>
                {active.impact && (
                  <div className="text-ink-mute text-[11px] mt-1">Impact · {active.impact}</div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function zoneX(col: number) {
  // Match unit x positions per zone col (0..3): 0.08, 0.36, 0.64, 0.92
  return [0.08, 0.36, 0.64, 0.92][col] ?? 0.5;
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-ink-soft">
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      <span>{label}</span>
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: "good" | "warn" }) {
  return (
    <div>
      <div className="text-[9px] uppercase tracking-[0.14em] text-ink-mute">{label}</div>
      <div
        className={`font-mono tabular-nums mt-0.5 ${
          tone === "warn" ? "text-warning" : tone === "good" ? "text-success" : "text-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
