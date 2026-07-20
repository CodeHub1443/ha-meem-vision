import { useState } from "react";

type Factory = {
  id: string;
  name: string;
  x: number; // %
  y: number;
  status: "healthy" | "watch" | "critical";
  efficiency: number;
  buyer: string;
};

const factories: Factory[] = [
  { id: "F01", name: "Ashulia Denim", x: 46, y: 32, status: "healthy", efficiency: 96, buyer: "H&M" },
  { id: "F04", name: "Savar Knit-1", x: 44, y: 38, status: "healthy", efficiency: 92, buyer: "Zara" },
  { id: "F07", name: "Gazipur Woven", x: 51, y: 27, status: "watch", efficiency: 84, buyer: "Uniqlo" },
  { id: "F08", name: "Narayanganj Finishing", x: 52, y: 44, status: "healthy", efficiency: 98, buyer: "Gap" },
  { id: "F12", name: "Tongi Cutting", x: 49, y: 30, status: "critical", efficiency: 71, buyer: "H&M" },
  { id: "F14", name: "Chittagong Export", x: 72, y: 68, status: "healthy", efficiency: 93, buyer: "Levi's" },
  { id: "F17", name: "Mymensingh Line", x: 55, y: 18, status: "watch", efficiency: 82, buyer: "Zara" },
  { id: "F19", name: "Sylhet Sample", x: 78, y: 22, status: "healthy", efficiency: 90, buyer: "M&S" },
  { id: "F21", name: "Khulna Denim-2", x: 28, y: 62, status: "healthy", efficiency: 94, buyer: "Next" },
  { id: "F23", name: "Barisal Knit", x: 40, y: 74, status: "healthy", efficiency: 91, buyer: "C&A" },
  { id: "F25", name: "Rangpur Wash", x: 40, y: 12, status: "watch", efficiency: 86, buyer: "Puma" },
  { id: "F26", name: "Cumilla Assembly", x: 62, y: 52, status: "healthy", efficiency: 95, buyer: "Adidas" },
];

const statusColor = {
  healthy: "var(--color-success)",
  watch: "var(--color-warning)",
  critical: "var(--color-critical)",
} as const;

export function EnterpriseMap() {
  const [active, setActive] = useState<Factory | null>(null);

  return (
    <div className="card-editorial card-hover overflow-hidden relative">
      <div className="flex items-start justify-between p-6 pb-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-ink-mute font-medium mb-1.5">
            Live Enterprise Map
          </div>
          <h3 className="font-display text-2xl text-ink">Bangladesh · 26 Factories</h3>
        </div>
        <div className="flex items-center gap-4 text-[11px]">
          <Legend color="var(--color-success)" label="Healthy · 20" />
          <Legend color="var(--color-warning)" label="Watch · 4" />
          <Legend color="var(--color-critical)" label="Critical · 2" />
        </div>
      </div>

      <div className="relative mx-6 mb-6 aspect-[16/10] rounded-2xl grid-paper bg-surface/60 border hairline overflow-hidden">
        {/* Stylised Bangladesh outline */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="landfill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--color-copper)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="var(--color-copper)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path
            d="M38,8 L58,10 L68,18 L74,26 L82,22 L84,32 L74,38 L72,46 L66,52 L70,60 L78,66 L74,76 L64,78 L52,82 L44,88 L34,82 L28,70 L22,58 L26,48 L22,38 L28,26 L34,18 Z"
            fill="url(#landfill)"
            stroke="var(--color-copper)"
            strokeOpacity="0.35"
            strokeWidth="0.3"
            strokeDasharray="0.6 0.6"
          />
        </svg>

        {/* Rivers hint */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-40" preserveAspectRatio="none">
          <path d="M30,30 Q40,45 50,50 T70,70" stroke="var(--color-copper)" strokeOpacity="0.2" strokeWidth="0.4" fill="none"/>
          <path d="M45,20 Q52,40 60,55" stroke="var(--color-copper)" strokeOpacity="0.15" strokeWidth="0.35" fill="none"/>
        </svg>

        {factories.map((f, i) => (
          <button
            key={f.id}
            onMouseEnter={() => setActive(f)}
            onMouseLeave={() => setActive(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${f.x}%`, top: `${f.y}%`, animationDelay: `${i * 40}ms` }}
          >
            <span
              className="absolute inset-0 rounded-full animate-pulse-node"
              style={{
                background: statusColor[f.status],
                width: 18,
                height: 18,
                left: -9,
                top: -9,
                opacity: 0.35,
              }}
            />
            <span
              className="relative block rounded-full ring-2 ring-background transition-transform group-hover:scale-150"
              style={{ background: statusColor[f.status], width: 8, height: 8 }}
            />
          </button>
        ))}

        {active && (
          <div
            className="absolute z-10 pointer-events-none -translate-x-1/2 -translate-y-full mb-3 glass rounded-xl px-4 py-3 min-w-[200px] shadow-float animate-float-in"
            style={{ left: `${active.x}%`, top: `calc(${active.y}% - 14px)` }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: statusColor[active.status] }}
              />
              <span className="text-[10px] font-mono text-ink-mute">{active.id}</span>
            </div>
            <div className="font-display text-[15px] text-ink leading-tight">{active.name}</div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="text-ink-mute">Efficiency</span>
              <span className="font-mono text-ink font-medium">{active.efficiency}%</span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px]">
              <span className="text-ink-mute">Buyer</span>
              <span className="text-ink font-medium">{active.buyer}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-ink-soft">
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      <span>{label}</span>
    </div>
  );
}
