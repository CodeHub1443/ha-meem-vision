import { useState, type ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";
import { Copilot } from "./Copilot";

export function Shell({ children }: { children: ReactNode }) {
  const [copilotOpen, setCopilotOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-[240px]">
        <div className="max-w-[1440px] mx-auto px-8 pb-24">
          <TopNav onOpenCopilot={() => setCopilotOpen(true)} />
          <div className="animate-float-in">{children}</div>
        </div>
      </main>

      <Copilot open={copilotOpen} onClose={() => setCopilotOpen(false)} />

      {!copilotOpen && (
        <button
          onClick={() => setCopilotOpen(true)}
          className="fixed bottom-8 right-8 z-40 group"
          aria-label="Open AI Copilot"
        >
          <span className="absolute inset-0 rounded-full bg-copper/25 blur-xl group-hover:bg-copper/40 transition-all" />
          <span className="relative flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-ink text-primary-foreground shadow-float text-[13px] font-medium">
            <Sparkles className="w-4 h-4 text-copper-glow" strokeWidth={1.8} />
            AI Copilot
          </span>
        </button>
      )}
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  subtitle,
  actions,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="pt-12 pb-10 flex items-end justify-between gap-6 flex-wrap">
      <div>
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-ink-mute font-medium mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse-node" />
          {kicker}
        </div>
        <h1 className="font-display text-[52px] leading-[1.02] tracking-[-0.03em] text-ink font-normal">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-ink-soft">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </header>
  );
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
  compact,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "mb-4" : "mt-10 mb-6"}>
      <div className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium mb-1.5">
        {kicker}
      </div>
      <h3 className="font-display text-[24px] leading-tight text-ink">{title}</h3>
      {subtitle && (
        <p className="mt-1 text-[13px] text-ink-soft max-w-xl">{subtitle}</p>
      )}
    </div>
  );
}
