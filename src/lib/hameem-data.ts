export type FactoryStatus = "healthy" | "watch" | "critical";
export type Factory = {
  id: string;
  name: string;
  city: string;
  x: number;
  y: number;
  status: FactoryStatus;
  efficiency: number;
  buyer: string;
  workforce: number;
  lines: number;
  wip: number;
  incidents: number;
};

export const factories: Factory[] = [
  { id: "F01", name: "Ashulia Denim", city: "Ashulia", x: 46, y: 32, status: "healthy", efficiency: 96, buyer: "H&M", workforce: 2140, lines: 22, wip: 48200, incidents: 0 },
  { id: "F02", name: "Ashulia Knit", city: "Ashulia", x: 47, y: 34, status: "healthy", efficiency: 93, buyer: "Uniqlo", workforce: 1980, lines: 20, wip: 39000, incidents: 0 },
  { id: "F03", name: "Savar Woven", city: "Savar", x: 43, y: 36, status: "healthy", efficiency: 91, buyer: "Zara", workforce: 2260, lines: 24, wip: 51200, incidents: 1 },
  { id: "F04", name: "Savar Knit-1", city: "Savar", x: 44, y: 38, status: "healthy", efficiency: 92, buyer: "Zara", workforce: 2010, lines: 22, wip: 42000, incidents: 0 },
  { id: "F05", name: "Savar Denim-2", city: "Savar", x: 45, y: 40, status: "healthy", efficiency: 89, buyer: "Levi's", workforce: 2380, lines: 26, wip: 55600, incidents: 0 },
  { id: "F06", name: "Gazipur Line-1", city: "Gazipur", x: 50, y: 28, status: "healthy", efficiency: 94, buyer: "Gap", workforce: 2500, lines: 26, wip: 60100, incidents: 0 },
  { id: "F07", name: "Gazipur Woven", city: "Gazipur", x: 51, y: 27, status: "watch", efficiency: 84, buyer: "Uniqlo", workforce: 2210, lines: 24, wip: 47800, incidents: 2 },
  { id: "F08", name: "Narayanganj Finishing", city: "Narayanganj", x: 52, y: 44, status: "healthy", efficiency: 98, buyer: "Gap", workforce: 1740, lines: 18, wip: 32100, incidents: 0 },
  { id: "F09", name: "Narayanganj Line-3", city: "Narayanganj", x: 53, y: 46, status: "healthy", efficiency: 90, buyer: "C&A", workforce: 1820, lines: 20, wip: 34800, incidents: 0 },
  { id: "F10", name: "Tongi Assembly", city: "Tongi", x: 48, y: 31, status: "healthy", efficiency: 92, buyer: "M&S", workforce: 2100, lines: 22, wip: 40500, incidents: 0 },
  { id: "F11", name: "Tongi Wash", city: "Tongi", x: 49, y: 29, status: "healthy", efficiency: 88, buyer: "Primark", workforce: 1650, lines: 18, wip: 28600, incidents: 1 },
  { id: "F12", name: "Tongi Cutting", city: "Tongi", x: 49, y: 30, status: "critical", efficiency: 71, buyer: "H&M", workforce: 1980, lines: 20, wip: 36400, incidents: 3 },
  { id: "F13", name: "Chittagong Denim", city: "Chittagong", x: 71, y: 66, status: "healthy", efficiency: 95, buyer: "Levi's", workforce: 2320, lines: 24, wip: 52800, incidents: 0 },
  { id: "F14", name: "Chittagong Export", city: "Chittagong", x: 72, y: 68, status: "healthy", efficiency: 93, buyer: "Levi's", workforce: 2100, lines: 22, wip: 46200, incidents: 0 },
  { id: "F15", name: "Chittagong Sample", city: "Chittagong", x: 73, y: 70, status: "healthy", efficiency: 96, buyer: "M&S", workforce: 640, lines: 8, wip: 8400, incidents: 0 },
  { id: "F16", name: "Mymensingh Woven", city: "Mymensingh", x: 56, y: 20, status: "healthy", efficiency: 90, buyer: "Zara", workforce: 2050, lines: 22, wip: 41200, incidents: 0 },
  { id: "F17", name: "Mymensingh Line", city: "Mymensingh", x: 55, y: 18, status: "watch", efficiency: 82, buyer: "Zara", workforce: 2170, lines: 22, wip: 43800, incidents: 1 },
  { id: "F18", name: "Sylhet Denim", city: "Sylhet", x: 79, y: 24, status: "healthy", efficiency: 91, buyer: "Uniqlo", workforce: 1580, lines: 16, wip: 26300, incidents: 0 },
  { id: "F19", name: "Sylhet Sample", city: "Sylhet", x: 78, y: 22, status: "healthy", efficiency: 90, buyer: "M&S", workforce: 720, lines: 10, wip: 9800, incidents: 0 },
  { id: "F20", name: "Khulna Knit-1", city: "Khulna", x: 27, y: 60, status: "healthy", efficiency: 92, buyer: "Next", workforce: 1900, lines: 20, wip: 33200, incidents: 0 },
  { id: "F21", name: "Khulna Denim-2", city: "Khulna", x: 28, y: 62, status: "healthy", efficiency: 94, buyer: "Next", workforce: 2060, lines: 22, wip: 39800, incidents: 0 },
  { id: "F22", name: "Barisal Woven", city: "Barisal", x: 41, y: 72, status: "healthy", efficiency: 89, buyer: "C&A", workforce: 1720, lines: 18, wip: 27400, incidents: 0 },
  { id: "F23", name: "Barisal Knit", city: "Barisal", x: 40, y: 74, status: "healthy", efficiency: 91, buyer: "C&A", workforce: 1810, lines: 20, wip: 30200, incidents: 0 },
  { id: "F24", name: "Rangpur Line", city: "Rangpur", x: 41, y: 14, status: "healthy", efficiency: 88, buyer: "Puma", workforce: 1660, lines: 18, wip: 26900, incidents: 0 },
  { id: "F25", name: "Rangpur Wash", city: "Rangpur", x: 40, y: 12, status: "watch", efficiency: 86, buyer: "Puma", workforce: 1520, lines: 16, wip: 22600, incidents: 1 },
  { id: "F26", name: "Cumilla Assembly", city: "Cumilla", x: 62, y: 52, status: "healthy", efficiency: 95, buyer: "Adidas", workforce: 2250, lines: 24, wip: 48200, incidents: 0 },
];

