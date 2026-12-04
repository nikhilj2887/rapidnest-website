import AnalyticsPreferences from "./AnalyticsPreferences";
import Link from "next/link";
import Image from "next/image";
import MotionPreferences from "./MotionPreferences";
import { ArrowUpRight } from "lucide-react";
export default function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-top"><Link href="/" className="footer-brand"><Image src="/Rapidnest.png" alt="" width={44} height={44} /><span>RapidNest<small>SOFTWARE SOLUTIONS</small></span></Link><p>Purposeful technology.<br /><span>Practical business value.</span></p><Link href="/#contact" className="text-link">Discuss Your Project <ArrowUpRight size={17} /></Link></div>
    <div className="footer-grid"><div><p>Custom software, connected systems,<br />and intelligent business workflows.</p><a href="mailto:contact@therapidnest.com">contact@therapidnest.com ↗</a><a href="tel:+916300675410">+91 6300675410</a></div><nav aria-label="Footer navigation"><Link href="/#services">Services</Link><Link href="/work">Our work</Link><Link href="/#about">Company</Link><Link href="/#founder">Founder</Link><Link href="/#contact">Contact</Link></nav><nav aria-label="Featured capabilities"><Link href="/services/gdpr-data-retention">Data retention & governance</Link><Link href="/services/ai-intelligent-automation">AI & automation</Link><Link href="/services/crm-erp-solutions">CRM & ERP solutions</Link></nav></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} RapidNest Software Solutions</span><span>Business understanding. Engineering discipline.</span><div className="footer-privacy"><Link href="/privacy">Privacy</Link><AnalyticsPreferences /></div><MotionPreferences /></div>
  </div></footer>;
}
