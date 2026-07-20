// Ha-Meem Group — real organizational units for the Enterprise Twin.
// This is additive to hameem-data.ts and used only by the v3 home experience.

export type UnitKind =
  | "textile"
  | "denim"
  | "spinning"
  | "print"
  | "wash"
  | "garment"
  | "sweater"
  | "sample";

export type UnitStatus = "healthy" | "watch" | "critical";

export type EnterpriseUnit = {
  id: string;
  name: string;
  zone: string;
  kind: UnitKind;
  status: UnitStatus;
  efficiency: number; // 0-100
  trend: number; // -3..+3 pts vs 7d avg
  buyers: string[];
  insight: string; // short AI hover copy
  intervention?: string;
  impact?: string;
  confidence?: number; // %
  // Normalized layout (0..1) inside the network canvas — NOT geographic.
  x: number;
  y: number;
};

// Zones drive the elegant column groupings in the network diagram.
export const zones = [
  { id: "park", label: "Ha-Meem Industrial Park · Kaliganj, Gazipur", col: 0 },
  { id: "tongi", label: "Tongi Zone", col: 1 },
  { id: "ashulia", label: "Ashulia Zone", col: 2 },
  { id: "outer", label: "Tangail · Dhaka · Kaliganj", col: 3 },
] as const;

export const units: EnterpriseUnit[] = [
  // Industrial Park — vertical stack (upstream to finishing)
  { id: "HTX", name: "Ha-Meem Textiles", zone: "park", kind: "textile", status: "healthy", efficiency: 94, trend: 1.2, buyers: ["Internal"], insight: "Fabric output steady. Feeding 6 downstream units on plan.", x: 0.08, y: 0.16 },
  { id: "HRS", name: "Rotor Spinning", zone: "park", kind: "spinning", status: "healthy", efficiency: 92, trend: 0.4, buyers: ["Internal"], insight: "Yarn count mix aligned to Ashulia demand for next 9 days.", x: 0.08, y: 0.32 },
  { id: "HDN", name: "Ha-Meem Denim", zone: "park", kind: "denim", status: "watch", efficiency: 86, trend: -1.4, buyers: ["Levi's", "H&M"], insight: "Indigo range 2 running below plan. Predicted 3-day slip on Levi's 501 supply.", intervention: "Shift Range-2 warp beam changeover to night crew.", impact: "Recovers ~5% throughput, protects Levi's Jul-30 window.", confidence: 88, x: 0.08, y: 0.48 },
  { id: "HWS", name: "Washing", zone: "park", kind: "wash", status: "healthy", efficiency: 95, trend: 0.8, buyers: ["Internal"], insight: "ETP within spec. Water reuse at 62%, best-in-class this quarter.", x: 0.08, y: 0.64 },
  { id: "HPP", name: "Packaging & Printing", zone: "park", kind: "print", status: "healthy", efficiency: 97, trend: 0.6, buyers: ["Internal"], insight: "Carton throughput ahead of schedule. Ready to absorb Ashulia surge.", x: 0.08, y: 0.80 },

  // Tongi
  { id: "CCL", name: "Creative Collections", zone: "tongi", kind: "garment", status: "healthy", efficiency: 93, trend: 0.9, buyers: ["Uniqlo", "Gap"], insight: "AIRism programme running to plan. Line 7 exceeding SAM target.", x: 0.36, y: 0.30 },
  { id: "CGL", name: "Casual Garments", zone: "tongi", kind: "garment", status: "critical", efficiency: 74, trend: -2.6, buyers: ["H&M"], insight: "Cutting bottleneck since 04:12. H&M order #48210 at risk.", intervention: "Move 22 operators from Line 3 to cutting for morning shift.", impact: "Recovers ~6 pts efficiency; ships on time.", confidence: 94, x: 0.36, y: 0.54 },

  // Ashulia
  { id: "ADL", name: "Artistic Design", zone: "ashulia", kind: "garment", status: "healthy", efficiency: 92, trend: 0.5, buyers: ["Zara"], insight: "Zara Woven W-201 on schedule. Cutting queue 1.1 days.", x: 0.64, y: 0.12 },
  { id: "AGL", name: "Apparels Gallery", zone: "ashulia", kind: "garment", status: "healthy", efficiency: 95, trend: 1.1, buyers: ["Gap", "M&S"], insight: "Chino Straight closed 6h ahead of plan overnight.", x: 0.64, y: 0.26 },
  { id: "TSW", name: "That's It Sports Wear", zone: "ashulia", kind: "garment", status: "healthy", efficiency: 91, trend: 0.3, buyers: ["Adidas", "Puma"], insight: "Track pant programme stable. Puma sample sign-off due Wed.", x: 0.64, y: 0.40 },
  { id: "RGL", name: "Refat Garments", zone: "ashulia", kind: "garment", status: "watch", efficiency: 84, trend: -1.1, buyers: ["Zara"], insight: "Zara approval pending 38h. Air-freight probability rising.", intervention: "Auto-draft merchandising escalation to Zara.", impact: "Avoids ~BDT 19L in air-freight cost.", confidence: 73, x: 0.64, y: 0.54 },
  { id: "NCL", name: "Next Collections", zone: "ashulia", kind: "garment", status: "healthy", efficiency: 94, trend: 0.7, buyers: ["Next", "C&A"], insight: "Denim-2 buyer inspection scheduled Thu 10:00. Prep 100%.", x: 0.64, y: 0.68 },
  { id: "HSW", name: "Ha-Meem Sweaters", zone: "ashulia", kind: "sweater", status: "healthy", efficiency: 90, trend: 0.4, buyers: ["M&S", "C&A"], insight: "Autumn programme ramping. Yarn buffer at 11 days.", x: 0.64, y: 0.82 },

  // Outer (Tangail, Dhaka, Kaliganj) — right column
  { id: "EGL", name: "Explore Garments", zone: "outer", kind: "garment", status: "healthy", efficiency: 92, trend: 0.6, buyers: ["Primark"], insight: "Fleece hoodie programme steady. Tangail lane clear.", x: 0.92, y: 0.28 },
  { id: "HAL", name: "Ha-Meem Apparels", zone: "outer", kind: "garment", status: "healthy", efficiency: 93, trend: 0.5, buyers: ["Gap"], insight: "Dhaka sample room turned 4 tech-packs overnight.", x: 0.92, y: 0.50 },
  { id: "HDL", name: "Ha-Meem Design", zone: "outer", kind: "sample", status: "healthy", efficiency: 96, trend: 1.0, buyers: ["All"], insight: "Design & sample throughput +12% MoM. Fastest turn in group.", x: 0.92, y: 0.72 },
];

