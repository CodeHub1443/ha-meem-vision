import {
  LayoutDashboard,
  Factory,
  ShoppingBag,
  Cog,
  Users,
  Sparkles,
  ShieldCheck,
  FileCheck2,
  BarChart3,
  Settings,
} from "lucide-react";

const items = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Factory, label: "Factories", badge: "26" },
  { icon: ShoppingBag, label: "Orders" },
  { icon: Cog, label: "Production" },
  { icon: Users, label: "Buyers" },
  { icon: Sparkles, label: "AI Intelligence", accent: true },
  { icon: ShieldCheck, label: "Security" },
  { icon: FileCheck2, label: "Compliance" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[240px] flex-col px-5 py-8 border-r hairline bg-surface/60 backdrop-blur-xl z-40">
      <div className="flex items-center gap-2.5 px-2 mb-10">
        <div className="relative w-8 h-8 rounded-lg bg-ink flex items-center justify-center">
          <div className="w-3 h-3 rounded-sm bg-copper-glow"></div>
          <div className="absolute inset-0 rounded-lg ring-1 ring-copper/40"></div>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold tracking-tight text-ink">Ha-Meem OS</span>
          <span className="text-[10px] text-ink-mute tracking-wide uppercase mt-0.5">
            Executive
          </span>
        </div>
      </div>

      <nav className="flex flex-col gap-0.5">
        {items.map((it) => (
          <button
            key={it.label}
            className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-all
              ${
                it.active
                  ? "bg-card shadow-soft text-ink"
                  : "text-ink-soft hover:bg-card/60 hover:text-ink"
              }`}
          >
            <it.icon
              className={`w-[15px] h-[15px] ${it.accent ? "text-copper" : ""} ${it.active ? "text-copper" : ""}`}
              strokeWidth={1.6}
            />
            <span className="flex-1 text-left font-medium">{it.label}</span>
            {it.badge && (
              <span className="text-[10px] text-ink-mute font-mono">{it.badge}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="mt-auto">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-node" />
            <span className="text-[10px] uppercase tracking-wider text-ink-mute font-medium">
              System Nominal
            </span>
          </div>
          <p className="text-[11px] text-ink-soft leading-relaxed">
            All 26 factories reporting. Last sync 12 seconds ago.
          </p>
        </div>
      </div>
    </aside>
  );
}
