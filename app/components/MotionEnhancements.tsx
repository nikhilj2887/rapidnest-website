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
    const regions = document.querySelectorAll<HTMLElement>("[data-motion-region]");
    const revealed = new Set<HTMLElement>();
    const groups = new Map<Element, number>();
    const stagger = new Map<HTMLElement, number>();
    let observer: IntersectionObserver | undefined;

    for (const element of elements) {
      const parent = element.parentElement;
      if (!parent) continue;
      const index = groups.get(parent) ?? 0;
      stagger.set(element, index % 3);
      groups.set(parent, index + 1);
    }

    const regionObserver = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const region = target as HTMLElement;
        if (isIntersecting || region.dataset.motionVisible === "true") {
          // Keep existing timelines paused offscreen. Unvisited regions render their static fallback.
          region.dataset.motionVisible = String(isIntersecting);
        }
      }
    });

    const clear = () => {
      observer?.disconnect();
      regionObserver.disconnect();
      regions.forEach(region => delete region.dataset.motionVisible);
      revealed.forEach(element => {
        element.classList.remove("reveal-enter");
        element.style.removeProperty("--reveal-delay");
      });
      revealed.clear();
    };

    const start = () => {
      clear();
      if (preference.matches) return;
      regions.forEach(region => regionObserver.observe(region));
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          const delay = stagger.get(element) ?? 0;
          if (delay) element.style.setProperty("--reveal-delay", `calc(${delay} * var(--motion-stagger))`);
          element.classList.add("reveal-enter");
          revealed.add(element);
          observer?.unobserve(element);
        });
      }, { threshold: 0.08 });
      elements.forEach(element => observer?.observe(element));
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
