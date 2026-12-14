"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { site, isPlaceholder } from "@/config/site";

type Choice = "granted" | "denied";

const STORAGE_KEY = "360bc-cookie-consent";

function updateConsent(choice: Choice) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

const noopSubscribe = () => () => {};

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStoredChoice(): Choice | "unset" {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "granted" || saved === "denied" ? saved : "unset";
  } catch {
    return "unset";
  }
}

function getServerChoice(): Choice | "unset" {
  return "unset";
}

export function CookieConsent() {
  // Only render the banner after hydration so the server HTML stays stable.
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const savedChoice = useSyncExternalStore(
    subscribeToStorage,
    getStoredChoice,
    getServerChoice,
  );
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (savedChoice !== "unset") updateConsent(savedChoice);
  }, [savedChoice]);

  const visible = isClient && savedChoice === "unset" && !dismissed;

  const choose = (choice: Choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors.
    }
    updateConsent(choice);
    setDismissed(true);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-[60] max-w-md rounded-2xl border border-sand bg-cream p-5 shadow-lift sm:bottom-6 sm:left-6 sm:right-auto"
    >
      <p className="font-serif text-[1.1rem] text-navy">Cookies & measurement</p>
      <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">
        We use cookies to understand how the site is used and to measure
        advertising performance through Google Analytics and Google Ads. You can
        accept or reject non-essential cookies.{" "}
        <Link
          href="/cookie-policy/"
          className="text-navy underline decoration-gold underline-offset-2"
        >
          Cookie policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-navy px-4 py-2 text-[0.78rem] font-medium text-cream transition-colors hover:bg-navy-700"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full border border-sand px-4 py-2 text-[0.78rem] font-medium text-navy transition-colors hover:border-navy"
        >
          Reject non-essential
        </button>
      </div>
      {isPlaceholder(site.gaId) && isPlaceholder(site.gtmId) ? (
        <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">
          Analytics IDs are not configured yet. This preference is saved and will
          apply once measurement is enabled.
        </p>
      ) : null}
    </div>
  );
}
