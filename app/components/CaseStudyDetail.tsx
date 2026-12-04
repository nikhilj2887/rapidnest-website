import { enquiryHref } from "../data/enquiry";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  Archive, ArrowUpRight, BarChart3, Building2, CakeSlice, CalendarDays, Check, ClipboardList,
  Cpu, CreditCard, Database, FileText, Hotel, KeyRound, Mail, MapPin, Package, Receipt,
  Search, ShieldCheck, ShoppingBag, Smartphone, Trash2, Truck, Users,
  type LucideIcon,
} from "lucide-react";
import { deliveryLabels, type CaseStudy } from "../data/case-studies";
import { studyDetails, type StudyDetail, type StudyIcon } from "../data/case-study-details";
import { services } from "../data/services";

const icons = {
  archive: Archive, shield: ShieldCheck, database: Database, trash: Trash2, check: ClipboardList,
  file: FileText, chart: BarChart3, basket: ShoppingBag, card: CreditCard, package: Package,
  truck: Truck, cake: CakeSlice, calendar: CalendarDays, hotel: Hotel, key: KeyRound,
  users: Users, receipt: Receipt, search: Search, chip: Cpu, building: Building2,
  phone: Smartphone, mail: Mail,
} satisfies Record<StudyIcon, LucideIcon>;

function StudyWorkflow({ detail }: { detail: StudyDetail }) {
  return (
    <figure className="study-workflow" data-motion-region>
      <figcaption>
        <h2>Illustrative solution workflow</h2>
        <p>{detail.workflowCaption}</p>
      </figcaption>
      <ol className="study-workflow-steps" style={{
        "--workflow-columns": detail.workflow.length,
        "--workflow-last": detail.workflow.length - 1,
      } as CSSProperties}>
        {detail.workflow.map(([label, icon], index) => {
          const Icon = icons[icon];
          return (
            <li key={label} style={{ "--step-index": index } as CSSProperties}>
              <span className="study-workflow-node"><Icon size={21} aria-hidden="true" /></span>
              <span className="study-workflow-label">{label}</span>
              {index < detail.workflow.length - 1 && <i className="study-workflow-packet" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  const detail = studyDetails[study.slug];
  const planned = study.deliveryStatus === "in-progress";
  const related = services.filter(service => study.relatedServices.includes(service.slug));

  return (
    <article className="study">
      <header className="detail-hero study-hero">
        <div className="container">
          <nav className="study-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/work#portfolio">Our Work</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{study.projectTitle}</span>
          </nav>
          <div className="study-hero-grid">
            <div>
              <p className="eyebrow">{study.industry}</p>
              <h1>{study.projectTitle}</h1>
            </div>
            <dl className="study-meta">
              <div><dt>Market</dt><dd><MapPin size={15} aria-hidden="true" />{study.location}</dd></div>
              <div>
                <dt>Client</dt>
                <dd>{study.clientWebsite ? <a href={study.clientWebsite} target="_blank" rel="noopener noreferrer">{study.clientDisplayName} <ArrowUpRight size={14} aria-hidden="true" /></a> : study.clientDisplayName}</dd>
              </div>
              <div><dt>Status</dt><dd><span className="portfolio-status" data-status={study.deliveryStatus}>{deliveryLabels[study.deliveryStatus]}</span></dd></div>
            </dl>
          </div>
        </div>
      </header>

      <div className="container study-body">
        <div className="study-story">
          {detail && <section className="study-overview"><h2>Project overview</h2><p>{detail.overview}</p></section>}
          <div className="study-problem">
            <section><h2>Business challenge</h2><p>{detail?.challenge ?? study.challenge}</p></section>
            <section><h2>Solution overview</h2><p>{detail?.solution ?? study.solution}</p></section>
          </div>
        </div>

        {detail && <StudyWorkflow detail={detail} />}

        <section className="study-scope">
          <h2>{planned ? "Confirmed scope" : "Delivered features"}</h2>
          {planned && <p>These capabilities are planned for an engagement currently under development.</p>}
          <ul className="study-feature-grid">
            {study.features.map((feature, index) => {
              const icon = detail?.featureIcons[index];
              const Icon = icon ? icons[icon] : Check;
              return <li key={feature}><span className="study-feature-icon"><Icon size={21} aria-hidden="true" /></span><span>{feature}</span></li>;
            })}
          </ul>
        </section>

        <section className="study-value">
          <h2>{planned ? "Expected business value" : "Business value"}</h2>
          {detail ? <ul className="study-benefit-grid">
            {detail.benefits.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ul> : <p>{study.businessValue}</p>}
        </section>

        <div className="study-end">
          <section className="study-related">
            <h2>Related solutions</h2>
            {related.map(service => <Link className="text-link" key={service.slug} href={`/services/${service.slug}`}>{service.title} <ArrowUpRight size={15} aria-hidden="true" /></Link>)}
          </section>
          <section className="study-enquiry">
            <h2>{detail?.enquiry ?? "Facing a similar challenge?"}</h2>
            <Link className="button primary" href={enquiryHref(study.slug)} data-enquiry-source="case-study">Discuss your project <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </section>
        </div>
      </div>
    </article>
  );
}
