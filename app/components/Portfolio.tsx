import { categories, deliveryLabels, getApprovedCaseStudies, getPortfolioStats } from "../data/case-studies";
import PortfolioGrid from "./PortfolioGrid";

export default function Portfolio() {
  const studies = getApprovedCaseStudies();
  if (!studies.length) return null;
  const { figures, markets } = getPortfolioStats(studies);
  const marketOrder = ["India", "Europe", "South Africa", "Australia"];

  return (
    <section id="portfolio" className="section portfolio-section" aria-labelledby="portfolio-title" data-motion-region>
      <div className="container">
        <p className="eyebrow">OUR WORK | ENGINEERING IN ACTION</p>
        <div className="section-heading">
          <h2 id="portfolio-title">Real Challenges. Real Solutions.</h2>
          <p>From regulatory compliance and digital commerce to hospitality management and enterprise automation, we build technology solutions that address real business challenges across industries and global markets.</p>
        </div>
        <dl className="portfolio-stats">
          {figures.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <p className="portfolio-markets"><strong>Markets</strong> {marketOrder.filter(market => markets.some(value => value === market)).join(" · ")}</p>
        <PortfolioGrid
          studies={studies.map(({ slug, category, location, industry, projectTitle, solution, deliveryStatus }) => ({
            slug, category, location, industry, projectTitle, solution, deliveryStatus,
          }))}
          categories={categories}
          deliveryLabels={deliveryLabels}
        />
      </div>
    </section>
  );
}
