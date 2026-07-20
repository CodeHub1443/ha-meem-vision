import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  TrendingUp,
  ShieldCheck,
  Flame,
  Clock,
  Check,
  X,
  HelpCircle,
  ChevronRight,
} from "lucide-react";
import { Sidebar } from "@/components/hameem/Sidebar";
import { TopNav } from "@/components/hameem/TopNav";
import { EnterpriseMap } from "@/components/hameem/EnterpriseMap";
import { HealthRadial } from "@/components/hameem/HealthRadial";
import { Copilot } from "@/components/hameem/Copilot";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Ha-Meem OS — Good Morning, Mr. Sajib" },
      {
        name: "description",
        content:
          "Executive operating system for Ha-Meem Group. 26 factories, one calm morning briefing.",
      },
    ],
  }),
});

function Dashboard() {
  const [copilotOpen, setCopilotOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-[240px]">
        <div className="max-w-[1440px] mx-auto px-8 pb-24">
          <TopNav onOpenCopilot={() => setCopilotOpen(true)} />

          <Hero onOpenCopilot={() => setCopilotOpen(true)} />

          <Priorities />

          <div className="grid grid-cols-12 gap-6 mt-8">
            <div className="col-span-12 xl:col-span-8">
              <EnterpriseMap />
            </div>
            <div className="col-span-12 xl:col-span-4">
              <HealthRadial />
            </div>
          </div>

          <AIInsights />

          <div className="grid grid-cols-12 gap-6 mt-8">
            <div className="col-span-12 lg:col-span-5">
              <Timeline />
            </div>
            <div className="col-span-12 lg:col-span-7">
              <Decisions />
            </div>
          </div>

          <Footer />
        </div>
      </main>

      <Copilot open={copilotOpen} onClose={() => setCopilotOpen(false)} />

      {!copilotOpen && (
        <button
          onClick={() => setCopilotOpen(true)}
          className="fixed bottom-8 right-8 z-40 group"
          aria-label="Open AI Copilot"
        >
          <span className="absolute inset-0 rounded-full bg-copper/30 blur-xl group-hover:bg-copper/50 transition-all" />
          <span className="relative flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-ink text-primary-foreground shadow-float text-[13px] font-medium">
            <Sparkles className="w-4 h-4 text-copper-glow" strokeWidth={1.8} />
            AI Copilot
          </span>
        </button>
      )}
    </div>
  );
}

/* ---------------- Hero ---------------- */

