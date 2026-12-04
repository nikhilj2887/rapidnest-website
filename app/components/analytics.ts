import { type Category } from "../data/enquiry";

export const analyticsKey = "rapidnest-analytics";
export const measurementId = "G-HX5DG2E97J";
type Conversion = "page_view" | "cta_click" | "service_enquiry_click" | "case_study_enquiry_click" | "whatsapp_click" | "form_start" | "form_submission_success" | "form_submission_failure";

export function analyticsAllowed() {
  try {
    return localStorage.getItem(analyticsKey) === "allowed";
  } catch {
    return false;
  }
}

export function trackConversion(event: Conversion, category?: Category, placement?: "navigation" | "footer" | "contact" | "floating" | "content") {
  if (!analyticsAllowed()) return;
  try {
    const page = location.pathname;
    const pageKind = page.startsWith("/services/") ? "service" : page.startsWith("/work/") ? "case_study" : page === "/" ? "home" : "other";
    window.gtag?.("event", event, {
      page_location: location.origin + "/",
      page_referrer: "",
      page_title: "RapidNest Software Solutions",
      page_kind: pageKind,
      ...(placement && { cta_location: placement }),
      ...(category && { service_category: category }),
    });
  } catch {
    // Analytics must never affect navigation or delivery.
  }
}
