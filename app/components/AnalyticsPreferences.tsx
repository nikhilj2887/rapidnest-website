"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isCategory } from "../data/enquiry";
import { analyticsAllowed, analyticsKey, measurementId, trackConversion } from "./analytics";

function applyConsent(allowed: boolean) {
  window["ga-disable-G-HX5DG2E97J"] = !allowed;
  const initializing = allowed && !window.gtag;
  if (initializing) {
    const queue: IArguments[] = [];
    window.dataLayer = queue;
    // gtag.js expects each queued command as an Arguments object.
    // eslint-disable-next-line prefer-rest-params
    window.gtag = function () { queue.push(arguments); };
  }

  window.gtag?.("consent", initializing ? "default" : "update", {
    analytics_storage: allowed ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  if (initializing) {
    window.gtag?.("js", new Date());
    window.gtag?.("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + "/",
      page_referrer: "",
      page_title: "RapidNest Software Solutions",
    });
    const script = document.createElement("script");
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    script.async = true;
    document.head.append(script);
  }
}

export default function AnalyticsPreferences() {
  const [allowed, setAllowed] = useState(false);
  const pathname = usePathname();
  const lastMeasuredPage = useRef<string | null>(null);
  useEffect(() => {
    if (!allowed) {
      lastMeasuredPage.current = null;
    } else if (pathname !== lastMeasuredPage.current) {
      lastMeasuredPage.current = pathname;
      trackConversion("page_view");
    }
  }, [allowed, pathname]);
  useEffect(() => {
    function sync() {
      const preference = analyticsAllowed();
      applyConsent(preference);
      setAllowed(preference);
    }
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;
      const url = new URL(link.href, location.href);
      if (url.hostname === "wa.me") {
        trackConversion("whatsapp_click", undefined, link.closest("#contact") ? "contact" : "floating");
      } else if (url.origin === location.origin && url.hash === "#contact") {
        const category = url.searchParams.get("service");
        const source = link.dataset.enquirySource;
        const placement = link.closest("header") ? "navigation" : link.closest("footer") ? "footer" : "content";
        trackConversion(source === "service" ? "service_enquiry_click" : source === "case-study" ? "case_study_enquiry_click" : "cta_click", isCategory(category) ? category : undefined, placement);
      }
    }
    sync();
    document.addEventListener("click", onClick);
    window.addEventListener("storage", sync);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return <button type="button" className="text-link" onClick={() => {
    const next = !analyticsAllowed();
    try {
      localStorage.setItem(analyticsKey, next ? "allowed" : "denied");
    } catch {
      return;
    }
    applyConsent(next);
    setAllowed(next);
  }}>{allowed ? "Turn off analytics" : "Allow analytics"}</button>;
}
