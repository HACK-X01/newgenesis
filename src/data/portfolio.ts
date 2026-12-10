export type PortfolioCategory =
  | "All"
  | "Websites"
  | "Mobile Applications"
  | "Business Software"
  | "Custom Solutions";

export interface PortfolioConcept {
  id: string;
  /** Keep isDemoConcept: true for concept showcases; switch to false when replacing with verified live client work. */
  isDemoConcept: boolean;
  category: Exclude<PortfolioCategory, "All">;
  title: string;
  industry: string;
  image: string;
  summary: string;
  deviceType: "desktop" | "mobile" | "suite";
  capabilities: string[];
  mockupHeader: string;
  mockupMetricLabels: [string, string, string];
  mockupRows: [string, string];
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Websites",
  "Mobile Applications",
  "Business Software",
  "Custom Solutions",
];

/**
 * Modular Portfolio Showcase Data
 * Easily replace or append real client deployments here later.
 */
export const PORTFOLIO_ITEMS: PortfolioConcept[] = [
  {
    id: "concept-hospitality-web",
    isDemoConcept: true,
    category: "Websites",
    title: "Artisan Cafe & Fine Dining Experience",
    industry: "Cafes & Restaurants",
    image: "/images/cafe.jpg",
    summary:
      "A conversion-focused hospitality website concept featuring QR table menus, instant reservation booking, and direct WhatsApp & payment-integrated takeaway.",
    deviceType: "desktop",
    capabilities: [
      "Interactive Digital Menu",
      "Table Reservation Engine",
      "WhatsApp & UPI Checkout",
    ],
    mockupHeader: "BISTRO NOIR • RESERVATIONS & QR MENU",
    mockupMetricLabels: ["Visual Menu", "Table Booking", "Direct Orders"],
    mockupRows: [
      "QR Table Ordering Interface — Mobile First",
      "Instant WhatsApp Booking Confirmation Flow",
    ],
  },
  {
    id: "concept-gym-mobile",
    isDemoConcept: true,
    category: "Mobile Applications",
    title: "IronCore Fitness & Member Companion",
    industry: "Gyms & Fitness Studios",
    image: "/images/gym.jpg",
    summary:
      "A dual-interface fitness application concept pairing a member workout & QR check-in app with an owner dashboard for membership renewals and trainer schedules.",
    deviceType: "mobile",
    capabilities: [
      "QR Attendance Check-In",
      "Automated Fee Reminders",
      "Workout & Nutrition Plans",
    ],
    mockupHeader: "FITNESS SUITE • ANDROID & iOS",
    mockupMetricLabels: ["Member Pass", "Trainer Portal", "Renewal Alerts"],
    mockupRows: [
      "QR Door Scan & Batch Check-in Module",
      "Automated Renewal & Diet Plan Sync",
    ],
  },
  {
    id: "concept-healthcare-suite",
    isDemoConcept: true,
    category: "Business Software",
    title: "MedPulse Hospital, Clinic & Pharmacy Hub",
    industry: "Healthcare & Medicals",
    image: "/images/medical.jpg",
    summary:
      "An integrated healthcare software concept streamlining OPD token queues, doctor appointment scheduling, digital prescriptions, and pharmacy expiry alerts.",
    deviceType: "suite",
    capabilities: [
      "OPD Queue & Appointments",
      "Digital Rx & Patient Records",
      "Pharmacy Stock & Expiry Alerts",
    ],
    mockupHeader: "MEDPULSE • CLINIC & PHARMACY OS",
    mockupMetricLabels: ["OPD Queue", "Digital Rx", "Batch & Expiry"],
    mockupRows: [
      "Doctor Schedule & Live Token Display Board",
      "Prescription Upload & Pharmacy Inventory Desk",
    ],
  },
  {
    id: "concept-retail-erp",
    isDemoConcept: true,
    category: "Business Software",
    title: "MartSync Departmental Store & POS System",
    industry: "Departmental Stores & Retail",
    image: "/images/store.jpg",
    summary:
      "A unified retail management concept combining fast barcode billing, supplier ledgers, low-stock alerts, and a customer local-delivery mobile storefront.",
    deviceType: "suite",
    capabilities: [
      "Barcode POS & GST Billing",
      "Real-Time Stock Alerts",
      "Customer Delivery App",
    ],
    mockupHeader: "MARTSYNC • POS & INVENTORY ENGINE",
    mockupMetricLabels: ["Barcode POS", "Live Stock", "Loyalty App"],
    mockupRows: [
      "Multi-Counter Billing & GST Invoice Generator",
      "Low-Stock Threshold & Supplier Reorder Queue",
    ],
  },
  {
    id: "concept-school-campus",
    isDemoConcept: true,
    category: "Mobile Applications",
    title: "EduSphere School & Institute Portal",
    industry: "Schools & Education",
    image: "/images/school.jpg",
    summary:
      "A connected campus concept uniting principals, teachers, parents, and students with instant attendance alerts, online fee receipts, homework, and exam reports.",
    deviceType: "mobile",
    capabilities: [
      "Parent & Student App",
      "Online Fee Gateway",
      "Timetable & Result Cards",
    ],
    mockupHeader: "EDUSPHERE • CAMPUS & PARENT APP",
    mockupMetricLabels: ["Attendance", "Fee Portal", "Exam Results"],
    mockupRows: [
      "One-Tap Class Attendance & Instant Parent Alert",
      "Digital Fee Receipt & Academic Progress View",
    ],
  },
  {
    id: "concept-custom-saas",
    isDemoConcept: true,
    category: "Custom Solutions",
    title: "NexusOps Modular CRM, HRMS & AI Automation",
    industry: "Custom Business Workflows",
    image: "/images/custom.jpg",
    summary:
      "A bespoke enterprise software concept connecting lead pipelines, employee payroll, automated WhatsApp notifications, and role-based executive dashboards.",
    deviceType: "desktop",
    capabilities: [
      "Custom API & Webhooks",
      "Role-Based Access Control",
      "AI Workflow Automation",
    ],
    mockupHeader: "NEXUSOPS • MODULAR ENTERPRISE CORE",
    mockupMetricLabels: ["CRM Pipeline", "HRMS & Payroll", "AI Automation"],
    mockupRows: [
      "Custom Multi-Branch Role & Permission Matrix",
      "Automated Reporting & Webhook Orchestrator",
    ],
  },
];
