import { useState } from "react";

type Signal = {
  key: string;
  value: number;
  note: string;
};

const signals: Signal[] = [
  { key: "Production", value: 94, note: "94% average line efficiency across 15 units." },
  { key: "Finance", value: 88, note: "Working capital healthy. Margin -0.4pp week-over-week." },
  { key: "Security", value: 96, note: "One resolved incident overnight. Perimeter green." },
  { key: "Compliance", value: 82, note: "Accord audit in 4 days at Casual Garments. CAP 3 items open." },
  { key: "Export", value: 91, note: "128 shipments in flight. 1 at risk of missing schedule." },
];

const colorFor = (v: number) =>
  v >= 90 ? "var(--color-success)" : v >= 80 ? "var(--color-warning)" : "var(--color-critical)";

export function HealthRibbons() {
  const [hover, setHover] = useState(0);
  const active = signals[hover];
  const composite = Math.round(signals.reduce((a, s) => a + s.value, 0) / signals.length);

  const W = 520;
  const H = 280;

  return (
    <div className="card-editorial card-hover p-6 h-full flex flex-col">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-ink-mute font-medium mb-1.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-copper breathe" />
            Enterprise Signal
          </div>
          <h3 className="font-display text-2xl text-ink">Living Health</h3>
        </div>
        <div className="text-right">
          <div className="font-display text-4xl text-ink tabular-nums">{composite}</div>
          <div className="text-[10px] uppercase tracking-wider text-ink-mute">Composite</div>
        </div>
      </div>

      {/* Flowing ribbons */}
      <div className="relative flex-1 min-h-[220px]">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
          <defs>
            {signals.map((s, i) => (
              <linearGradient key={s.key} id={`rib-${i}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={colorFor(s.value)} stopOpacity="0" />
                <stop offset="40%" stopColor={colorFor(s.value)} stopOpacity="0.85" />
                <stop offset="100%" stopColor={colorFor(s.value)} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {signals.map((s, i) => {
            const yBase = 30 + i * 44;
            const amp = 8 + (100 - s.value) * 0.6; // less healthy = more restless
            const path = `M 0 ${yBase}
              C ${W * 0.2} ${yBase - amp}, ${W * 0.35} ${yBase + amp}, ${W * 0.5} ${yBase}
              S ${W * 0.85} ${yBase - amp * 0.6}, ${W} ${yBase}`;
            return (
              <g key={s.key} onMouseEnter={() => setHover(i)}>
                {/* soft base */}
                <path
                  d={path}
                  fill="none"
                  stroke="var(--color-hairline)"
                  strokeWidth={hover === i ? 10 : 8}
                  strokeLinecap="round"
                  style={{ transition: "stroke-width 400ms" }}
                />
                {/* colored ribbon (partial by value) */}
                <path
                  d={path}
                  fill="none"
                  stroke={`url(#rib-${i})`}
                  strokeWidth={hover === i ? 6 : 4}
                  strokeLinecap="round"
                  strokeDasharray={`${(s.value / 100) * W} ${W}`}
                  style={{
                    transition: "stroke-width 400ms",
                    filter: hover === i ? "drop-shadow(0 0 4px color-mix(in oklab, var(--color-copper) 40%, transparent))" : "none",
                  }}
                />
                {/* moving pulse dot along ribbon */}
                <circle r={hover === i ? 3.5 : 2.4} fill={colorFor(s.value)} opacity={0.85}>
                  <animateMotion dur={`${6 + i}s`} repeatCount="indefinite" path={path} />
                </circle>
                {/* label */}
                <text
                  x={10}
                  y={yBase - 10}
                  className="fill-ink-soft"
                  style={{
                    font: "500 10px var(--font-sans)",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    fill: hover === i ? "var(--color-ink)" : "var(--color-ink-mute)",
                    transition: "fill 300ms",
                  }}
                >
                  {s.key}
                </text>
                <text
                  x={W - 10}
                  y={yBase - 10}
                  textAnchor="end"
                  className="tabular-nums"
                  style={{
                    font: "500 11px var(--font-mono)",
                    fill: colorFor(s.value),
                  }}
                >
                  {s.value}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 pt-4 border-t hairline text-[12.5px] text-ink-soft leading-relaxed">
        <span className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium mr-2">
          {active.key}
        </span>
        {active.note}
      </div>
    </div>
  );
}
