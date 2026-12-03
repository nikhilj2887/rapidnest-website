import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getApprovedRelationships } from "../data/relationships";

export default function Clients() {
  const approved = getApprovedRelationships("client");
  if (!approved.length) return null;

  return (
    <section id="clients" className="section relationships-section" data-motion-region>
      <div className="container">
        <p className="eyebrow">OUR CLIENTS</p>
        <h2>Businesses We&apos;ve Worked With</h2>
        <p className="clients-intro">RapidNest Software Solutions works with businesses across industries to build practical software solutions, improve operational processes, and support their technology initiatives.</p>
        <div className="logo-viewport" role="region" aria-label="Customer logos" tabIndex={0}>
          <div className="logo-track">
            {[false, true].map(copy => (
              <div key={String(copy)} className={`logo-grid ${copy ? "carousel-copy" : "carousel-original"}`} aria-hidden={copy || undefined} inert={copy}>
                {approved.map(organization => (
                  <div className="logo-card" data-client-logo={organization.logo} key={organization.name}>
                    <Image src={organization.logo} alt="" width={180} height={76} sizes="180px" />
                    {organization.url ? (
                      copy ? <span className="logo-link-copy">{organization.name}<ArrowUpRight size={13} aria-hidden="true" /></span> :
                        <a href={organization.url} target="_blank" rel="noopener noreferrer">{organization.name}<ArrowUpRight size={13} aria-hidden="true" /></a>
                    ) : <span className="logo-client-name">{organization.name}</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
