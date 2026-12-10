export interface AboutHighlight {
  number: string;
  title: string;
  description: string;
}

export interface ServiceTaggedItem {
  label: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  categoryLabel: string;
  headline: string;
  description: string;
  listTitlePrimary: string;
  industriesOrSolutions: ServiceTaggedItem[];
  listTitleSecondary?: string;
  features?: string[];
  ctaLabel?: string;
  visualType: "laptop" | "smartphones" | "modules";
}

export interface IndustryCard {
  id: string;
  name: string;
  description: string;
  image: string;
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
      { label: "Cafes & Restaurants", image: "/images/cafe.jpg" },
      { label: "Gyms & Fitness Studios", image: "/images/gym.jpg" },
      { label: "Hotels & Resorts", image: "/images/cafe.jpg" },
      { label: "Retail Businesses", image: "/images/store.jpg" },
      { label: "Corporate Companies", image: "/images/business.jpg" },
      { label: "Startups", image: "/images/startup.jpg" },
      { label: "Personal Portfolios", image: "/images/startup.jpg" },
      { label: "E-commerce Businesses", image: "/images/store.jpg" },
      { label: "Real Estate Businesses", image: "/images/business.jpg" },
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
      { label: "Gym Management Applications", image: "/images/gym.jpg" },
      { label: "Medical & Pharmacy Applications", image: "/images/medical.jpg" },
      { label: "Hospital Management Systems", image: "/images/medical.jpg" },
      { label: "School & Education Applications", image: "/images/school.jpg" },
      { label: "Departmental Store Applications", image: "/images/store.jpg" },
      { label: "Inventory Management Apps", image: "/images/store.jpg" },
      { label: "Business Management Applications", image: "/images/business.jpg" },
      { label: "Customer Management Systems", image: "/images/custom.jpg" },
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
      { label: "CRM Software", image: "/images/business.jpg" },
      { label: "ERP Systems", image: "/images/business.jpg" },
      { label: "HRMS Solutions", image: "/images/business.jpg" },
      { label: "Billing Software", image: "/images/store.jpg" },
      { label: "Inventory Management", image: "/images/store.jpg" },
      { label: "School Management Systems", image: "/images/school.jpg" },
      { label: "Business Automation", image: "/images/custom.jpg" },
      { label: "Custom Dashboards", image: "/images/startup.jpg" },
      { label: "SaaS Platforms", image: "/images/startup.jpg" },
      { label: "AI-Powered Applications", image: "/images/custom.jpg" },
      { label: "Custom APIs & Integrations", image: "/images/custom.jpg" },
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
    image: "/images/cafe.jpg",
    iconName: "Utensils",
  },
  {
    id: "fitness-wellness",
    name: "Fitness & Wellness",
    description:
      "High-converting gym websites, member check-in apps, renewal alerts, and workout & nutrition management platforms.",
    image: "/images/gym.jpg",
    iconName: "Dumbbell",
  },
  {
    id: "healthcare-medical",
    name: "Healthcare & Medical",
    description:
      "Hospital OPD queues, doctor scheduling, digital prescriptions, and pharmacy stock & expiry tracking systems.",
    image: "/images/medical.jpg",
    iconName: "Stethoscope",
  },
  {
    id: "education",
    name: "Education",
    description:
      "Connected school and institute apps for attendance, online fee collection, homework, notices, and exam portals.",
    image: "/images/school.jpg",
    iconName: "GraduationCap",
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-commerce",
    description:
      "Departmental store POS & inventory suites, branded e-commerce storefronts, loyalty wallets, and delivery apps.",
    image: "/images/store.jpg",
    iconName: "ShoppingBag",
  },
  {
    id: "finance-business",
    name: "Finance & Business",
    description:
      "Automated GST billing, CRM pipelines, HRMS operations, and executive analytics tailored to your business rules.",
    image: "/images/business.jpg",
    iconName: "Landmark",
  },
  {
    id: "startups-enterprises",
    name: "Startups & Enterprises",
    description:
      "Rapid SaaS MVPs, scalable multi-tenant cloud architectures, and polished product interfaces built to launch fast.",
    image: "/images/startup.jpg",
    iconName: "Rocket",
  },
  {
    id: "custom-business",
    name: "Custom Business Solutions",
    description:
      "Bespoke software, AI-assisted workflows, and custom API integrations engineered around your unique operational blueprint.",
    image: "/images/custom.jpg",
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
