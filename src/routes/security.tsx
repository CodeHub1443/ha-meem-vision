import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, ScanFace, UserX, Users, Flame, DoorClosed, Video, ShieldAlert } from "lucide-react";
import { Shell, PageHeader, SectionHeader } from "@/components/hameem/Shell";

export const Route = createFileRoute("/security")({
  component: SecurityPage,
  head: () => ({ meta: [{ title: "Security Command — Ha-Meem OS" }, { name: "description", content: "Executive security command centre for all Ha-Meem facilities." }] }),
});

const modules = [
  { icon: ScanFace, name: "Face Recognition", status: "Active", detail: "48,203 identities · 26 sites" },
  { icon: UserX, name: "Watchlist", status: "Clear", detail: "0 matches today" },
  { icon: DoorClosed, name: "Unauthorised Access", status: "1 flagged", detail: "F12 · West gate 06:41" },
  { icon: Users, name: "Tailgating", status: "Monitoring", detail: "Threshold 2 events / hr" },
  { icon: Video, name: "Crowd Monitoring", status: "Nominal", detail: "18 dense zones tracked" },
  { icon: Flame, name: "Fire Detection", status: "Clear", detail: "Last drill · 3 days ago" },
];

const timeline = [
  { time: "08:12", site: "F03", event: "Visitor check-in · Buyer H&M team (4)", tone: "info" },
  { time: "06:41", site: "F12", event: "Unauthorised access attempt — west gate", tone: "warn" },
  { time: "05:20", site: "F08", event: "Shift change · 1,240 operators enrolled", tone: "info" },
  { time: "03:12", site: "F04", event: "Fire alarm — false positive, dust sensor", tone: "warn" },
  { time: "02:04", site: "F17", event: "Perimeter patrol completed", tone: "info" },
];

function SecurityPage() {
  return (
    <Shell>
      <PageHeader
        kicker="Enterprise · Security"
        title="Every facility, watched."
        subtitle="AI-assisted security command across 26 sites. Executive summary, not camera feeds."
        actions={<StatusPill label="All Systems Green" tone="good" />}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-8">
        {modules.map((m, i) => (
          <div key={m.name} className="card-editorial card-hover p-5 animate-float-in" style={{ animationDelay: `${i * 30}ms` }}>
            <m.icon className="w-4 h-4 text-copper mb-3" strokeWidth={1.6} />
            <div className="text-[13px] text-ink font-medium">{m.name}</div>
            <div className="text-[11px] text-ink-mute mt-1">{m.detail}</div>
            <div className="text-[10px] uppercase tracking-wider mt-3 text-ink-soft">{m.status}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-7 card-editorial p-6">
          <SectionHeader kicker="Live Timeline" title="Security events · last 12 hours" compact />
          <ol className="relative mt-3">
            <div className="absolute left-[52px] top-1 bottom-1 w-px bg-hairline" />
            {timeline.map((e, i) => (
              <li key={i} className="flex gap-4 py-3 rounded-lg hover:bg-surface-2/50 transition-colors">
                <time className="w-[44px] pt-0.5 text-[11px] font-mono text-ink-mute tabular-nums">{e.time}</time>
                <span className={`relative z-10 mt-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-background ${e.tone === "warn" ? "bg-warning" : "bg-success"}`} />
                <div className="flex-1 pl-2">
                  <div className="text-[10px] uppercase tracking-wider text-ink-mute mb-0.5">{e.site}</div>
                  <div className="text-[13px] text-ink">{e.event}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="col-span-12 lg:col-span-5 card-editorial p-6">
          <SectionHeader kicker="Incident Summary" title="Last 30 days" compact />
          <div className="grid grid-cols-2 gap-3 mt-3">
            <IncidentCell label="Access Violations" value="4" tone="warn" />
            <IncidentCell label="Fire Alarms" value="2" tone="warn" />
            <IncidentCell label="Watchlist Hits" value="0" tone="good" />
            <IncidentCell label="Visitor Check-ins" value="1,842" />
          </div>
          <div className="mt-4 p-4 rounded-xl bg-copper-tint border hairline">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-copper font-medium mb-1.5">
              <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.8} /> AI Insight
            </div>
            <p className="text-[13px] text-ink leading-relaxed">
              West-gate access attempts at F12 are up 3× this week. Recommend rotating shift supervisor and refreshing biometric enrolment.
            </p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function StatusPill({ label, tone }: { label: string; tone: "good" | "warn" }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border hairline text-[11px] font-medium ${tone === "good" ? "text-success" : "text-warning"}`}>
      <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.8} /> {label}
    </div>
  );
}

function IncidentCell({ label, value, tone }: { label: string; value: string; tone?: "good" | "warn" }) {
  const cls = tone === "good" ? "text-success" : tone === "warn" ? "text-warning" : "text-ink";
  return (
    <div className="p-4 rounded-xl border hairline">
      <div className="text-[10px] uppercase tracking-[0.14em] text-ink-mute mb-1.5">{label}</div>
      <div className={`font-display text-[28px] tabular-nums ${cls}`}>{value}</div>
    </div>
  );
}
