import { createFileRoute } from "@tanstack/react-router";
import { FileCheck2, CheckCircle2, AlertCircle, Leaf, Calendar } from "lucide-react";
import { Shell, PageHeader, SectionHeader } from "@/components/hameem/Shell";

export const Route = createFileRoute("/compliance")({
  component: CompliancePage,
  head: () => ({ meta: [{ title: "Compliance — Ha-Meem OS" }, { name: "description", content: "Buyer audits, CAP status, C-TPAT, ESG, and factory readiness." }] }),
});

const audits = [
  { buyer: "H&M", factory: "F01", date: "Jul 24", status: "Ready", score: 96 },
  { buyer: "Zara", factory: "F04", date: "Jul 26", status: "In prep", score: 88 },
  { buyer: "M&S", factory: "F07", date: "Jul 28", status: "12 CAP open", score: 74 },
  { buyer: "Uniqlo", factory: "F02", date: "Aug 03", status: "Ready", score: 94 },
  { buyer: "Levi's", factory: "F13", date: "Aug 08", status: "Ready", score: 92 },
];

const scores = [
  { name: "C-TPAT", value: 94 },
  { name: "Accord", value: 88 },
  { name: "SEDEX SMETA", value: 91 },
  { name: "WRAP", value: 96 },
  { name: "ISO 14001", value: 89 },
  { name: "GOTS", value: 82 },
];

function CompliancePage() {
  return (
    <Shell>
      <PageHeader
        kicker="Enterprise · Compliance"
        title="Audit-ready, every day."
        subtitle="Buyer audits, corrective-action plans, certification scores, and ESG in one command surface."
        actions={
          <div className="flex items-center gap-4">
            <ComplianceScore />
          </div>
        }
      />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-7">
          <div className="card-editorial p-6">
            <SectionHeader kicker="Upcoming Audits" title="Next 30 days" compact />
            <div className="mt-3 space-y-2">
              {audits.map((a, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface-2/60 border border-transparent hover:border-hairline transition-all">
                  <div className="w-11 h-11 rounded-lg bg-copper-tint flex flex-col items-center justify-center">
                    <Calendar className="w-3.5 h-3.5 text-copper" strokeWidth={1.8} />
                    <span className="text-[9px] text-copper font-mono mt-0.5">{a.date}</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-display text-[16px] text-ink">{a.buyer} · {a.factory}</div>
                    <div className="text-[12px] text-ink-mute mt-0.5">{a.status}</div>
                  </div>
                  <div className="text-right">
                    <div className={`font-display text-[22px] tabular-nums ${a.score >= 90 ? "text-success" : a.score >= 80 ? "text-warning" : "text-critical"}`}>{a.score}</div>
                    <div className="text-[10px] uppercase tracking-wider text-ink-mute">Readiness</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-editorial p-6 mt-6">
            <SectionHeader kicker="Corrective Actions" title="Open findings" compact />
            <div className="mt-3 space-y-3">
              {[
                { txt: "F07 · Emergency exit signage in Zone C", tag: "M&S Audit", tone: "warn" },
                { txt: "F17 · Chemical MSDS refresh required", tag: "Accord", tone: "warn" },
                { txt: "F12 · Overtime records reconciliation", tag: "SEDEX", tone: "bad" },
              ].map((f, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg border hairline">
                  <AlertCircle className={`w-4 h-4 mt-0.5 ${f.tone === "bad" ? "text-critical" : "text-warning"}`} strokeWidth={1.8} />
                  <div className="flex-1">
                    <div className="text-[13px] text-ink">{f.txt}</div>
                    <div className="text-[10px] uppercase tracking-wider text-ink-mute mt-1">{f.tag}</div>
                  </div>
                  <button className="text-[11px] text-copper font-medium">Resolve</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div className="card-editorial p-6">
            <SectionHeader kicker="Certifications" title="Scorecard" compact />
            <div className="mt-4 space-y-3">
              {scores.map((s) => (
                <div key={s.name} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-success" strokeWidth={1.8} />
                  <div className="flex-1 text-[13px] text-ink">{s.name}</div>
                  <div className="w-32 h-1.5 rounded-full bg-surface-2 overflow-hidden">
                    <div className="h-full copper-brushed rounded-full" style={{ width: `${s.value}%` }} />
                  </div>
                  <div className="w-8 text-right text-[12px] font-mono text-ink">{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card-editorial p-6 relative overflow-hidden">
            <div className="absolute -right-16 -top-16 w-40 h-40 rounded-full bg-success/10 blur-3xl" />
            <div className="flex items-center gap-2 mb-3">
              <Leaf className="w-4 h-4 text-success" strokeWidth={1.8} />
              <span className="text-[10px] uppercase tracking-[0.16em] text-ink-mute font-medium">ESG Summary</span>
            </div>
            <h3 className="font-display text-[24px] text-ink leading-tight">Green fabric, green energy.</h3>
            <div className="grid grid-cols-2 gap-3 mt-5">
              <ESGCell label="Renewable Energy" value="42%" />
              <ESGCell label="Water Recycled" value="61%" />
              <ESGCell label="LEED Certified" value="9 sites" />
              <ESGCell label="Carbon (t · MTD)" value="-14%" />
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

function ComplianceScore() {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border hairline bg-card">
      <FileCheck2 className="w-4 h-4 text-copper" strokeWidth={1.8} />
      <div>
        <div className="text-[10px] uppercase tracking-[0.14em] text-ink-mute">Overall Score</div>
        <div className="font-display text-[22px] text-ink tabular-nums leading-none mt-0.5">91<span className="text-ink-mute text-base"> / 100</span></div>
      </div>
    </div>
  );
}

function ESGCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-lg border hairline">
      <div className="text-[10px] uppercase tracking-wider text-ink-mute">{label}</div>
      <div className="font-display text-[20px] text-ink tabular-nums mt-1">{value}</div>
    </div>
  );
}
