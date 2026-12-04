import Link from "next/link";
import { Plus } from "lucide-react";

const questions = [
  ["What services does RapidNest provide?", "RapidNest provides custom software development, digital commerce solutions, enterprise applications, business process automation, system integrations and ongoing application support."],
  ["Does RapidNest work with international clients?", "Yes. Our portfolio includes technology engagements across India, Europe, South Africa and Australia."],
  ["Can RapidNest build software tailored to my business?", "Yes. We design and develop solutions around specific business requirements, operational workflows and organisational objectives."],
  ["Can RapidNest integrate existing business applications?", "We can assess existing applications and integration requirements to design suitable solutions that connect business systems and workflows."],
  ["Does RapidNest provide ongoing maintenance and support?", "Yes. Ongoing maintenance and support can be provided based on the agreed engagement scope and support requirements."],
  ["How much does a software development project cost?", "Project costs depend on requirements, complexity, integrations, delivery timelines and support expectations. We evaluate these during the discovery process before proposing a commercial engagement."],
  ["How does RapidNest approach data security and confidentiality?", "We consider security, access control and data protection requirements throughout solution design and development, based on the specific needs of each engagement."],
  ["How can I start a project discussion?", "Contact us through the website enquiry form or WhatsApp to discuss your business requirements and explore suitable technology solutions."],
] as const;

export default function FAQ() {
  return (
    <section id="faq" className="section faq-section" aria-labelledby="faq-heading">
      <div className="container faq-layout">
        <div>
          <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="faq-heading">Before we get started</h2>
          <Link href="/#contact" className="text-link">Discuss Your Project</Link>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
