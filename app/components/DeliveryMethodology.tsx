import Link from "next/link";
import { Check } from "lucide-react";

const steps = [["Discover", "Understand the business challenge, people, and existing systems."], ["Define", "Agree scope, priorities, acceptance criteria, and milestones."], ["Design & Develop", "Build and review the solution through structured iterations."], ["Validate & Launch", "Test requirements, review readiness, and plan the release."], ["Improve", "Use feedback and operational insight to guide the next steps."]];

export default function DeliveryMethodology() {
  return (
    <section id="methodology" className="section dark-section" data-workflow-section data-motion-region>
      <div className="container">
        <p className="eyebrow">HOW WE DELIVER</p>
        <h2>From Business Challenge to Working Solution</h2>
        <ol className="process" data-motion-region>
          {steps.map(([title, text], index) => (
            <li key={title}>
              <span>0{index + 1}<Check className="milestone-check" size={12} aria-hidden="true" /></span>
              {index < steps.length - 1 && <i className="delivery-packet" aria-hidden="true" />}
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <Link href="/#portfolio" className="text-link engagement-link">Explore delivered work</Link>
      </div>
    </section>
  );
}
