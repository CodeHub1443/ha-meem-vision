import { Search, Bell, Sparkles, Cloud } from "lucide-react";
import { ThemeToggle } from "@/components/hameem/ThemeToggle";
import { useEffect, useState } from "react";

export function TopNav({ onOpenCopilot }: { onOpenCopilot: () => void }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-BD", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const i = setInterval(tick, 30_000);
    return () => clearInterval(i);
  }, []);

  return (
    <header className="sticky top-0 z-30 -mx-8 px-8 py-5 backdrop-blur-xl bg-background/70 border-b hairline">
      <div className="flex items-center gap-4">
        <div className="flex-1 max-w-xl">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-mute" strokeWidth={1.6}/>
            <input
              placeholder="Search factories, orders, buyers, people…"
              className="w-full pl-10 pr-16 py-2.5 rounded-xl bg-surface-2/70 border hairline text-[13px] text-ink placeholder:text-ink-mute focus:outline-none focus:border-copper/40 transition-colors"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-ink-mute font-mono px-1.5 py-0.5 rounded border hairline bg-card">
              ⌘K
            </kbd>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[12px] text-ink-soft px-3 py-1.5 rounded-lg">
          <Cloud className="w-3.5 h-3.5" strokeWidth={1.6} />
          <span className="font-medium">28°</span>
          <span className="text-ink-mute">Dhaka</span>
          <span className="w-px h-3 bg-hairline mx-2" />
          <span className="font-mono tabular-nums">{time}</span>
        </div>

        <button
          onClick={onOpenCopilot}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-ink text-primary-foreground text-[12px] font-medium hover:bg-ink-soft transition-colors shadow-soft"
        >
          <Sparkles className="w-3.5 h-3.5 text-copper-glow" strokeWidth={1.8}/>
          Ask Copilot
        </button>

        <ThemeToggle />

        <button className="relative w-9 h-9 rounded-lg border hairline bg-card hover:bg-surface-2 transition-colors flex items-center justify-center">
          <Bell className="w-4 h-4 text-ink-soft" strokeWidth={1.6}/>
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-copper animate-pulse-node" />
        </button>

        <div className="flex items-center gap-2.5 pl-2">
          <div className="flex flex-col items-end leading-tight">
            <span className="text-[12px] font-medium text-ink">Mr. Sajid</span>
            <span className="text-[10px] text-ink-mute">Chairman & CEO</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-copper to-copper-soft flex items-center justify-center text-primary-foreground font-display font-medium text-sm shadow-soft">
            S
          </div>
        </div>
      </div>
    </header>
  );
}
