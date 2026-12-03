"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Content starts visible; motion is added only when an element enters the viewport. */
export default function MotionEnhancements() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver) return;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(
      ".section-heading, .portfolio-card, .service-card, .solution-card, .value-row, .process > li, .technology-category, .founder-portrait, .founder-copy, #about .two > div, #contact .two > div, .contact-form, .partnership-card, .detail-hero h1"
    ));
    let observer: IntersectionObserver | undefined;
    const regions = document.querySelectorAll<HTMLElement>("[data-motion-region]");
    const clear = () => {
      observer?.disconnect();
      regionObserver.disconnect();
      regions.forEach(region => delete region.dataset.motionVisible);
      elements.forEach(element => {
        element.classList.remove("reveal-enter");
        element.style.removeProperty("--reveal-delay");
      });
    };
    const regionObserver = new IntersectionObserver(entries => {
      entries.forEach(({ target, isIntersecting }) => {
        (target as HTMLElement).dataset.motionVisible = String(isIntersecting);
      });
    });

    const start = () => {
      clear();
      if (preference.matches) return;
      regions.forEach(region => regionObserver.observe(region));
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.classList.add("reveal-enter");
          observer?.unobserve(element);
        });
      }, { threshold: 0.08 });
      const groups = new Map<Element, number>();
      elements.forEach(element => {
        const parent = element.parentElement;
        if (parent) {
          const index = groups.get(parent) ?? 0;
          element.style.setProperty("--reveal-delay", `calc(${index % 3} * var(--motion-stagger))`);
          groups.set(parent, index + 1);
        }
        observer?.observe(element);
      });
    };
    start();
    preference.addEventListener("change", start);
    return () => {
      clear();
      preference.removeEventListener("change", start);
    };
  }, [pathname]);
  return null;
}
