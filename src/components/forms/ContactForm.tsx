"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, Send } from "lucide-react";
import { services } from "@/data/services";

const budgetOptions = [
  "Under PKR 100,000",
  "PKR 100,000 – 300,000",
  "PKR 300,000 – 1,000,000",
  "PKR 1,000,000+",
  "Not sure yet",
];

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timestampRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (timestampRef.current) {
      timestampRef.current.value = String(Date.now());
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setLoading(true);
    const data = new FormData(form);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      company: data.get("company"),
      service: data.get("service"),
      budget: data.get("budget"),
      message: data.get("message"),
      website: data.get("website"),
      ts: data.get("ts"),
    };

    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "We could not send your message.");
      }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "generate_lead",
        form_name: "contact",
        service: payload.service,
        budget: payload.budget,
      });

      router.push("/thank-you/");
    } catch (err) {
      setError(
        err instanceof Error
          ? `${err.message} Please try again, or reach us on WhatsApp or email.`
          : "We could not send your message. Please try again, or reach us on WhatsApp.",
      );
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-sand bg-cream/40 px-4 py-3 text-[0.9rem] text-ink placeholder:text-muted/60 transition-colors focus:border-gold focus:bg-white focus:outline-none";
  const labelClass =
    "mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.13em] text-navy";

  return (
    <form onSubmit={handleSubmit} noValidate={false} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            minLength={7}
            placeholder="+92 300 0000000"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Business or organisation"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>
            Service *
          </label>
          <select id="service" name="service" required className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="budget" className={labelClass}>
            Budget range
          </label>
          <select id="budget" name="budget" className={inputClass} defaultValue="">
            <option value="" disabled>
              Select a range
            </option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          minLength={10}
          placeholder="Tell us about your business, the problem you want to solve and any deadlines."
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Honeypot — hidden from people, tempting to bots. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="ts" ref={timestampRef} defaultValue="0" />

      {error ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[0.82rem] text-red-800"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3.5 text-[0.88rem] font-medium text-cream transition-colors hover:bg-gold-dark hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
          ) : (
            <Send size={16} aria-hidden="true" />
          )}
          {loading ? "Sending…" : "Send message"}
        </button>
        <p className="max-w-xs text-[0.72rem] leading-relaxed text-muted">
          By sending this form you agree to our{" "}
          <a href="/privacy-policy/" className="underline decoration-gold underline-offset-2">
            privacy policy
          </a>
          . We never sell your details.
        </p>
      </div>
    </form>
  );
}