export const buyers = [
  { name: "H&M", country: "Sweden", activeOrders: 42, revenue: 88, margin: 14.2, otd: 96, risk: "med" as const, health: 82 },
  { name: "Zara", country: "Spain", activeOrders: 28, revenue: 61, margin: 12.8, otd: 91, risk: "high" as const, health: 71 },
  { name: "Uniqlo", country: "Japan", activeOrders: 34, revenue: 74, margin: 15.4, otd: 98, risk: "low" as const, health: 93 },
  { name: "M&S", country: "United Kingdom", activeOrders: 19, revenue: 42, margin: 13.6, otd: 94, risk: "low" as const, health: 89 },
  { name: "Primark", country: "Ireland", activeOrders: 22, revenue: 38, margin: 10.2, otd: 92, risk: "med" as const, health: 78 },
  { name: "Gap", country: "United States", activeOrders: 18, revenue: 44, margin: 12.1, otd: 95, risk: "low" as const, health: 88 },
  { name: "Levi's", country: "United States", activeOrders: 21, revenue: 52, margin: 16.1, otd: 97, risk: "low" as const, health: 91 },
  { name: "C&A", country: "Germany", activeOrders: 14, revenue: 29, margin: 11.4, otd: 93, risk: "low" as const, health: 84 },
];

export const orders = [
  { id: "48210", buyer: "H&M", factory: "F12", style: "Denim Slim 512", qty: 42000, ship: "Jul 24", status: "at-risk", risk: 78, stage: "Cutting" },
  { id: "48211", buyer: "Zara", factory: "F17", style: "Woven Shirt W-201", qty: 28500, ship: "Jul 25", status: "at-risk", risk: 64, stage: "Sewing" },
  { id: "48198", buyer: "Uniqlo", factory: "F02", style: "AIRism Tee 24", qty: 96000, ship: "Aug 02", status: "on-track", risk: 12, stage: "Sewing" },
  { id: "48187", buyer: "Gap", factory: "F08", style: "Chino Straight", qty: 38000, ship: "Jul 28", status: "on-track", risk: 18, stage: "Finishing" },
  { id: "48175", buyer: "M&S", factory: "F10", style: "Poplin Dress", qty: 22000, ship: "Aug 05", status: "on-track", risk: 22, stage: "Cutting" },
  { id: "48162", buyer: "Primark", factory: "F11", style: "Fleece Hoodie", qty: 60000, ship: "Aug 10", status: "on-track", risk: 15, stage: "Wash" },
  { id: "48155", buyer: "Levi's", factory: "F13", style: "501 Original", qty: 46000, ship: "Jul 30", status: "on-track", risk: 20, stage: "Sewing" },
  { id: "48149", buyer: "H&M", factory: "F01", style: "Skinny Jean 710", qty: 34000, ship: "Aug 08", status: "on-track", risk: 24, stage: "Cutting" },
  { id: "48142", buyer: "Zara", factory: "F04", style: "Basic Tee Pack", qty: 88000, ship: "Aug 12", status: "on-track", risk: 10, stage: "Finishing" },
  { id: "48138", buyer: "C&A", factory: "F22", style: "Polo Cotton", qty: 42000, ship: "Aug 15", status: "on-track", risk: 14, stage: "Sewing" },
  { id: "48130", buyer: "Adidas", factory: "F26", style: "Track Pant Rec", qty: 30000, ship: "Aug 04", status: "delayed", risk: 88, stage: "Finishing" },
  { id: "48125", buyer: "Puma", factory: "F25", style: "Sports Tee", qty: 26000, ship: "Aug 06", status: "on-track", risk: 30, stage: "Wash" },
];
