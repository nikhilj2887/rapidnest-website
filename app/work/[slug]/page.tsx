import StructuredData from "../../components/StructuredData";
import { breadcrumb, socialImages } from "../../data/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyDetail from "../../components/CaseStudyDetail";
import { getApprovedCaseStudies } from "../../data/case-studies";
import "./study.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getApprovedCaseStudies().map(({ slug }) => ({ slug }));
}

async function approvedStudy(params: Props["params"]) {
  const { slug } = await params;
  const study = getApprovedCaseStudies().find(entry => entry.slug === slug);
  if (!study) notFound();
  return study;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await approvedStudy(params);
  const title = `${study.projectTitle} | RapidNest`;
  const description = study.challenge;
  const url = `/work/${study.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { images: socialImages, title, description, url },
    twitter: { card: "summary", images: ["/Rapidnest.png"], title, description },
  };
}

export default async function Study({ params }: Props) {
  const study = await approvedStudy(params);
  return <>
    <StructuredData data={breadcrumb([{ name: "Home", path: "/" }, { name: "Our work", path: "/work" }, { name: study.projectTitle, path: "/work/" + study.slug }])} />
    <CaseStudyDetail study={study} />
  </>;
}
