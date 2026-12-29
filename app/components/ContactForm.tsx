"use client";

import { useId, useRef, useState } from "react";
import { getLeadAttribution } from "../lib/browser-attribution";
import Link from "next/link";
import { smsConsentDisclosure, smsConsentVersion } from "../lib/sms-consent";

type FormState = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  variant?: "light" | "dark";
  compact?: boolean;
  defaultProjectType?: string;
  fixedProjectType?: string;
  messageRequired?: boolean;
  submitLabel?: string;
};

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

function trackMetaLead() {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", "Lead");
  }
}

function trackGALead() {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "generate_lead");
  }
}

export default function ContactForm({ variant = "light", compact = false, defaultProjectType = "", fixedProjectType = "", messageRequired = true, submitLabel = "Request a Consultation" }: ContactFormProps) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [smsOptIn, setSmsOptIn] = useState(false);
  const smsId = useId();
  const submitting = useRef(false);
  const delivery = useRef<{ content: string; id: string; attribution: ReturnType<typeof getLeadAttribution>; submittedAt: string } | null>(null);
  const isDark = variant === "dark";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setFormState("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();
    const projectType = (form.elements.namedItem("projectType") as HTMLInputElement | HTMLSelectElement).value.trim();
    const location = (form.elements.namedItem("location") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const projectWebsite = (form.elements.namedItem("projectWebsite") as HTMLInputElement).value.trim();

    const enrichedMessage = [
      projectType ? `Project type: ${projectType}` : "",
      location ? `Project location: ${location}` : "",
      message ? `Project details:\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const optedIn = (form.elements.namedItem("smsOptIn") as HTMLInputElement).checked;
    const content = JSON.stringify([name, email, phone, enrichedMessage, optedIn]);
    if (delivery.current?.content !== content) delivery.current = { content, id: crypto.randomUUID(), attribution: getLeadAttribution(), submittedAt: new Date().toISOString() };
    const data = {
      submissionId: delivery.current.id,
      name,
      email,
      phone,
      projectWebsite,
      message: enrichedMessage || message,
      attribution: delivery.current.attribution,
      smsConsent: { optedIn, submittedAt: delivery.current.submittedAt, disclosureVersion: smsConsentVersion },
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        keepalive: true,
      });

      // The firewall can return an HTML or empty response before this request reaches Next.js.
      if (res.status === 429) {
        setErrorMsg("Please wait five minutes before trying again, or call (314) 818-0815.");
        setFormState("error");
        return;
      }
      const json = await res.json();

      if (!res.ok || json.success !== true) {
        setErrorMsg(json.error || "Something went wrong. Please try again.");
        setFormState("error");
      } else {
        setFormState("success");
        form.reset();
        setSmsOptIn(false);
        delivery.current = null;
        // A blocked or broken analytics script must not undo a received lead.
        if (!projectWebsite) {
          try { trackMetaLead(); } catch { /* best-effort tracking */ }
          try { trackGALead(); } catch { /* best-effort tracking */ }
        }
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setFormState("error");
    } finally {
      submitting.current = false;
    }
  }

  const inputClass = isDark
    ? "w-full border border-[#B4904E]/35 bg-[#FEFAF1]/5 px-4 py-3 text-sm text-[#FEFAF1] placeholder-[#FEFAF1]/45 outline-none transition focus:border-[#B4904E] focus:bg-[#FEFAF1]/10"
    : "w-full border border-[#D6D2C6] bg-white/70 px-4 py-3 text-sm text-[#081828] placeholder-[#2E404E]/55 outline-none transition focus:border-[#B4904E] focus:bg-white";

  const labelClass = isDark ? "text-[#FEFAF1]/70" : "text-[#2E404E]";
  const locationField = (
    <Field label="Project Location" labelClass={labelClass}>
      <input type="text" name="location" autoComplete="address-level2" maxLength={200} className={inputClass} placeholder="St. Louis, Ladue, Clayton..." />
    </Field>
  );

  return (
    <div className={compact ? "w-full" : "w-full max-w-2xl"}>
      {formState === "success" ? (
        <div role="status" className={`border px-6 py-8 text-center ${isDark ? "border-[#B4904E] bg-[#FEFAF1]/5" : "border-[#B4904E] bg-white"}`}>
          <p className="font-heading text-3xl font-semibold text-[#B4904E]">Message Received</p>
          <p className={`mt-3 text-base leading-7 ${isDark ? "text-[#FEFAF1]/74" : "text-[#2E404E]"}`}>
            Thank you for reaching out. A member of the Moulding Saint Louis team will review your project details and follow up shortly.
          </p>
          <button
            onClick={() => setFormState("idle")}
            className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-[#B4904E] underline underline-offset-4 transition hover:opacity-75"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} aria-busy={formState === "submitting"} className="grid gap-4">
          <label aria-hidden="true" className="sr-only pointer-events-none">
            Leave this field empty
            <input type="text" name="projectWebsite" tabIndex={-1} autoComplete="off" />
          </label>
          {fixedProjectType && <input type="hidden" name="projectType" value={fixedProjectType} />}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name *" labelClass={labelClass}>
              <input type="text" name="name" autoComplete="name" required maxLength={200} className={inputClass} placeholder="Jane Smith" />
            </Field>
            <Field label="Email Address *" labelClass={labelClass}>
              <input type="email" name="email" autoComplete="email" required maxLength={254} className={inputClass} placeholder="jane@example.com" />
            </Field>
          </div>

          <div className="grid items-start gap-4 sm:grid-cols-2">
            <Field label={smsOptIn ? "Phone *" : "Phone"} labelClass={labelClass}>
              <input type="tel" name="phone" autoComplete="tel" required={smsOptIn} maxLength={100} className={inputClass} placeholder="Your phone number" />
            </Field>
            <div className={`flex items-start gap-3 sm:col-span-2 sm:row-start-2 text-sm leading-relaxed ${isDark ? "text-[#FEFAF1]/85" : "text-[#2E404E]"}`}>
              <input id={smsId} type="checkbox" name="smsOptIn" checked={smsOptIn} onChange={(e) => setSmsOptIn(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#B4904E]" aria-describedby={`${smsId}-policies`} />
              <div>
                <label htmlFor={smsId}>{smsConsentDisclosure}</label>{" "}
                <span id={`${smsId}-policies`}>See our <Link href="/privacy-policy" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">Privacy Policy</Link> and <Link href="/terms-of-use" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">Terms of Use</Link>.</span>
              </div>
            </div>
            <div className="sm:col-start-2 sm:row-start-1">
            {fixedProjectType ? locationField : <Field label="Project Type" labelClass={labelClass}>
              <select name="projectType" className={inputClass} defaultValue={defaultProjectType}>
                <option value="" disabled>Choose a service</option>
                <option>Luxury & Decorative Moulding</option>
                <option>Picture Frame Moulding</option>
                <option>Crown Moulding</option>
                <option>Wainscoting & Beadboard</option>
                <option>Chair Rail & Picture Rail</option>
                <option>Fireplace Mantels & Surrounds</option>
                <option>Window & Door Casing</option>
                <option>Archways & Entryways</option>
                <option>Custom Cabinetry & Casework</option>
                <option>Custom Built-ins & Shelving</option>
                <option>Commercial Manufacturing / CKC Woodworks</option>
                <option>Not sure yet</option>
              </select>
            </Field>}
            </div>
          </div>

          {!fixedProjectType && locationField}

          <Field label={messageRequired ? "Project Details *" : "Project Details (optional)"} labelClass={labelClass}>
            <textarea
              name="message"
              required={messageRequired}
              maxLength={9000}
              rows={messageRequired ? 5 : 3}
              className={`${inputClass} resize-none`}
              placeholder="Tell us about the space, scope, details, or woodwork you have in mind."
            />
          </Field>

          {formState === "error" && (
            <p role="alert" className="border border-l-4 border-amber-700 bg-amber-50 px-4 py-3 text-lg font-semibold leading-7 text-amber-950">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={formState === "submitting"}
            className="mt-2 border border-[#B4904E] bg-[#B4904E] px-8 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-[#081828] transition hover:bg-transparent hover:text-[#B4904E] disabled:cursor-not-allowed disabled:opacity-55"
          >
            {formState === "submitting" ? "Sending…" : submitLabel}
          </button>
          <p className={`text-xs leading-relaxed ${isDark ? "text-[#FEFAF1]/75" : "text-[#2E404E]"}`}>
            Text us at (314) 818-0815 (text reply service is pending carrier activation). Text JOIN or send us your question to reach our team by text, or tell us by phone that you would like texts. By texting this number or agreeing by phone, you agree to receive customer care texts from Moulding Saint Louis about your quote, consultation, project schedule, installations, and customer service. Message frequency varies. Message and data rates may apply. Reply HELP for help, STOP to opt out. Consent is not a condition of purchase. <Link href="/privacy-policy" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>. <Link href="/terms-of-use" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">Terms of Use</Link>.
          </p>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  labelClass,
  children,
}: {
  label: string;
  labelClass: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className={`text-xs font-semibold uppercase tracking-[0.22em] ${labelClass}`}>{label}</span>
      {children}
    </label>
  );
}
