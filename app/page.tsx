import Portfolio from "./components/Portfolio";
import Hero from "./components/Hero";
import Clients from "./components/Clients";
import Partnerships from "./components/Partnerships";
import Services from "./components/Services";
import CaseStudies from "./components/CaseStudies";
import WhyChooseUs from "./components/WhyChooseUs";
import DeliveryMethodology from "./components/DeliveryMethodology";
import TechnologyExpertise from "./components/TechnologyExpertise";
import About from "./components/About";
import FounderSection from "./components/FounderSection";
import Contact from "./components/Contact";
import { services } from "./data/services";
export default function Home() { return <><Hero /><Clients /><Services /><CaseStudies /><Portfolio /><Partnerships /><WhyChooseUs /><DeliveryMethodology /><TechnologyExpertise /><About /><FounderSection /><Contact serviceTitles={services.map(service => service.title)} /></>; }
