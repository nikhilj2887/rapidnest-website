import Link from "next/link";
import { ArrowUpRight, Check, Database, GitBranch, BarChart3, Users, ShieldCheck, SlidersHorizontal, FileText, Workflow } from "lucide-react";

const flowIcons = { operations: [Users, GitBranch, BarChart3], retention: [Database, SlidersHorizontal, ShieldCheck], automation: [FileText, Workflow, Users] } as const;

const solutions = [
  { name: "Connected Operations", text: "One workspace for customer relationships, operational processes, and the people who move them forward.", slug: "crm-erp-solutions", kind: "operations", flow: ["Customer information", "Operational workflows", "Reporting"], tag: "CRM & BUSINESS APPLICATIONS" },
  { name: "Controlled Data Lifecycles", text: "Bring retention policies, processing jobs, and approval workflows into a structured information lifecycle.", slug: "gdpr-data-retention", kind: "retention", flow: ["Catalogue", "Policy", "Approval"], tag: "INFORMATION GOVERNANCE" },
  { name: "Intelligent Workflows", text: "Connect document intake and intelligent processing with human review at the moments that matter.", slug: "ai-intelligent-automation", kind: "automation", flow: ["Document received", "Intelligent processing", "Human review"], tag: "AI & AUTOMATION" },
] as const;

export default function CaseStudies() {
  return (
    <section id="work" className="section solutions-section" data-workflow-section data-motion-region>
      <div className="container">
        <p className="eyebrow">SOLUTIONS WE BUILD</p>
        <div className="section-heading"><h2>Solutions We Build</h2><p>A closer look at how connected applications, governed data, and intelligent automation can take shape.</p></div>
        <p className="solution-disclaimer">Illustrative solution flows · Not client project results</p>
        <div className="solution-stories">
          {solutions.map(solution => (
            <article className={`solution-card solution-${solution.kind}`} key={solution.slug}>
              <div className="solution-copy"><p className="eyebrow">{solution.tag}</p><h3>{solution.name}</h3><p>{solution.text}</p><Link className="text-link" href={`/services/${solution.slug}`}>Explore capability <ArrowUpRight size={16} /></Link></div>
              <ol className="solution-flow" data-flow={solution.kind} data-motion-region aria-label={`${solution.name}: illustrative flow`}>
                {solution.flow.map((step, index) => {
                  const Icon = flowIcons[solution.kind][index];
                  return (
                    <li key={step}>
                      <span className="flow-node">
                        <Icon size={16} aria-hidden="true" />
                        <Check className="flow-check" size={11} aria-hidden="true" />
                      </span>
                      {index < solution.flow.length - 1 && <i className="flow-transfer" aria-hidden="true" />}
                      <span>{step}</span>
                    </li>
                  );
                })}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
