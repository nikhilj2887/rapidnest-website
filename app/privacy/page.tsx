import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy | RapidNest Software Solutions",
  description: "How RapidNest uses project enquiry details and optional website analytics.",
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", url: "/privacy", title: "Privacy | RapidNest Software Solutions", description: "How RapidNest uses project enquiry details and optional website analytics.", images: ["/Rapidnest.png"] },
};

export default function Privacy() {
  return <article className="section"><div className="container narrow">
    <h1>Privacy</h1>
    <h2>Project enquiries</h2>
    <p>When you submit an enquiry, EmailJS delivers the contact details and project information you provide so RapidNest can respond. Please leave out sensitive or confidential information.</p>
    <h2>Optional analytics</h2>
    <p>If you allow analytics in the footer, Google Analytics receives website interaction events such as enquiry clicks and submission outcomes. Form contents are excluded. You can turn analytics off at any time using the footer control. Your preference is stored in this browser.</p>
    <h2>WhatsApp</h2>
    <p>WhatsApp links open a separate service. Its privacy terms apply when you use it to contact us.</p>
    <h2>Questions</h2>
    <p>Email <a href="mailto:contact@therapidnest.com">contact@therapidnest.com</a> with questions about your enquiry data.</p>
    <Link className="text-link" href="/">Return to RapidNest</Link>
  </div></article>;
}
