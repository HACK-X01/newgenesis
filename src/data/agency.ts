export interface AboutHighlight {
  number: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  categoryLabel: string;
  headline: string;
  description: string;
  listTitlePrimary: string;
  industriesOrSolutions: string[];
  listTitleSecondary?: string;
  features?: string[];
  ctaLabel?: string;
  visualType: "laptop" | "smartphones" | "modules";
}

export interface IndustryCard {
  id: string;
  name: string;
  description: string;
  iconName:
    | "Utensils"
    | "Dumbbell"
    | "Stethoscope"
    | "GraduationCap"
    | "ShoppingBag"
    | "Landmark"
    | "Rocket"
    | "Cpu";
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Sliders"
    | "Cpu"
    | "Sparkles"
    | "Layers"
    | "ShieldCheck"
    | "Workflow";
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    number: "01",
    title: "Innovation First",
    description: "We turn creative ideas into meaningful digital experiences.",
  },
  {
    number: "02",
    title: "Built Around You",
    description: "Every solution is designed around your business requirements.",
  },
  {
    number: "03",
    title: "Future Ready",
    description: "Scalable, secure, and modern technology for long-term growth.",
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "website-development",
    code: "SERVICE 01",
    categoryLabel: "WEBSITE DEVELOPMENT",
    headline: "Websites That Make Businesses Stand Out.",
    description:
      "We design and develop modern, responsive, fast-loading websites that help businesses build their online presence and attract customers.",
    listTitlePrimary: "Industries We Build Websites For",
    industriesOrSolutions: [
      "Cafes & Restaurants",
      "Gyms & Fitness Studios",
      "Hotels & Resorts",
      "Retail Businesses",
      "Corporate Companies",
      "Startups",
      "Personal Portfolios",
      "E-commerce Businesses",
      "Real Estate Businesses",
    ],
    listTitleSecondary: "Core Capabilities",
    features: [
      "Modern UI/UX",
      "Mobile Responsive Design",
      "SEO-Friendly Structure",
      "Contact Forms",
      "WhatsApp Integration",
      "Admin Dashboard",
      "Online Booking Systems",
      "Payment Gateway Integration",
    ],
    visualType: "laptop",
  },
  {
    id: "mobile-web-apps",
    code: "SERVICE 02",
    categoryLabel: "MOBILE & WEB APPLICATION DEVELOPMENT",
    headline: "Powerful Apps. Smarter Businesses.",
    description:
      "We develop customized applications that simplify business operations, improve customer experience, and automate everyday tasks.",
    listTitlePrimary: "Specialized Industry Apps",
    industriesOrSolutions: [
      "Gym Management Applications",
      "Medical & Pharmacy Applications",
      "Hospital Management Systems",
      "School & Education Applications",
      "Departmental Store Applications",
      "Inventory Management Apps",
      "Business Management Applications",
      "Customer Management Systems",
    ],
    listTitleSecondary: "Engineering & Platforms",
    features: [
      "Android Applications",
      "iOS Applications",
      "Web Applications",
      "Admin Panels",
      "Customer Dashboards",
      "Employee & Staff Panels",
      "Database Management",
      "API Integrations",
      "Real-Time Notifications",
      "Payment Integrations",
    ],
    visualType: "smartphones",
  },
  {
    id: "custom-software",
    code: "SERVICE 03",
    categoryLabel: "CUSTOM SOFTWARE & DIGITAL SOLUTIONS",
    headline: "Have an Idea? Let's Build It.",
    description:
      "Have a unique business requirement or an innovative idea? We build customized digital solutions based on your exact requirements.",
    listTitlePrimary: "Possible Custom Solutions",
    industriesOrSolutions: [
      "CRM Software",
      "ERP Systems",
      "HRMS Solutions",
      "Billing Software",
      "Inventory Management",
      "School Management Systems",
      "Business Automation",
      "Custom Dashboards",
      "SaaS Platforms",
      "AI-Powered Applications",
      "Custom APIs & Integrations",
    ],
    ctaLabel: "Discuss Your Idea",
    visualType: "modules",
  },
];

