export const categories = {
  software: "Custom Software Development",
  commerce: "Web & E-Commerce Development",
  crm: "CRM & Enterprise Applications",
  automation: "Business Process Automation",
  integrations: "System Integrations",
  governance: "Data Governance & Compliance",
  support: "Application Maintenance & Support",
  other: "Other Requirements",
} as const;

export type Category = keyof typeof categories;

export function isCategory(value: string | null): value is Category {
  return value !== null && Object.hasOwn(categories, value);
}

const categoryBySlug: Record<string, Category> = {
  "gdpr-data-retention-management": "governance",
  "spiritual-retail-digital-commerce": "commerce",
  "bakery-custom-cake-commerce": "commerce",
  "resort-hospitality-management": "software",
  "b2b-electronic-components-bulk-ordering": "commerce",
  "multi-business-crm": "crm",
  "web-mobile-development": "commerce",
  "cloud-application-modernization": "integrations",
  "gdpr-data-retention": "governance",
  "ai-intelligent-automation": "automation",
  "crm-erp-solutions": "crm",
};

export function enquiryHref(slug: string) {
  return "/?service=" + (categoryBySlug[slug] ?? "software") + "#contact";
}
