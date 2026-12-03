"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Check, ClipboardList, CircuitBoard, Database, GitBranch, Hotel, MapPin, Package, ShieldCheck, ShoppingBag, Users, Workflow } from "lucide-react";
import type { CaseStudy, Category } from "../data/case-studies";

const diagrams = {
  "gdpr-data-retention-management": [Database, ShieldCheck, ClipboardList],
  "spiritual-retail-digital-commerce": [ShoppingBag, Package, Check],
  "bakery-custom-cake-commerce": [ShoppingBag, CalendarDays, Package],
  "resort-hospitality-management": [Hotel, CalendarDays, Check],
  "b2b-electronic-components-bulk-ordering": [CircuitBoard, ClipboardList, Package],
  "multi-business-crm": [Users, GitBranch, Workflow],
} as const;

type Props = {
  studies: readonly Pick<CaseStudy, "slug" | "category" | "location" | "industry" | "projectTitle" | "solution" | "deliveryStatus">[];
  categories: readonly Category[];
  deliveryLabels: Record<CaseStudy["deliveryStatus"], string>;
};

export default function PortfolioGrid({ studies, categories, deliveryLabels }: Props) {
  const [filter, setFilter] = useState<Category | "All">("All");
  const count = studies.filter(study => filter === "All" || study.category === filter).length;

  return <>
    <div className="portfolio-filters" role="group" aria-label="Filter business use cases">
      {(["All", ...categories] as const).map(category => (
        <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
      ))}
    </div>
    <p role="status" className="sr-only">{count} use cases shown</p>
    <div className="portfolio-grid">
      {studies.map(study => {
        const icons = diagrams[study.slug as keyof typeof diagrams] ?? diagrams["multi-business-crm"];
        return (
          <article key={study.slug} className="portfolio-card" hidden={filter !== "All" && study.category !== filter}>
            <div className="portfolio-diagram" aria-hidden="true">
              {icons.map((Icon, index) => <span key={index}><Icon size={22} /></span>)}
            </div>
            <div className="portfolio-card-body">
              <p className="portfolio-location"><MapPin size={14} aria-hidden="true" />{study.location}<span>{study.industry}</span></p>
              <h3>{study.projectTitle}</h3>
              <p>{study.solution}</p>
              <span className="portfolio-status" data-status={study.deliveryStatus}>{deliveryLabels[study.deliveryStatus]}</span>
              <Link href={`/work/${study.slug}`} className="text-link" aria-label={`Explore Solution: ${study.projectTitle}`}>
                Explore Solution <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  </>;
}
