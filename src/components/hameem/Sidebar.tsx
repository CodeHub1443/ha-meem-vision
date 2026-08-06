import {
  LayoutDashboard,
  Factory,
  ShoppingBag,
  Ship,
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
  { icon: Ship, label: "Shipping", to: "/shipping" as const, badge: "34" },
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
    <aside className="hidden lg:flex fixed left-4 top-4 bottom-4 w-[236px] flex-col px-4 py-6 rounded-2xl border hairline z-40"
      style={{
        background: "linear-gradient(180deg, color-mix(in oklab, var(--color-surface) 92%, black) 0%, color-mix(in oklab, var(--color-background) 96%, black) 100%)",
        boxShadow: "0 30px 80px -30px rgb(0 0 0 / 0.6), inset 0 1px 0 rgb(255 255 255 / 0.04)",
      }}
    >
      <Link to="/" className="flex items-center gap-2.5 px-2 mb-8">
        <div className="relative w-8 h-8 rounded-lg flex items-center justify-center shadow-soft"
          style={{ background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))" }}>
          <div className="w-2.5 h-2.5 rounded-sm bg-background/90"></div>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold tracking-tight text-ink">Ha-Meem OS</span>
          <span className="text-[10px] text-ink-mute tracking-[0.14em] uppercase mt-0.5">
            Executive
          </span>
        </div>
      </Link>

      <nav className="flex flex-col gap-1">
        {items.map((it) => (
          <Link
            key={it.label}
            to={it.to}
            activeOptions={{ exact: it.to === "/" }}
            className="group relative flex items-center gap-3 pl-3.5 pr-3 py-2.5 rounded-xl text-[13px] transition-all duration-300 text-ink-soft hover:text-ink hover:bg-white/[0.03] data-[status=active]:text-ink data-[status=active]:font-semibold"
          >
            <span
              className="absolute inset-0 rounded-xl opacity-0 group-data-[status=active]:opacity-100 transition-opacity duration-300 -z-0"
              style={{
                background: "linear-gradient(90deg, color-mix(in oklab, var(--color-primary) 22%, transparent), color-mix(in oklab, var(--color-primary) 6%, transparent))",
                boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--color-primary) 35%, transparent), 0 8px 24px -12px color-mix(in oklab, var(--color-primary) 60%, transparent)",
              }}
              aria-hidden
            />
            <it.icon
              className={`relative w-[15px] h-[15px] transition-colors duration-300 group-data-[status=active]:text-primary ${it.accent ? "text-copper" : ""}`}
              strokeWidth={1.6}
            />
            <span className="relative flex-1 text-left">{it.label}</span>
            {it.badge && (
              <span className="relative text-[10px] text-ink-mute font-mono">{it.badge}</span>
            )}
          </Link>
        ))}
      </nav>

      <div className="mt-auto">
        <div className="rounded-xl p-4 border hairline"
          style={{
            background: "color-mix(in oklab, var(--color-card) 60%, transparent)",
            backdropFilter: "blur(20px)",
          }}
        >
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