function Hero({ onOpenCopilot }: { onOpenCopilot: () => void }) {
  const briefing = [
    { label: "3 factories require your attention", tone: "warn" },
    { label: "2 buyers have delayed approvals", tone: "warn" },
    { label: "Production is running at 94%", tone: "good" },
    { label: "1 shipment likely to miss schedule", tone: "risk" },
  ];
  return (
    <section className="pt-14 pb-10">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-ink-mute font-medium mb-4">
        <span className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse-node" />
        Monday · 20 July 2026 · Executive Briefing
      </div>
      <h1 className="font-display text-[64px] leading-[1.02] tracking-[-0.03em] text-ink font-normal">
        Good morning, <span className="italic text-copper">Mr. Sajib.</span>
      </h1>
      <p className="mt-6 max-w-3xl text-[17px] leading-[1.7] text-ink-soft">
        Overnight your enterprise moved through 214 events. Here is what deserves five
        minutes of your attention this morning — everything else is handled.
      </p>

      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl">
        {briefing.map((b, i) => (
          <div
            key={i}
            className="card-editorial p-4 animate-float-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full mb-2 ${
                b.tone === "good"
                  ? "bg-success"
                  : b.tone === "warn"
                    ? "bg-warning"
                    : "bg-critical"
              }`}
            />
            <div className="text-[13px] leading-snug text-ink">{b.label}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button className="group inline-flex items-center gap-2.5 pl-5 pr-3 py-3 rounded-full bg-ink text-primary-foreground text-[13px] font-medium shadow-soft hover:shadow-float transition-all">
          Open Executive Briefing
          <span className="w-7 h-7 rounded-full bg-copper flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
          </span>
        </button>
        <button
          onClick={onOpenCopilot}
          className="inline-flex items-center gap-2 text-[13px] text-ink-soft hover:text-ink transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-copper" strokeWidth={1.8}/>
          Or ask Copilot anything
        </button>
        <div className="ml-auto text-right">
          <div className="text-[10px] uppercase tracking-wider text-ink-mute">
            Estimated Margin Risk Today
          </div>
          <div className="font-display text-2xl text-ink mt-1 tabular-nums">
            BDT 1.7 <span className="text-ink-mute font-sans text-base">Crore</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Priorities ---------------- */

const priorities = [
  {
    tag: "Factory 12",
    title: "Running behind by 8 points",
    body: "Cutting bottleneck since 04:12. H&M cutting order at risk.",
    icon: AlertTriangle,
    tone: "critical",
    cta: "See why",
  },
  {
    tag: "Buyer · H&M",
    title: "Shipment risk on Order #48210",
    body: "Airfreight probability now 61%. BDT 22L exposure.",
    icon: TrendingUp,
    tone: "watch",
    cta: "See timeline",
  },
  {
    tag: "Factory 8",
    title: "Exceptional performance",
    body: "Finished production 6h early. Suggested: line-level bonus.",
    icon: TrendingUp,
    tone: "good",
    cta: "Recommend bonus",
  },
  {
    tag: "Compliance",
    title: "Accord audit in 4 days",
    body: "12 checklist items open at Factory 7 & 17.",
    icon: ShieldCheck,
    tone: "watch",
    cta: "Open checklist",
  },
  {
    tag: "Security",
    title: "Fire alarm — resolved",
    body: "False positive at Factory 4 finishing floor. 03:12 AM.",
    icon: Flame,
    tone: "good",
    cta: "View incident",
  },
];

const toneMap = {
  critical: "text-critical bg-critical/8",
  watch: "text-warning bg-warning/10",
  good: "text-success bg-success/10",
} as const;

function Priorities() {
  return (
    <section className="mt-4">
      <SectionHeader
        kicker="Executive Priorities"
        title="What deserves your attention"
        subtitle="Five items surfaced from 214 overnight events."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {priorities.map((p, i) => (
          <button
            key={i}
            className="card-editorial card-hover text-left p-5 flex flex-col animate-float-in"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${toneMap[p.tone as keyof typeof toneMap]}`}
              >
                <p.icon className="w-4 h-4" strokeWidth={1.8} />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-ink-mute font-medium">
                {p.tag}
              </span>
            </div>
            <h4 className="font-display text-[18px] leading-tight text-ink mb-2">
              {p.title}
            </h4>
            <p className="text-[12.5px] text-ink-soft leading-relaxed flex-1">
              {p.body}
            </p>
            <div className="mt-4 pt-4 border-t hairline flex items-center justify-between text-[12px] text-copper font-medium">
              {p.cta}
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2} />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- AI Insights ---------------- */

const insights = [
  {
    headline: "Factory 17 will miss shipment by Thursday",
    context: "If nothing changes",
    confidence: 94,
    reasoning:
      "Line 5 is running 14% below plan. Cutting queue is 3.2 days deep. Buyer Zara requires wet-processing complete by Wed evening.",
    action: "Move 22 operators from Line 3 to cutting for this shift.",
    impact: "Recovers ~6 pts efficiency. Ships on time.",
  },
  {
    headline: "Buyer Zara approval likely to delay air shipment",
    context: "Merchandising escalation window closing",
    confidence: 73,
    reasoning:
      "Approval has been pending 38 hours. Historical median at this pattern is 61 hours, which forces airfreight for 42% of similar orders.",
    action: "Escalate to merchandising lead & auto-draft buyer email.",
    impact: "Extra freight cost avoided: BDT 19 Lakh.",
  },
];

function AIInsights() {
  return (
    <section className="mt-10">
      <SectionHeader
        kicker="AI Intelligence"
        title="What is likely to happen next"
        subtitle="Predictions with confidence, reasoning, and a recommended action."
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {insights.map((it, i) => (
          <article
            key={i}
            className="card-editorial card-hover p-7 relative overflow-hidden animate-float-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div
              className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-copper/5 blur-3xl pointer-events-none"
              aria-hidden
            />
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-copper" strokeWidth={1.8}/>
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-mute font-medium">
                {it.context}
              </span>
            </div>
            <h4 className="font-display text-[24px] leading-[1.2] text-ink mb-5 max-w-md">
              {it.headline}
            </h4>

            <div className="flex items-center gap-4 mb-6">
              <ConfidenceRing value={it.confidence} />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-ink-mute">
                  Confidence
                </div>
                <div className="font-display text-2xl text-ink tabular-nums">
                  {it.confidence}%
                </div>
              </div>
            </div>

            <div className="space-y-3 text-[12.5px] leading-relaxed">
              <Row label="Reasoning" value={it.reasoning} />
              <Row label="Recommended" value={it.action} accent />
              <Row label="Business Impact" value={it.impact} />
            </div>

            <div className="mt-6 pt-5 border-t hairline flex items-center gap-2">
              <button className="flex-1 py-2.5 rounded-lg bg-ink text-primary-foreground text-[12px] font-medium hover:bg-ink-soft transition-colors">
                Approve
              </button>
              <button className="px-4 py-2.5 rounded-lg border hairline text-[12px] font-medium text-ink-soft hover:bg-surface-2 transition-colors">
                Decline
              </button>
              <button className="px-4 py-2.5 rounded-lg text-[12px] font-medium text-ink-mute hover:text-ink transition-colors">
                Ask why
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ConfidenceRing({ value }: { value: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const dash = (value / 100) * c;
  return (
    <div className="relative w-14 h-14">
      <svg viewBox="0 0 60 60" className="-rotate-90 w-full h-full">
        <circle cx="30" cy="30" r={r} fill="none" stroke="var(--color-hairline)" strokeWidth="4" />
        <circle
          cx="30"
          cy="30"
          r={r}
          fill="none"
          stroke="var(--color-copper)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
        />
      </svg>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3">
      <div className="text-[10px] uppercase tracking-wider text-ink-mute font-medium pt-0.5">
        {label}
      </div>
      <div className={accent ? "text-ink font-medium" : "text-ink-soft"}>{value}</div>
    </div>
  );
}

/* ---------------- Timeline ---------------- */

const events = [
  { time: "08:02", tag: "Production", text: "Line efficiency at Factory 21 up 6%.", tone: "good" },
  { time: "06:31", tag: "Buyer", text: "Gap approved order #48119.", tone: "good" },
  { time: "05:14", tag: "Export", text: "Container CTG-4820 cleared customs.", tone: "good" },
  { time: "03:12", tag: "Security", text: "Fire alarm at Factory 4 — false positive.", tone: "watch" },
  { time: "02:48", tag: "Compliance", text: "Weekly ETP report auto-filed.", tone: "good" },
  { time: "01:42", tag: "Production", text: "Factory 8 finished order 6h early.", tone: "good" },
  { time: "00:19", tag: "AI", text: "Predicted Factory 17 shipment risk.", tone: "watch" },
];

function Timeline() {
  return (
    <div className="card-editorial p-6">
      <SectionHeader
        kicker="Overnight"
        title="What changed"
        subtitle="Since you closed the OS at 22:14 last night."
        compact
      />
      <ol className="relative mt-2">
        <div className="absolute left-[54px] top-1 bottom-1 w-px bg-hairline" />
        {events.map((e, i) => (
          <li
            key={i}
            className="group relative flex gap-4 py-3 pr-2 rounded-lg hover:bg-surface-2/60 transition-colors cursor-pointer"
          >
            <time className="w-[44px] pt-0.5 text-[11px] font-mono text-ink-mute tabular-nums">
              {e.time}
            </time>
            <span
              className={`relative z-10 mt-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-background ${
                e.tone === "good"
                  ? "bg-success"
                  : e.tone === "watch"
                    ? "bg-warning"
                    : "bg-critical"
              }`}
            />
            <div className="flex-1 pl-2">
              <div className="text-[10px] uppercase tracking-wider text-ink-mute font-medium mb-0.5">
                {e.tag}
              </div>
              <div className="text-[13px] text-ink leading-snug">{e.text}</div>
            </div>
            <ChevronRight className="w-4 h-4 text-ink-mute opacity-0 group-hover:opacity-100 transition-opacity self-center" strokeWidth={1.6}/>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- Decisions ---------------- */

const decisions = [
  {
    title: "Approve overtime — Factory 12 cutting",
    impact: "Prevents H&M shipment slip · BDT 22L saved",
    buyer: "H&M",
    deadline: "Before 12:00 today",
    urgency: "high",
  },
  {
    title: "Approve supplier switch — YKK zippers",
    impact: "Lead time -6 days on 3 open orders",
    buyer: "Zara, Uniqlo",
    deadline: "Before Wed",
    urgency: "med",
  },
  {
    title: "Approve CAP — Factory 7 audit",
    impact: "Clears Accord audit precondition",
    buyer: "M&S",
    deadline: "In 4 days",
    urgency: "med",
  },
  {
    title: "Approve air shipment — Order #48210",
    impact: "Fallback if buyer approval slips past 18:00",
    buyer: "H&M",
    deadline: "Standby",
    urgency: "low",
  },
];

const urgencyRing = {
  high: "bg-critical",
  med: "bg-warning",
  low: "bg-success",
} as const;

function Decisions() {
  return (
    <div className="card-editorial p-6">
      <SectionHeader
        kicker="Today's Decisions"
        title="Four things need you"
        subtitle="Not tasks — decisions only you can make."
        compact
      />
      <div className="mt-2 space-y-2">
        {decisions.map((d, i) => (
          <div
            key={i}
            className="group flex items-start gap-4 p-4 rounded-xl hover:bg-surface-2/70 border border-transparent hover:border-hairline transition-all"
          >
            <div className="flex items-center gap-2 pt-1">
              <span
                className={`w-1.5 h-1.5 rounded-full ${urgencyRing[d.urgency as keyof typeof urgencyRing]} animate-pulse-node`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[14px] font-medium text-ink leading-snug">
                {d.title}
              </div>
              <div className="mt-1 text-[12px] text-ink-soft">{d.impact}</div>
              <div className="mt-2 flex items-center gap-4 text-[11px] text-ink-mute">
                <span className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-ink-mute" />
                  Buyer · {d.buyer}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" strokeWidth={1.6} />
                  {d.deadline}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
              <IconBtn icon={Check} tone="good" label="Approve" />
              <IconBtn icon={X} tone="bad" label="Reject" />
              <IconBtn icon={HelpCircle} tone="mute" label="More info" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IconBtn({
  icon: Icon,
  tone,
  label,
}: {
  icon: typeof Check;
  tone: "good" | "bad" | "mute";
  label: string;
}) {
  const cls =
    tone === "good"
      ? "hover:bg-success/15 hover:text-success"
      : tone === "bad"
        ? "hover:bg-critical/15 hover:text-critical"
        : "hover:bg-surface-2 hover:text-ink";
  return (
    <button
      title={label}
      aria-label={label}
      className={`w-8 h-8 rounded-lg text-ink-mute flex items-center justify-center transition-colors ${cls}`}
    >
      <Icon className="w-4 h-4" strokeWidth={1.8} />
    </button>
  );
}

/* ---------------- Bits ---------------- */

function SectionHeader({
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
    <div className={compact ? "mb-4" : "mt-12 mb-6 flex items-end justify-between"}>
      <div>
        <div className="text-[10px] uppercase tracking-[0.14em] text-ink-mute font-medium mb-1.5">
          {kicker}
        </div>
        <h3 className="font-display text-[26px] leading-tight text-ink">{title}</h3>
        {subtitle && (
          <p className="mt-1 text-[13px] text-ink-soft max-w-md">{subtitle}</p>
        )}
      </div>
      {!compact && (
        <button className="hidden md:inline-flex items-center gap-1.5 text-[12px] text-ink-soft hover:text-copper transition-colors">
          View all
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
        </button>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-16 pt-8 border-t hairline flex items-center justify-between text-[11px] text-ink-mute">
      <div className="flex items-center gap-2">
        <div className="w-4 h-4 rounded bg-ink flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-sm bg-copper-glow" />
        </div>
        <span>Ha-Meem OS · v2026.7 · Built exclusively for Ha-Meem Group</span>
      </div>
      <span>Last sync 12s ago · Model: Ha-Meem-Intel-4</span>
    </footer>
  );
}
