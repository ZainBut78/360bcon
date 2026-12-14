"use client";

import { useEffect } from "react";
import { site, isPlaceholder } from "@/config/site";

export function ConversionTracker() {
  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "conversion",
      conversion_type: "contact_form",
    });

    if (typeof window.gtag === "function" && !isPlaceholder(site.googleAdsId)) {
      window.gtag("event", "conversion", {
        send_to: site.googleAdsId,
        event_category: "lead",
        event_label: "contact_form",
      });
    }

    if (typeof window.gtag === "function" && !isPlaceholder(site.gaId)) {
      window.gtag("event", "generate_lead", {
        form_name: "contact",
        value: 0,
        currency: "PKR",
      });
    }
  }, []);

  return null;
}