// Directed enterprise flows (from → to) with intent. Rendered as thin copper lines.
export const flows: { from: string; to: string; kind: "fabric" | "trim" | "finish" | "export" }[] = [
  // Textiles feed downstream
  { from: "HTX", to: "HDN", kind: "fabric" },
  { from: "HTX", to: "CCL", kind: "fabric" },
  { from: "HTX", to: "ADL", kind: "fabric" },
  { from: "HTX", to: "AGL", kind: "fabric" },
  { from: "HTX", to: "TSW", kind: "fabric" },
  { from: "HTX", to: "HAL", kind: "fabric" },
  // Spinning to textiles & sweaters
  { from: "HRS", to: "HTX", kind: "fabric" },
  { from: "HRS", to: "HSW", kind: "fabric" },
  // Denim to washing & garment units
  { from: "HDN", to: "HWS", kind: "fabric" },
  { from: "HDN", to: "NCL", kind: "fabric" },
  { from: "HDN", to: "CGL", kind: "fabric" },
  // Washing & packaging finishing hub
  { from: "HWS", to: "HPP", kind: "finish" },
  { from: "CCL", to: "HPP", kind: "finish" },
  { from: "ADL", to: "HPP", kind: "finish" },
  { from: "AGL", to: "HPP", kind: "finish" },
  { from: "RGL", to: "HPP", kind: "finish" },
  { from: "NCL", to: "HPP", kind: "finish" },
  { from: "TSW", to: "HPP", kind: "finish" },
  { from: "CGL", to: "HPP", kind: "finish" },
  { from: "EGL", to: "HPP", kind: "finish" },
  { from: "HAL", to: "HPP", kind: "finish" },
  { from: "HSW", to: "HPP", kind: "finish" },
  // Design feeds all
  { from: "HDL", to: "ADL", kind: "trim" },
  { from: "HDL", to: "CCL", kind: "trim" },
  { from: "HDL", to: "TSW", kind: "trim" },
];

// Snapshot briefing numbers (calm, executive)
export const briefing = {
  eventsOvernight: 214,
  autoResolved: 209,
  requireYou: 5,
  marginExposureBDT: 1.7, // Crore
  recoveryOpportunityBDT: 2.4, // Crore
  briefingMinutes: 5,
};
