export const categories = ["Compliance", "E-Commerce", "Operations", "Enterprise CRM"] as const;
export type Category = typeof categories[number];
type Market = "India" | "Europe" | "South Africa" | "Australia";

export interface CaseStudy {
  slug: string;
  projectTitle: string;
  category: Category;
  industry: string;
  country: Market;
  location: string;
  clientDisplayName: string;
  clientWebsite?: string;
  challenge: string;
  solution: string;
  features: string[];
  businessValue: string;
  relatedServices: string[];
  deliveryStatus: "maintenance" | "completed" | "in-progress";
  publicationApproval: "pending" | "approved" | "declined";
}

export const deliveryLabels = {
  maintenance: "Delivered — Ongoing Maintenance",
  completed: "Delivered",
  "in-progress": "Under Development",
} satisfies Record<CaseStudy["deliveryStatus"], string>;

const approved = { clientDisplayName: "Confidential", publicationApproval: "approved" } as const;

export const caseStudies: CaseStudy[] = [
  {
    ...approved,
    slug: "gdpr-data-retention-management",
    projectTitle: "GDPR & Data Retention Management",
    category: "Compliance",
    industry: "Regulatory Compliance",
    country: "Europe",
    location: "Europe",
    deliveryStatus: "maintenance",
    challenge: "Managing complex data retention requirements while maintaining operational control, traceability and compliance visibility.",
    solution: "A custom data governance platform supporting European data protection requirements.",
    features: ["Data retention management", "Retention policy configuration", "Automated deletion", "Validation workflows", "Audit trails", "Compliance reporting"],
    businessValue: "Supports regulatory compliance, reduces manual data management activities and strengthens governance through traceable retention and deletion processes.",
    relatedServices: ["gdpr-data-retention", "custom-software-development"],
  },
  {
    ...approved,
    slug: "spiritual-retail-digital-commerce",
    projectTitle: "Digital Commerce for Spiritual Retail",
    category: "E-Commerce",
    industry: "Retail & E-Commerce",
    country: "South Africa",
    location: "South Africa",
    deliveryStatus: "completed",
    challenge: "Transforming traditional spiritual retail into an accessible digital shopping experience.",
    solution: "An end-to-end e-commerce platform for spiritual and pooja products.",
    features: ["Product catalogue", "Shopping cart", "Online payments", "Inventory management", "Order management", "Delivery management"],
    businessValue: "Enables online shopping, centralised retail operations and expanded digital market reach.",
    relatedServices: ["web-mobile-development", "custom-software-development"],
  },
  {
    ...approved,
    slug: "bakery-custom-cake-commerce",
    projectTitle: "Premium Bakery & Custom Cake Commerce",
    category: "E-Commerce",
    industry: "Food & Beverages",
    country: "India",
    location: "Bengaluru, India",
    deliveryStatus: "maintenance",
    challenge: "Creating a premium digital storefront while managing personalised cake orders and delivery schedules.",
    solution: "A customer-centric commerce platform for premium cakes, pastries and customised orders.",
    features: ["Product catalogue", "Online ordering", "Custom cake orders", "Online payments", "Delivery scheduling", "Order tracking"],
    businessValue: "Simplifies personalised ordering, enhances customer experience and supports efficient order fulfilment.",
    relatedServices: ["web-mobile-development", "custom-software-development"],
  },
  {
    ...approved,
    slug: "resort-hospitality-management",
    projectTitle: "End-to-End Resort & Hospitality Management",
    category: "Operations",
    industry: "Hospitality",
    country: "India",
    location: "Bengaluru, India",
    deliveryStatus: "maintenance",
    challenge: "Managing reservations, room availability, guest services, housekeeping and billing through unified workflows.",
    solution: "A comprehensive resort booking and operations management platform.",
    features: ["Room bookings", "Availability management", "Check-in and check-out", "Housekeeping management", "Billing and invoicing", "Operations dashboard"],
    businessValue: "Provides unified operational visibility, simplified reservations and coordinated hospitality operations.",
    relatedServices: ["custom-software-development", "crm-erp-solutions"],
  },
  {
    ...approved,
    slug: "b2b-electronic-components-bulk-ordering",
    projectTitle: "B2B Electronic Components & Bulk Ordering",
    category: "E-Commerce",
    industry: "Electronics Manufacturing",
    country: "India",
    location: "India",
    clientDisplayName: "PEC Components",
    clientWebsite: "https://peccomponents.com/",
    deliveryStatus: "completed",
    challenge: "Simplifying specialised electronic component discovery, quotation requests and bulk procurement.",
    solution: "A B2B digital commerce platform for electronic components.",
    features: ["Product catalogue", "Bulk ordering", "Request for quotation", "Product search and filters", "Customer accounts"],
    businessValue: "Streamlines B2B product discovery and procurement enquiries while providing a scalable digital channel for industrial customers.",
    relatedServices: ["web-mobile-development", "crm-erp-solutions"],
  },
  {
    ...approved,
    slug: "multi-business-crm",
    projectTitle: "Custom CRM for Multi-Business Operations",
    category: "Enterprise CRM",
    industry: "Enterprise Business Operations",
    country: "Australia",
    location: "Australia",
    deliveryStatus: "in-progress",
    challenge: "Coordinating customer relationships, field teams, scheduling and communications across five service businesses.",
    solution: "A custom CRM ecosystem designed to support integrated customer management, field operations and financial workflows.",
    features: ["Lead and contact management", "Multi-business management", "Job scheduling", "Field executive application", "Xero integration", "SMS and email campaigns"],
    businessValue: "Designed to simplify administration, improve operational visibility and establish a scalable digital foundation for five businesses.",
    relatedServices: ["crm-erp-solutions", "custom-software-development"],
  },
];

export function getApprovedCaseStudies(studies: readonly CaseStudy[] = caseStudies) {
  return studies.filter(study => study.publicationApproval === "approved");
}

export function getPortfolioStats(studies: readonly CaseStudy[]) {
  const markets = Array.from(new Set(studies.map(study => study.country)));
  return {
    markets,
    figures: [
      [studies.length, "Business Use Cases"],
      [markets.length, "Geographic Markets"],
      [studies.filter(study => study.deliveryStatus !== "in-progress").length, "Solutions Delivered"],
      [studies.filter(study => study.deliveryStatus === "maintenance").length, "Ongoing Maintenance Engagements"],
    ] as const,
  };
}
