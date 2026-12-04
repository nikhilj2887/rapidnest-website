export type StudyIcon =
  | "archive" | "shield" | "database" | "trash" | "check" | "file" | "chart"
  | "basket" | "card" | "package" | "truck" | "cake" | "calendar" | "hotel"
  | "key" | "users" | "receipt" | "search" | "chip" | "building" | "phone" | "mail";

export interface StudyDetail {
  overview: string;
  challenge: string;
  solution: string;
  workflow: readonly (readonly [label: string, icon: StudyIcon])[];
  workflowCaption: string;
  featureIcons: readonly StudyIcon[];
  benefits: readonly (readonly [title: string, description: string])[];
  enquiry: string;
}

export const studyDetails: Readonly<Record<string, StudyDetail | undefined>> = {
  "gdpr-data-retention-management": {
    overview: "This engagement focused on turning data retention requirements into an operational process for a confidential client in Europe. The platform brings policy configuration, validation and deletion together with an audit trail, so retention decisions can be managed and reviewed as part of the same workflow.",
    challenge: "Defining a retention policy is only one part of the work. Teams also need to determine which records are eligible, check the proposed action before deletion and retain evidence of what happened. The challenge was to make those steps repeatable while preserving operational control and giving governance teams a clear view of retention activity.",
    solution: "The platform separates policy configuration from validation and execution. Teams can configure the rules that guide retention, use validation workflows before deletion, and automate the deletion step. Audit trails and compliance reporting make completed activity available for review. This gives operations and governance teams a shared process with distinct points for checking, acting and reviewing.",
    workflow: [["Retention Policy", "shield"], ["Data Validation", "check"], ["Automated Deletion", "trash"], ["Audit", "file"], ["Reporting", "chart"]],
    workflowCaption: "The illustration follows a retention decision from policy configuration through validation, deletion and subsequent review.",
    featureIcons: ["archive", "shield", "trash", "check", "file", "chart"],
    benefits: [
      ["Policy-led retention", "Configurable rules give teams a consistent way to apply retention requirements, while validation keeps checks separate from the action that follows."],
      ["Less routine handling", "Automated deletion reduces the need to repeat manual deletion activities after eligibility has been assessed through the established validation workflow."],
      ["Traceable governance", "Audit trails and compliance reporting provide evidence of retention activity for review and support the organisation's broader compliance processes."],
    ],
    enquiry: "Discuss a data retention platform",
  },
  "spiritual-retail-digital-commerce": {
    overview: "A confidential spiritual retailer in South Africa wanted to make pooja and spiritual products available through an online storefront. The project brought the shopping experience and the work of managing stock, orders and deliveries into a single e-commerce platform.",
    challenge: "The retailer needed to translate a traditional shopping experience into a clear set of online steps. Customers had to be able to find products, collect items in a cart and pay online. The business also needed a way to handle inventory and deliveries as orders came through the new channel, rather than treating the storefront as an isolated catalogue.",
    solution: "The platform connects product browsing, cart and online payment with the retailer's order management process. Inventory management gives the business a place to manage its assortment as orders are placed. Delivery management extends the workflow beyond checkout, giving the retailer a way to coordinate fulfilment for purchases made through the storefront.",
    workflow: [["Catalogue", "file"], ["Cart", "basket"], ["Payment", "card"], ["Order", "package"], ["Delivery", "truck"]],
    workflowCaption: "The illustration follows an online purchase from browsing the catalogue to managing delivery.",
    featureIcons: ["file", "basket", "card", "archive", "package", "truck"],
    benefits: [
      ["Digital access for shoppers", "Customers can browse the spiritual and pooja assortment and complete purchases online, giving the retailer a sales channel beyond its traditional shopping experience."],
      ["A connected retail operation", "Inventory and order management sit alongside the storefront, giving the retailer one place to manage the products it sells and the orders customers place."],
      ["Fulfilment after checkout", "Delivery management carries the online order into fulfilment, so the retailer can coordinate the next steps without relying on the checkout alone."],
    ],
    enquiry: "Discuss a specialist retail storefront",
  },
  "bakery-custom-cake-commerce": {
    overview: "A confidential bakery in Bengaluru needed a digital storefront for premium cakes and pastries that could also handle customised cake orders. The project paired product discovery and online payment with delivery scheduling and order tracking, giving personalised orders a clear route from selection to fulfilment.",
    challenge: "Selling from a catalogue is only part of a bakery order. A customer ordering a customised cake also needs to communicate what makes the order personal and choose a delivery schedule. The bakery needed an online experience that could capture those requirements without losing the ease of browsing and buying standard products.",
    solution: "The storefront makes the catalogue available for online ordering and gives the bakery a way to handle custom cake requests. Online payments support checkout, while delivery scheduling adds a clear step for arranging when an order will be fulfilled. Order tracking supports visibility after the purchase, so the experience extends beyond choosing a product and paying for it.",
    workflow: [["Product Selection", "basket"], ["Customisation", "cake"], ["Payment", "card"], ["Scheduling", "calendar"], ["Delivery", "truck"]],
    workflowCaption: "The illustration follows a customised cake order from product selection and personalisation through scheduling and delivery.",
    featureIcons: ["file", "basket", "cake", "card", "calendar", "package"],
    benefits: [
      ["Personalised orders online", "Custom cake ordering gives customers a way to specify what they want within the storefront, alongside the standard catalogue for cakes and pastries."],
      ["Delivery scheduling as part of the order", "Scheduling connects a purchase with the delivery arrangements the bakery needs for fulfilment, which is especially useful for orders placed for an occasion."],
      ["Visibility after purchase", "Order tracking gives the bakery and its customers a way to follow the order after payment, complementing the browsing and checkout experience."],
    ],
    enquiry: "Discuss a custom ordering storefront",
  },
  "resort-hospitality-management": {
    overview: "A confidential resort in Bengaluru needed one platform for reservations and day-to-day hospitality operations. The engagement brought room availability, bookings, arrival and departure, housekeeping and billing together. The focus was on the handoffs between stages of a stay, rather than treating reservations as the end of the process.",
    challenge: "A room booking affects more than a reservation list. Staff must know whether a room is available, manage guest arrival and departure, coordinate housekeeping and prepare charges for billing. The challenge was to connect these tasks so that teams could work with a shared operational picture as guests moved through their stay.",
    solution: "The platform combines room bookings with availability management and supports check-in and check-out. Housekeeping management brings room preparation into the operational workflow, while billing and invoicing support the financial close of the stay. An operations dashboard gives staff a shared view across these functions, linking reservation activity with work on the property.",
    workflow: [["Availability", "calendar"], ["Booking", "hotel"], ["Check-in", "key"], ["Guest Services", "users"], ["Billing", "receipt"]],
    workflowCaption: "The illustration follows a guest stay through availability, reservation, arrival, services and billing.",
    featureIcons: ["hotel", "calendar", "key", "check", "receipt", "chart"],
    benefits: [
      ["Clearer reservation handling", "Availability and bookings sit in the same platform, giving staff a consistent way to review room availability when managing a reservation."],
      ["Better coordination around room readiness", "Check-in, check-out and housekeeping workflows help teams coordinate guest movements with the work of preparing rooms for use."],
      ["A shared view of resort operations", "The dashboard supports operational visibility across the stay, while billing and invoicing give staff a way to complete the financial handoff."],
    ],
    enquiry: "Discuss a resort operations platform",
  },
  "b2b-electronic-components-bulk-ordering": {
    overview: "PEC Components needed a digital commerce channel for specialised electronic components in India. The engagement focused on how industrial buyers discover products, communicate bulk requirements and request quotations, giving the business a way to support procurement journeys through its online catalogue.",
    challenge: "A buyer sourcing electronic components first needs to narrow a specialised catalogue and identify a product that fits the requirement. The next step may be a bulk order or a quotation enquiry rather than a standard retail checkout. The challenge was to make that path clear without separating product discovery from the procurement request.",
    solution: "The platform combines a product catalogue with search and filters to support component discovery. Buyers can use bulk ordering or submit a request for quotation, depending on their procurement needs. Customer accounts support an account-based buying experience. Together, these capabilities give PEC Components a digital channel suited to industrial customers and their ordering requirements.",
    workflow: [["Product Search", "search"], ["Selection", "chip"], ["Bulk Requirement", "package"], ["RFQ", "file"]],
    workflowCaption: "The illustration shows a quotation journey from product search and selection to a bulk requirement and request for quotation.",
    featureIcons: ["chip", "package", "file", "search", "users"],
    benefits: [
      ["More focused component discovery", "Search and filters help buyers narrow the catalogue before choosing a component, making discovery easier when a purchasing requirement is specific."],
      ["An enquiry route for industrial buying", "Requests for quotation give buyers a way to take a product enquiry forward when they need a quote before placing an order."],
      ["Support for bulk procurement", "Bulk ordering and customer accounts provide a digital path for business buyers, giving PEC Components a platform that can support industrial purchasing needs."],
    ],
    enquiry: "Discuss a B2B procurement platform",
  },
  "multi-business-crm": {
    overview: "This Australian engagement is under development for a confidential operator of five service businesses. The confirmed scope covers a custom CRM designed to connect customer management with job scheduling, field operations and financial workflows. The capabilities described here are planned as part of the engagement.",
    challenge: "The operator needs to coordinate enquiries, customer relationships, schedules and communications across five businesses. A lead can move into a customer relationship and then into a scheduled job that involves a field executive. The challenge is to support those handoffs while giving each business a way to manage its work within a shared operating environment.",
    solution: "The planned CRM brings lead and contact management together with multi-business management and job scheduling. A field executive application is part of the confirmed scope. The plan also includes Xero integration for financial workflows and SMS and email campaigns for customer communications. These capabilities are intended to support related work across the businesses as development progresses.",
    workflow: [["Lead", "file"], ["Customer", "users"], ["Job Scheduling", "calendar"], ["Field Execution", "phone"], ["Finance", "receipt"]],
    workflowCaption: "The illustration shows a planned path from capturing a lead through customer management, field work and finance.",
    featureIcons: ["users", "building", "calendar", "phone", "receipt", "mail"],
    benefits: [
      ["Simpler administration across businesses", "Shared lead and contact management is intended to help teams organise customer information while keeping work associated with the relevant business."],
      ["Clearer visibility into jobs", "The planned scheduler and field executive application are designed to connect office scheduling with field execution and make the handoff easier to follow."],
      ["A foundation for connected workflows", "The proposed Xero integration and campaign tools are intended to bring finance and customer communications into the broader operating workflow."],
    ],
    enquiry: "Discuss a CRM for multi-business operations",
  },
};
