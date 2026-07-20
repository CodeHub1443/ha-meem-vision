import { CheckCircle2, Package, ShieldCheck, Sparkles, TrendingUp, AlertCircle } from "lucide-react";

type Event = {
  time: string;
  kind: "approval" | "milestone" | "shipment" | "incident" | "ai";
  title: string;
  detail: string;
  unit?: string;
};

const events: Event[] = [
  { time: "08:02", kind: "milestone", title: "Line efficiency +6% at Next Collections", detail: "Denim-2 line reached 94% sustained.", unit: "NCL" },
  { time: "07:41", kind: "ai", title: "AI rerouted 22 operators", detail: "Casual Garments cutting queue predicted to clear by 11:20.", unit: "CGL" },
  { time: "06:31", kind: "approval", title: "Gap approved order #48119", detail: "Chino Straight 38K pcs cleared for production.", unit: "AGL" },
  { time: "05:14", kind: "shipment", title: "Container CTG-4820 cleared customs", detail: "Levi's 501 · departed Chittagong 04:58.", unit: "HDN" },
  { time: "03:12", kind: "incident", title: "Fire alarm false positive", detail: "Casual Garments finishing floor — resolved in 4 min.", unit: "CGL" },
  { time: "02:48", kind: "milestone", title: "Weekly ETP report auto-filed", detail: "Washing unit — DoE portal acknowledged.", unit: "HWS" },
  { time: "01:42", kind: "milestone", title: "Apparels Gallery finished 6h early", detail: "Chino Straight programme — bonus recommendation queued.", unit: "AGL" },
  { time: "00:19", kind: "ai", title: "AI predicted Refat shipment risk", detail: "Zara approval > 38h — escalation drafted.", unit: "RGL" },
];

const kindMap = {
  approval: { icon: CheckCircle2, tone: "text-success", bg: "bg-success/8", label: "Approval" },
  milestone: { icon: TrendingUp, tone: "text-ink", bg: "bg-surface-2", label: "Milestone" },
  shipment: { icon: Package, tone: "text-copper", bg: "bg-copper/8", label: "Shipment" },
  incident: { icon: AlertCircle, tone: "text-warning", bg: "bg-warning/10", label: "Incident" },
  ai: { icon: Sparkles, tone: "text-copper", bg: "bg-copper/8", label: "AI" },
} as const;

export function ActivityStream() {
  return (
    <div className="card-editorial p-6 h-full">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-ink-mute font-medium mb-1.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-copper breathe" />
            Enterprise Activity
          </div>
          <h3 className="font-display text-2xl text-ink">Overnight Stream</h3>
        </div>
        <button className="text-[11px] text-ink-mute hover:text-ink transition-colors">
          View full log →
        </button>
      </div>

      <ol className="relative">
        <div className="absolute left-[52px] top-2 bottom-2 w-px bg-hairline" />
        {events.map((e, i) => {
          const K = kindMap[e.kind];
          const Icon = K.icon;
          return (
            <li
              key={i}
              className="group relative flex gap-4 py-3 pl-1 pr-2 rounded-xl hover:bg-surface-2/60 transition-colors cursor-pointer animate-float-in"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <time className="w-[44px] pt-1.5 text-[11px] font-mono text-ink-mute tabular-nums">
                {e.time}
              </time>
              <div className={`relative z-10 mt-0.5 w-8 h-8 rounded-full flex items-center justify-center ring-4 ring-background ${K.bg}`}>
                <ShieldIconFallback icon={Icon} tone={K.tone} />
              </div>
              <div className="flex-1 pl-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[9px] uppercase tracking-[0.16em] text-ink-mute font-medium">
                    {K.label}
                  </span>
                  {e.unit && (
                    <span className="text-[9px] font-mono text-ink-mute">· {e.unit}</span>
                  )}
                </div>
                <div className="text-[13.5px] text-ink leading-snug font-medium">{e.title}</div>
                <div className="mt-0.5 text-[12px] text-ink-soft leading-snug">{e.detail}</div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ShieldIconFallback({ icon: Icon, tone }: { icon: typeof ShieldCheck; tone: string }) {
  return <Icon className={`w-4 h-4 ${tone}`} strokeWidth={1.8} />;
}
