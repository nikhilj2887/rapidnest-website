import Link from "next/link";
import { ArrowUpRight, Braces, Compass, Globe2, Handshake, ListChecks, ShieldCheck } from "lucide-react";

const values = [
  { title: "Global Delivery Experience", text: "Technology engagements across India, Europe, South Africa and Australia.", icon: Globe2, href: "/work#portfolio", link: "Explore our portfolio" },
  { title: "Business-First Engineering", text: "Solutions designed around real business challenges, operational needs and business objectives.", icon: Compass, href: "/work/resort-hospitality-management", link: "See hospitality operations" },
  { title: "Custom-Built Solutions", text: "Technology tailored to individual business requirements rather than a one-size-fits-all approach.", icon: Braces, href: "/services/custom-software-development", link: "Explore custom development" },
  { title: "Security-Conscious Development", text: "Security and data protection considerations throughout the development lifecycle.", icon: ShieldCheck, href: "/work/gdpr-data-retention-management", link: "Explore a governance case study" },
  { title: "Long-Term Partnership", text: "Continued maintenance, support and solution evolution beyond delivery.", icon: Handshake, href: "/work/bakery-custom-cake-commerce", link: "See ongoing maintenance" },
  { title: "End-to-End Delivery", text: "From requirements and design to engineering, deployment and ongoing support.", icon: ListChecks, href: "/#methodology", link: "See how we deliver" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section why-section" aria-labelledby="why-heading">
      <div className="container">
        <p className="eyebrow">WHY RAPIDNEST</p>
        <div className="section-heading why-intro">
          <h2 id="why-heading">More Than a Technology Partner.</h2>
          <p>Business understanding. Engineering expertise. Long-term commitment.</p>
        </div>
        <div className="values-list">
          {values.map(({ title, text, icon: Icon, href, link }) => (
            <article className="value-row" key={title}>
              <span className="value-icon"><Icon size={21} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Link href={href} className="text-link">{link} <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
