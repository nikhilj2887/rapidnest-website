import type { Metadata } from "next";
import StructuredData from "./components/StructuredData";
import { siteIndexable, siteOrigin, socialImages } from "./data/site";
import Navbar from "./components/Navbar";
import MotionEnhancements from "./components/MotionEnhancements";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import "./globals.css";
import "./mobile-interactive.css";
import "./product-motion.css";
import "./section-workflows.css";
import "./portfolio.css";
import "./credibility.css";
const title = "RapidNest Software Solutions | Custom Software & AI Automation";
const description = "RapidNest Software Solutions develops custom software, AI-enabled applications, CRM platforms, and data retention solutions for businesses.";
export const metadata: Metadata = {
    metadataBase: new URL(siteOrigin), title, description,
    robots: siteIndexable ? { index: true, follow: true } : { index: false, follow: false },
    alternates: { canonical: "/" },
    openGraph: { type: "website", title, description, url: "/", siteName: "RapidNest Software Solutions", images: socialImages },
    twitter: { card: "summary", title, description, images: ["/Rapidnest.png"] },
};
export default function RootLayout({ children, }: {
    children: React.ReactNode;
}) {
    return (<html lang="en">
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <a href="#animation-preferences" className="skip-link">Animation preferences</a>
        <Navbar />
        <MotionEnhancements />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <StructuredData data={{ "@context": "https://schema.org", "@type": "Organization", name: "RapidNest Software Solutions", url: "https://www.therapidnest.com/", logo: "https://www.therapidnest.com/Rapidnest.png", email: "contact@therapidnest.com", telephone: "+916300675410" }} />
        <StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", name: "RapidNest Software Solutions", url: siteOrigin }} />
      </body>
    </html>);
}
