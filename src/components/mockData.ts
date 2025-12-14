import { AlertType } from "./types";

export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  channel: "Mercado Libre" | "Shopify" | "Amazon";
  price: number;
  cost: number;
  stock: number;
  sales30d: number;
  margin: number;
  quality: number;
  tags: string[];
}

export interface CompetitorListing {
  id: number;
  product: string;
  productId: number;
  seller: string;
  title: string;
  price: number;
  myPrice: number;
  reputation: number;
  sales: number;
  stock: "Alto" | "Medio" | "Bajo";
  shipping: "Gratis" | string;
  url: string;
  change24h: number;
  active: boolean;
}

export interface PricingRule {
  id: number;
  name: string;
  condition: string;
  action: string;
  products: number;
  active: boolean;
  priority: number;
}

export interface Publication {
  id: number;
  name: string;
  qualityScore: number;
  title: string;
  issues: Array<{
    type: AlertType;
    message: string;
  }>;
  images: number;
  description: string;
  keywords: "Excelente" | "Bueno" | "Regular";
  conversion: number;
}

export interface PricingStrategy {
  strategy: string;
  margin: number;
  reasoning: string[];
  rules: Array<{ name: string; description: string; impact: string; riskLevel: "Bajo" | "Medio" | "Alto" }>;
}

export interface SavedScenario {
  id: number;
  name: string;
  description: string;
  date: string;
  priceChange: number;
  salesChange: number;
  marginChange: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Mouse Inalámbrico Pro",
    sku: "MOUSE-001",
    category: "Periféricos",
    channel: "Mercado Libre",
    price: 1299,
    cost: 650,
    stock: 240,
    sales30d: 620,
    margin: 38,
    quality: 86,
    tags: ["destacado"],
  },
  {
    id: 2,
    name: "Teclado Mecánico RGB",
    sku: "KEY-RGB-002",
    category: "Periféricos",
    channel: "Amazon",
    price: 1999,
    cost: 1100,
    stock: 95,
    sales30d: 320,
    margin: 32,
    quality: 91,
    tags: ["destacado", "bajo margen"],
  },
  {
    id: 3,
    name: "Monitor 27'' QHD",
    sku: "MON-QHD-003",
    category: "Monitores",
    channel: "Shopify",
    price: 5799,
    cost: 3400,
    stock: 35,
    sales30d: 140,
    margin: 28,
    quality: 74,
    tags: ["en riesgo", "stock crítico"],
  },
  {
    id: 4,
    name: "Silla Gamer Ergo",
    sku: "CHAIR-004",
    category: "Muebles",
    channel: "Mercado Libre",
    price: 3499,
    cost: 2100,
    stock: 120,
    sales30d: 210,
    margin: 30,
    quality: 80,
    tags: ["destacado"],
  },
  {
    id: 5,
    name: "Auriculares ANC Pro",
    sku: "ANC-005",
    category: "Audio",
    channel: "Amazon",
    price: 2599,
    cost: 1400,
    stock: 60,
    sales30d: 180,
    margin: 35,
    quality: 88,
    tags: ["destacado"],
  },
];

export const competitorListings: CompetitorListing[] = [
  {
    id: 1,
    product: "Mouse Inalámbrico Pro",
    productId: 1,
    seller: "TechHouse",
    title: "Mouse Pro 2.4G con RGB",
    price: 1240,
    myPrice: 1299,
    reputation: 94,
    sales: 420,
    stock: "Alto",
    shipping: "Gratis",
    url: "https://example.com/1",
    change24h: -3.2,
    active: true,
  },
  {
    id: 2,
    product: "Monitor 27'' QHD",
    productId: 3,
    seller: "MegaStore",
    title: "Monitor Gaming 27 165hz",
    price: 5890,
    myPrice: 5799,
    reputation: 88,
    sales: 85,
    stock: "Medio",
    shipping: "$250",
    url: "https://example.com/2",
    change24h: 1.5,
    active: true,
  },
  {
    id: 3,
    product: "Teclado Mecánico RGB",
    productId: 2,
    seller: "KeyPro",
    title: "Teclado RGB Switch Brown",
    price: 2150,
    myPrice: 1999,
    reputation: 92,
    sales: 210,
    stock: "Alto",
    shipping: "Gratis",
    url: "https://example.com/3",
    change24h: 0,
    active: true,
  },
];

export const pricingRules: PricingRule[] = [
  {
    id: 1,
    name: "Proteger margen mínimo",
    condition: "Margen < 18%",
    action: "No bajar precio",
    products: 82,
    active: true,
    priority: 1,
  },
  {
    id: 2,
    name: "Igualar a top competidor",
    condition: "Competidor -3% a -8%",
    action: "Igualar precio - $20",
    products: 45,
    active: true,
    priority: 2,
  },
  {
    id: 3,
    name: "Premium en best sellers",
    condition: "Ventas 30d > 300",
    action: "+5% sobre promedio",
    products: 25,
    active: true,
    priority: 3,
  },
];

export const publications: Publication[] = [
  {
    id: 1,
    name: "Mouse Inalámbrico Pro",
    qualityScore: 86,
    title: "Mouse inalámbrico profesional con RGB y batería extendida",
    issues: [
      { type: "warning", message: "Faltan keywords de gaming" },
      { type: "success", message: "Título optimizado" },
    ],
    images: 6,
    description: "Conexión 2.4G, 16000 DPI, 80h de batería",
    keywords: "Bueno",
    conversion: 4.6,
  },
  {
    id: 2,
    name: "Teclado Mecánico RGB",
    qualityScore: 92,
    title: "Teclado mecánico RGB switches brown español",
    issues: [
      { type: "success", message: "Keywords completas" },
    ],
    images: 8,
    description: "Switches brown, iluminación per-key, software incluido",
    keywords: "Excelente",
    conversion: 5.2,
  },
];

export const alerts = [
  { id: 1, type: "warning" as AlertType, time: "Hace 2h", message: "Competidor bajó precio 5% en Mouse Pro" },
  { id: 2, type: "danger" as AlertType, time: "Hace 3h", message: "Stock crítico en Monitor QHD" },
  { id: 3, type: "success" as AlertType, time: "Ayer", message: "Calidad de publicaciones mejoró 4 puntos" },
  { id: 4, type: "info" as AlertType, time: "Ayer", message: "Nueva alerta de oportunidad de keywords" },
];

export const savedScenarios: SavedScenario[] = [
  {
    id: 1,
    name: "Q3 Back to School",
    description: "Ajuste leve para capturar demanda estudiantil",
    date: "2024-06-21",
    priceChange: -5,
    salesChange: 11,
    marginChange: -1.2,
  },
  {
    id: 2,
    name: "Cyber Monday",
    description: "Descuentos agresivos en best sellers",
    date: "2024-11-12",
    priceChange: -12,
    salesChange: 22,
    marginChange: -3,
  },
];
