// The version identifies the exact disclosure shown to the customer.
export const smsConsentVersion = "msl-customer-care-2026-12-29";
export const smsConsentDisclosure =
  "Text me about my project. By checking this box, I agree to receive customer care text messages from Moulding Saint Louis at the mobile number provided about quotes, consultations, project scheduling, installations, and customer service. Message frequency varies. Message and data rates may apply. Consent is not a condition of purchase. Reply STOP to opt out or HELP for help.";

export type WebsiteSmsConsent = {
  optedIn: boolean;
  submittedAt: string;
  disclosureVersion: typeof smsConsentVersion;
};

// Validate affirmative consent independently of the browser's required field.
// Old forms have no consent evidence and must never be interpreted as opt-ins.
export function parseWebsiteSmsConsent(value: unknown, phone: string): WebsiteSmsConsent | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record = value as Record<string, unknown>;
  if (typeof record.optedIn !== "boolean" ||
      record.disclosureVersion !== smsConsentVersion ||
      typeof record.submittedAt !== "string" ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(record.submittedAt)) return null;
  const time = Date.parse(record.submittedAt);
  if (!Number.isFinite(time) || new Date(time).toISOString() !== record.submittedAt ||
      time > Date.now() + 5 * 60_000 || time < Date.now() - 7 * 24 * 60 * 60_000) return null;
  if (record.optedIn && !phone.trim()) return null;
  return { optedIn: record.optedIn, submittedAt: record.submittedAt, disclosureVersion: smsConsentVersion };
}

// Retained in the existing durable CRM submission archive and notification.
// Keep the same data on retries for the existing idempotency contract.
export function appendWebsiteSmsConsent(message: string, consent: WebsiteSmsConsent | null): string {
  if (!consent) return message;
  return `${message}\n\n[Website SMS consent record]\nChoice: ${consent.optedIn ? "YES (checked)" : "NO (unchecked)"}\nMethod: mouldingstl.com website form\nSubmission time (UTC): ${consent.submittedAt}\nDisclosure version: ${consent.disclosureVersion}`;
}