export const INDUSTRIES_WE_SERVE: IndustryCard[] = [
  {
    id: "food-hospitality",
    name: "Food & Hospitality",
    description:
      "Interactive digital menus, table reservations, QR ordering, and hospitality booking portals for cafes, restaurants, and hotels.",
    iconName: "Utensils",
  },
  {
    id: "fitness-wellness",
    name: "Fitness & Wellness",
    description:
      "High-converting gym websites, member check-in apps, renewal alerts, and workout & nutrition management platforms.",
    iconName: "Dumbbell",
  },
  {
    id: "healthcare-medical",
    name: "Healthcare & Medical",
    description:
      "Hospital OPD queues, doctor scheduling, digital prescriptions, and pharmacy stock & expiry tracking systems.",
    iconName: "Stethoscope",
  },
  {
    id: "education",
    name: "Education",
    description:
      "Connected school and institute apps for attendance, online fee collection, homework, notices, and exam portals.",
    iconName: "GraduationCap",
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-commerce",
    description:
      "Departmental store POS & inventory suites, branded e-commerce storefronts, loyalty wallets, and delivery apps.",
    iconName: "ShoppingBag",
  },
  {
    id: "finance-business",
    name: "Finance & Business",
    description:
      "Automated GST billing, CRM pipelines, HRMS operations, and executive analytics tailored to your business rules.",
    iconName: "Landmark",
  },
  {
    id: "startups-enterprises",
    name: "Startups & Enterprises",
    description:
      "Rapid SaaS MVPs, scalable multi-tenant cloud architectures, and polished product interfaces built to launch fast.",
    iconName: "Rocket",
  },
  {
    id: "custom-business",
    name: "Custom Business Solutions",
    description:
      "Bespoke software, AI-assisted workflows, and custom API integrations engineered around your unique operational blueprint.",
    iconName: "Cpu",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "tailored-solutions",
    title: "Tailored Solutions",
    description:
      "Every website, mobile app, and software architecture is crafted specifically around your business model and daily operations.",
    iconName: "Sliders",
  },
  {
    id: "modern-technology",
    title: "Modern Technology",
    description:
      "Built on battle-tested, high-speed frameworks including Next.js, React, TypeScript, cloud databases, and native mobile stacks.",
    iconName: "Cpu",
  },
  {
    id: "user-centric-design",
    title: "User-Centric Design",
    description:
      "Refined interfaces designed for effortless clarity so both your customers and internal staff can adopt them immediately.",
    iconName: "Sparkles",
  },
  {
    id: "scalable-architecture",
    title: "Scalable Architecture",
    description:
      "Modular codebases and clean database schemas engineered to support new branches, higher traffic, and future features.",
    iconName: "Layers",
  },
  {
    id: "reliable-support",
    title: "Reliable Support",
    description:
      "Dedicated maintenance, security updates, performance monitoring, and direct communication long after launch day.",
    iconName: "ShieldCheck",
  },
  {
    id: "end-to-end-development",
    title: "End-to-End Development",
    description:
      "From discovery and UI/UX prototyping to backend engineering, app store deployment, and cloud hosting under one roof.",
    iconName: "Workflow",
  },
];

export const DEVELOPMENT_PROCESS: ProcessStage[] = [
  {
    step: "01",
    title: "DISCOVER",
    description: "Understanding your idea, business, and requirements.",
  },
  {
    step: "02",
    title: "STRATEGIZE",
    description: "Planning the right technology and development approach.",
  },
  {
    step: "03",
    title: "DESIGN",
    description: "Creating modern UI/UX and interactive prototypes.",
  },
  {
    step: "04",
    title: "DEVELOP",
    description: "Building your website, app, or software.",
  },
  {
    step: "05",
    title: "LAUNCH",
    description: "Testing, deployment, and final delivery.",
  },
  {
    step: "06",
    title: "SUPPORT",
    description: "Maintenance, improvements, and ongoing assistance.",
  },
];

export const SERVICE_DROPDOWN_OPTIONS = [
  "Website Development",
  "Mobile Application",
  "Custom Software",
  "CRM / ERP / HRMS",
  "E-commerce",
  "Other",
] as const;
