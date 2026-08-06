export type ShipStatus = "on-water" | "at-port" | "customs" | "trucking" | "delayed" | "delivered";
export type ShipMode = "Sea" | "Air" | "Rail";

export type Shipment = {
  id: string;
  buyer: string;
  unit: string;
  style: string;
  qty: number;
  cartons: number;
  mode: ShipMode;
  status: ShipStatus;
  origin: string;
  destination: string;
  vessel: string;
  etd: string;
  eta: string;
  progress: number;
  valueUsd: number;
  incoterm: "FOB" | "CIF" | "DDP";
  risk: number;
  note: string;
};

export const shipments: Shipment[] = [
  { id: "CTG-4820", buyer: "Levi's", unit: "Ha-Meem Denim", style: "501 Original", qty: 62000, cartons: 1240, mode: "Sea", status: "on-water", origin: "Chittagong", destination: "Rotterdam", vessel: "MV Maersk Kalmar", etd: "Aug 02", eta: "Sep 04", progress: 34, valueUsd: 812000, incoterm: "FOB", risk: 12, note: "Cleared customs 04:58. Transit on plan." },
  { id: "CTG-4821", buyer: "H&M", unit: "Casual Garments Ltd.", style: "Chino Straight", qty: 38000, cartons: 760, mode: "Sea", status: "at-port", origin: "Chittagong", destination: "Hamburg", vessel: "MV Ever Lyric", etd: "Aug 07", eta: "Sep 09", progress: 8, valueUsd: 494000, incoterm: "FOB", risk: 41, note: "Port congestion — 2 day berthing queue at CTG." },
  { id: "AIR-2291", buyer: "Zara", unit: "Next Collections Ltd.", style: "Woven Shirt W-201", qty: 9400, cartons: 188, mode: "Air", status: "customs", origin: "Dhaka (DAC)", destination: "Zaragoza", vessel: "EK-585 / Emirates SkyCargo", etd: "Aug 06", eta: "Aug 08", progress: 62, valueUsd: 268000, incoterm: "DDP", risk: 68, note: "Airfreight triggered by 38h buyer approval delay. BDT 19L extra cost." },
  { id: "CTG-4816", buyer: "Uniqlo", unit: "Artistic Design Ltd.", style: "AIRism Tee 24", qty: 96000, cartons: 1920, mode: "Sea", status: "on-water", origin: "Chittagong", destination: "Yokohama", vessel: "MV ONE Harbour", etd: "Jul 28", eta: "Aug 21", progress: 58, valueUsd: 720000, incoterm: "CIF", risk: 9, note: "Ahead of schedule by 1 day." },
  { id: "MGL-1140", buyer: "M&S", unit: "Apparels Gallery Ltd.", style: "Formal Trouser F-88", qty: 24000, cartons: 480, mode: "Sea", status: "trucking", origin: "Kaliganj", destination: "Mongla Port", vessel: "Feeder: MV Bay Star", etd: "Aug 06", eta: "Sep 12", progress: 4, valueUsd: 336000, incoterm: "FOB", risk: 22, note: "Inland haulage moving — 14 trucks dispatched 03:40." },
  { id: "CTG-4805", buyer: "Gap", unit: "That's It Sports Wear Ltd.", style: "Fleece Hoodie 30", qty: 44000, cartons: 880, mode: "Sea", status: "delayed", origin: "Chittagong", destination: "Los Angeles", vessel: "MV CMA Bengal", etd: "Jul 21", eta: "Sep 02", progress: 71, valueUsd: 638000, incoterm: "FOB", risk: 74, note: "Vessel rerouted via Singapore — 4 day slip. Buyer notified." },
  { id: "AIR-2288", buyer: "Primark", unit: "Creative Collections Ltd.", style: "Basic Tee Pack", qty: 6200, cartons: 124, mode: "Air", status: "delivered", origin: "Dhaka (DAC)", destination: "Dublin", vessel: "QR-641 / Qatar Cargo", etd: "Aug 01", eta: "Aug 03", progress: 100, valueUsd: 96000, incoterm: "DDP", risk: 0, note: "Delivered & POD received 02:12." },
  { id: "CTG-4823", buyer: "C&A", unit: "Refat Garments Ltd.", style: "Denim Jacket DJ-7", qty: 18500, cartons: 370, mode: "Sea", status: "at-port", origin: "Chittagong", destination: "Antwerp", vessel: "MV Hapag Dhaka", etd: "Aug 09", eta: "Sep 14", progress: 5, valueUsd: 407000, incoterm: "CIF", risk: 18, note: "Stuffing complete, awaiting VGM submission." },
];

export const shippingKpis = [
  { label: "Shipments in transit", value: 34, suffix: "", tone: "neutral" as const, sub: "18 sea · 4 air · 12 inland" },
  { label: "On-time shipment rate", value: 94.2, suffix: "%", decimals: 1, tone: "good" as const, sub: "+1.8 pts vs last month" },
  { label: "Cartons shipped (MTD)", value: 128400, suffix: "", tone: "neutral" as const, sub: "Target 142,000" },
  { label: "Airfreight cost (MTD)", value: 41, suffix: " Lakh", tone: "warn" as const, sub: "BDT · 3 conversions" },
];

export const portStatus = [
  { name: "Chittagong Port", congestion: 72, dwell: "4.2 days", note: "Berthing queue 9 vessels", tone: "warn" as const },
  { name: "Mongla Port", congestion: 34, dwell: "1.8 days", note: "Clear — feeder space available", tone: "good" as const },
  { name: "Dhaka Air Cargo (DAC)", congestion: 58, dwell: "22 hrs", note: "Scanner 2 offline until 14:00", tone: "warn" as const },
  { name: "Benapole Land Port", congestion: 21, dwell: "9 hrs", note: "Normal flow", tone: "good" as const },
];

export const shippingAlerts = [
  { title: "Order #48210 will miss H&M vessel cut-off", detail: "Cutting bottleneck at Casual Garments pushes stuffing past Aug 07 18:00. Sea booking will roll one week.", action: "Approve overtime or book partial airfreight", confidence: 88, impact: "BDT 22 Lakh exposure" },
  { title: "CTG-4805 rerouted — 4 day slip to Los Angeles", detail: "Carrier rerouted via Singapore. Gap contract allows 3 day grace; day 4 triggers 2% discount clause.", action: "Draft buyer notification & request grace extension", confidence: 91, impact: "USD 12.7K discount risk" },
  { title: "Airfreight spend trending 34% above plan", detail: "Three conversions this month driven by buyer approval delays, not production. Root cause is merchandising cycle time.", action: "Escalate approval SLA to buyer merchandising leads", confidence: 79, impact: "BDT 19 Lakh recoverable" },
];

export const statusMeta = {
  "on-water": { label: "On Water", tone: "text-primary bg-primary/10" },
  "at-port": { label: "At Port", tone: "text-copper bg-copper/10" },
  customs: { label: "Customs", tone: "text-warning bg-warning/10" },
  trucking: { label: "Inland", tone: "text-ink bg-surface-2" },
  delayed: { label: "Delayed", tone: "text-critical bg-critical/10" },
  delivered: { label: "Delivered", tone: "text-success bg-success/10" },
} as const;
