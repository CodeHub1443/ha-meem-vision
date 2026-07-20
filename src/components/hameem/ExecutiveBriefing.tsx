import { ArrowRight, Clock } from "lucide-react";
import { useCountUp } from "@/hooks/use-count-up";
import { briefing } from "@/lib/hameem-enterprise";

export function ExecutiveBriefing() {
  const events = useCountUp(briefing.eventsOvernight, 1400);
  const auto = useCountUp(briefing.autoResolved, 1600);
  const you = useCountUp(briefing.requireYou, 900);
  const margin = useCountUp(briefing.marginExposureBDT, 1500, 1);
  const recovery = useCountUp(briefing.recoveryOpportunityBDT, 1500, 1);

  return (
    <section className="mt-8 grid grid-cols-12 gap-4">
      <Stat span="col-span-6 md:col-span-4 xl:col-span-2" kicker="Overnight events" value={events} sub="processed" />
      <Stat span="col-span-6 md:col-span-4 xl:col-span-2" kicker="Auto-resolved" value={auto} sub="no action needed" tone="good" />
      <Stat span="col-span-6 md:col-span-4 xl:col-span-2" kicker="Need your call" value={you} sub="decisions surfaced" tone="warn" pulse />
      <Stat span="col-span-6 md:col-span-6 xl:col-span-2" kicker="Margin exposure" value={margin} unit="Cr" prefix="BDT" sub="today" tone="warn" />
      <Stat span="col-span-6 md:col-span-6 xl:col-span-2" kicker="Recovery upside" value={recovery} unit="Cr" prefix="BDT" sub="if actioned" tone="good" />

      <div className="col-span-12 xl:col-span-2 card-editorial p-5 flex flex-col justify-between animate-float-in" style={{ animationDelay: "500ms" }}>
        <div>
          <div className="text-[9px] uppercase tracking-[0.18em] text-ink-mute font-medium">Briefing</div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-display text-3xl text-ink tabular-nums">{briefing.briefingMinutes}</span>
            <span className="text-[11px] text-ink-mute">min read</span>
          </div>
          <div className="mt-1 flex items-center gap-1 text-[11px] text-ink-mute">
            <Clock className="w-3 h-3" strokeWidth={1.6} />
            <span>Ready now</span>
          </div>
        </div>
        <button className="mt-3 group inline-flex items-center justify-between gap-2 pl-3 pr-2 py-2 rounded-lg bg-ink text-primary-foreground text-[12px] font-medium hover:shadow-float transition-all">
          Start Executive Brief
          <span className="w-5 h-5 rounded-full copper-brushed flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
            <ArrowRight className="w-3 h-3 text-background" strokeWidth={2} />
          </span>
        </button>
      </div>
    </section>
  );
}

function Stat({
  span,
  kicker,
  value,
  sub,
  unit,
  prefix,
  tone,
  pulse,
}: {
  span: string;
  kicker: string;
  value: number;
  sub: string;
  unit?: string;
  prefix?: string;
  tone?: "good" | "warn";
  pulse?: boolean;
}) {
  const dotColor =
    tone === "good" ? "bg-success" : tone === "warn" ? "bg-warning" : "bg-ink-mute";
  return (
    <div className={`${span} card-editorial card-hover p-5 animate-float-in relative overflow-hidden`}>
      <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-mute font-medium">
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor} ${pulse ? "breathe" : ""}`} />
        {kicker}
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        {prefix && <span className="text-[11px] text-ink-mute font-medium">{prefix}</span>}
        <span className="font-display text-[34px] leading-none text-ink tabular-nums">{value}</span>
        {unit && <span className="text-[13px] text-ink-mute">{unit}</span>}
      </div>
      <div className="mt-1 text-[11px] text-ink-mute">{sub}</div>
    </div>
  );
}
