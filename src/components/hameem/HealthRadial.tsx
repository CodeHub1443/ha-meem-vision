import { useState } from "react";

const categories = [
  { key: "Production", value: 94, note: "94% average line efficiency across 26 factories." },
  { key: "Finance", value: 88, note: "Working capital healthy. Margin trending -0.4pp week-over-week." },
  { key: "Security", value: 96, note: "One resolved incident overnight. All perimeter systems green." },
  { key: "Compliance", value: 82, note: "Accord audit in 4 days at Factory 7. CAP 3 items open." },
  { key: "Export", value: 91, note: "128 shipments in flight. 1 at risk of missing schedule." },
];

const colorFor = (v: number) =>
  v >= 90 ? "var(--color-success)" : v >= 80 ? "var(--color-warning)" : "var(--color-critical)";

export function HealthRadial() {
  const [hover, setHover] = useState(0);
  const active = categories[hover];
  const size = 260;
  const cx = size / 2;
  const cy = size / 2;

  return (
    <div className="card-editorial card-hover p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-ink-mute font-medium mb-1.5">
            Enterprise Health
          </div>
          <h3 className="font-display text-2xl text-ink">Composite Index</h3>
        </div>
        <div className="text-right">
          <div className="font-display text-4xl text-ink tabular-nums">90</div>
          <div className="text-[10px] uppercase tracking-wider text-ink-mute">/ 100</div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            {categories.map((c, i) => {
              const radius = 40 + i * 18;
              const circumference = 2 * Math.PI * radius;
              const dash = (c.value / 100) * circumference;
              return (
                <g key={c.key}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke="var(--color-hairline)"
                    strokeWidth="6"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke={colorFor(c.value)}
                    strokeWidth={hover === i ? 8 : 6}
                    strokeLinecap="round"
                    strokeDasharray={`${dash} ${circumference}`}
                    style={{
                      transition: "stroke-width 300ms, opacity 300ms",
                      opacity: hover === i ? 1 : 0.85,
                    }}
                  />
                </g>
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="font-display text-3xl text-ink tabular-nums">{active.value}</div>
            <div className="text-[10px] uppercase tracking-wider text-ink-mute mt-1">
              {active.key}
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-1">
          {categories.map((c, i) => (
            <button
              key={c.key}
              onMouseEnter={() => setHover(i)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all ${
                hover === i ? "bg-surface-2" : "hover:bg-surface-2/50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: colorFor(c.value) }}
                />
                <span className="text-[13px] font-medium text-ink">{c.key}</span>
              </div>
              <span className="text-[13px] font-mono text-ink tabular-nums">{c.value}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t hairline text-[12px] text-ink-soft leading-relaxed">
        {active.note}
      </div>
    </div>
  );
}
