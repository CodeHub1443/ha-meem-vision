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
import { Link } from "@tanstack/react-router";

const items = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/" as const },
  { icon: Factory, label: "Factories", to: "/factories" as const, badge: "26" },
  { icon: ShoppingBag, label: "Orders", to: "/orders" as const },
  { icon: Cog, label: "Production", to: "/production" as const },
  { icon: Users, label: "Buyers", to: "/buyers" as const },
  { icon: Sparkles, label: "AI Intelligence", to: "/ai-intelligence" as const, accent: true },
  { icon: ShieldCheck, label: "Security", to: "/security" as const },
  { icon: FileCheck2, label: "Compliance", to: "/compliance" as const },
  { icon: BarChart3, label: "Reports", to: "/reports" as const },
  { icon: Settings, label: "Settings", to: "/settings" as const },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[240px] flex-col px-5 py-8 border-r hairline bg-surface/70 backdrop-blur-xl z-40">
      <Link to="/" className="flex items-center gap-2.5 px-2 mb-10">
        <div className="relative w-8 h-8 rounded-lg copper-brushed flex items-center justify-center shadow-soft">
          <div className="w-2.5 h-2.5 rounded-sm bg-background/90"></div>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold tracking-tight text-ink">Ha-Meem OS</span>
          <span className="text-[10px] text-ink-mute tracking-[0.14em] uppercase mt-0.5">
            Executive
          </span>
        </div>
      </Link>

      <nav className="flex flex-col gap-0.5">
        {items.map((it) => (
          <Link
            key={it.label}
            to={it.to}
            activeOptions={{ exact: it.to === "/" }}
            className="group relative flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-lg text-[13px] transition-all duration-300 text-ink-soft hover:text-ink data-[status=active]:text-ink"
          >
            <span
              className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-0 rounded-r-full bg-copper opacity-0 transition-all duration-300 group-data-[status=active]:h-5 group-data-[status=active]:opacity-100"
              aria-hidden
            />
            <it.icon
              className={`w-[15px] h-[15px] transition-colors duration-300 group-data-[status=active]:text-copper ${it.accent ? "text-copper" : ""}`}
              strokeWidth={1.6}
            />
            <span className="flex-1 text-left font-medium">{it.label}</span>
            {it.badge && (
              <span className="text-[10px] text-ink-mute font-mono">{it.badge}</span>
            )}
          </Link>
        ))}
      </nav>

      <div className="mt-auto">
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-node" />
            <span className="text-[10px] uppercase tracking-[0.14em] text-ink-mute font-medium">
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
