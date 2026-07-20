import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, Users, KeyRound, Sparkles, Bell, Plug, Shield, Palette } from "lucide-react";
import { Shell, PageHeader } from "@/components/hameem/Shell";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
  head: () => ({ meta: [{ title: "Settings — Ha-Meem OS" }, { name: "description", content: "Enterprise settings for Ha-Meem OS." }] }),
});

const groups = [
  { key: "org", icon: Building2, label: "Organization" },
  { key: "users", icon: Users, label: "Users" },
  { key: "roles", icon: KeyRound, label: "Roles" },
  { key: "ai", icon: Sparkles, label: "AI Preferences" },
  { key: "notif", icon: Bell, label: "Notifications" },
  { key: "int", icon: Plug, label: "Integrations" },
  { key: "sec", icon: Shield, label: "Security" },
  { key: "app", icon: Palette, label: "Appearance" },
] as const;

function SettingsPage() {
  const [active, setActive] = useState<(typeof groups)[number]["key"]>("org");

  return (
    <Shell>
      <PageHeader kicker="Enterprise · Settings" title="Configure Ha-Meem OS." subtitle="Organization, users, roles, AI behavior, and appearance." />

      <div className="grid grid-cols-12 gap-6">
        <aside className="col-span-12 md:col-span-3">
          <div className="card-editorial p-2">
            {groups.map((g) => (
              <button
                key={g.key}
                onClick={() => setActive(g.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] transition-all ${
                  active === g.key ? "bg-surface-2 text-ink" : "text-ink-soft hover:bg-surface-2/60"
                }`}
              >
                <g.icon className={`w-4 h-4 ${active === g.key ? "text-copper" : ""}`} strokeWidth={1.6} />
                <span className="font-medium">{g.label}</span>
              </button>
            ))}
          </div>
        </aside>

        <section className="col-span-12 md:col-span-9 card-editorial p-8">
          <Panel k={active} />
        </section>
      </div>
    </Shell>
  );
}

function Panel({ k }: { k: (typeof groups)[number]["key"] }) {
  const meta = groups.find((g) => g.key === k)!;
  return (
    <div className="animate-float-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-lg bg-copper-tint flex items-center justify-center">
          <meta.icon className="w-4 h-4 text-copper" strokeWidth={1.8} />
        </div>
        <h2 className="font-display text-[28px] text-ink">{meta.label}</h2>
      </div>
      <p className="text-[13px] text-ink-soft max-w-lg mb-8">
        {descriptions[k]}
      </p>

      <div className="space-y-4">
        {(fields[k] as { label: string; value: string; type?: "toggle" }[]).map((f) => (
          <div key={f.label} className="flex items-center justify-between py-4 border-b hairline last:border-0">
            <div>
              <div className="text-[13px] text-ink font-medium">{f.label}</div>
              <div className="text-[11px] text-ink-mute mt-0.5">{f.value}</div>
            </div>
            {f.type === "toggle" ? (
              <div className="w-10 h-6 rounded-full bg-copper relative">
                <div className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-background shadow-soft" />
              </div>
            ) : (
              <button className="text-[12px] text-copper font-medium">Edit</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const descriptions: Record<string, string> = {
  org: "Legal entity, registered office, and enterprise identifiers.",
  users: "Manage the humans with access to Ha-Meem OS.",
  roles: "Define what each role can see and do.",
  ai: "How Ha-Meem-Intel-4 should reason, escalate, and phrase itself.",
  notif: "Where the OS should reach you.",
  int: "Connect the enterprise to buyers, banks, and logistics.",
  sec: "Session policy, SSO, and audit trail.",
  app: "Personal preferences for how the OS looks.",
};

const fields: Record<string, { label: string; value: string; type?: "toggle" }[]> = {
  org: [
    { label: "Legal Name", value: "Ha-Meem Group Bangladesh Ltd." },
    { label: "Headquarters", value: "Ha-Meem Tower, Tejgaon I/A, Dhaka" },
    { label: "Registered Since", value: "1984" },
    { label: "Fiscal Year", value: "July → June" },
  ],
  users: [
    { label: "Active users", value: "84 across 26 sites" },
    { label: "Pending invites", value: "3" },
    { label: "SSO required", value: "Enforced for all executives", type: "toggle" },
  ],
  roles: [
    { label: "Chairman & CEO", value: "Full access · 1 user" },
    { label: "Factory Director", value: "Scoped to assigned factories · 26 users" },
    { label: "Merchandising Lead", value: "Buyer + Order visibility · 12 users" },
    { label: "Compliance Officer", value: "Compliance + Security · 6 users" },
  ],
  ai: [
    { label: "Reasoning depth", value: "Deep — surface why, not just what" },
    { label: "Escalate to CEO threshold", value: "Impact > BDT 10 Lakh" },
    { label: "Auto-draft buyer emails", value: "Enabled", type: "toggle" },
    { label: "Language", value: "English · Bangla on request" },
  ],
  notif: [
    { label: "Morning briefing", value: "06:30 BDT via OS + email" },
    { label: "Critical alerts", value: "Instant push + SMS", type: "toggle" },
    { label: "Weekly digest", value: "Sunday 20:00" },
  ],
  int: [
    { label: "Buyer portals", value: "H&M, Zara, Uniqlo, Gap, Levi's, M&S connected" },
    { label: "ERP", value: "Oracle · nightly sync" },
    { label: "Banking", value: "3 primary banks · live balance" },
    { label: "Logistics", value: "Maersk, MSC, HMM · shipment tracking" },
  ],
  sec: [
    { label: "Session length", value: "12 hours · re-auth for sensitive actions" },
    { label: "SSO Provider", value: "Microsoft Entra ID" },
    { label: "Audit trail", value: "Immutable · retained 7 years", type: "toggle" },
  ],
  app: [
    { label: "Theme", value: "Architectural (default)" },
    { label: "Density", value: "Executive · roomy" },
    { label: "Motion", value: "Enabled", type: "toggle" },
  ],
};
