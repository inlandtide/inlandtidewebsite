import { randomUUID } from "node:crypto";
import { after, NextRequest, NextResponse } from "next/server";
import { summarizeAttribution } from "../../lib/lead-attribution";
import { type ContactLead, saveToCRM, sendNotification } from "../../lib/contact-delivery";
import { reportChatGPTLead } from "../../lib/chatgpt-conversion";
import { appendWebsiteSmsConsent, parseWebsiteSmsConsent } from "../../lib/sms-consent";

// Includes email, CRM fallback and post-response work; external calls have
// shorter timeouts. after() keeps Vercel alive even after the visitor leaves.
export const maxDuration = 60;

// Read the labeled message sent by the shared form, including already-open copies.
function needsProjectClarification(message: string) {
  const fields = message.trim().match(
    /^(?:Project type: [^\r\n]+\r?\n\r?\n)?(?:Project location: \p{L}+\r?\n\r?\n)?Project details:\s*(\p{L}+)[.!?]?$/iu,
  );
  if (!fields) return false;
  // Short descriptions can identify a service perfectly well on their own.
  return !/^(?:archways?|baseboards?|beadboard|bookcases?|cabinetry|cabinets?|carpentry|casework|casings?|crown|doors?|mantels?|millwork|mouldings?|moldings?|paneling|panelling|shelves|shelving|trim|trimwork|wainscoting|woodwork)$/i.test(fields[1]);
}

export async function POST(req: NextRequest) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  // Older, already-open forms omit this field. A filled trap ends processing before any delivery.
  if (body.projectWebsite !== undefined &&
      (typeof body.projectWebsite !== "string" || body.projectWebsite.trim() !== "")) {
    console.info("Consultation form filtered by bot trap");
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const { name, email, phone = "", message } = body;
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !email.trim() ||
      typeof message !== "string" || !message.trim() || typeof phone !== "string") {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }
  if (name.length > 200 || email.length > 254 || phone.length > 100 || message.length > 10000) {
    return NextResponse.json({ error: "Please shorten your form entry and try again." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || /[\r\n\u0000-\u001f]/.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  if (needsProjectClarification(message)) {
    console.info("Consultation form requested project clarification");
    return NextResponse.json({
      error: "Please add your ZIP code to Project Location or tell us a little more about the work in Project Details.",
    }, { status: 422 });
  }

  if (body.submissionId !== undefined && (typeof body.submissionId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.submissionId))) {
    return NextResponse.json({ error: 'Please submit a valid form.' }, { status: 400 });
  }
  const smsConsent = parseWebsiteSmsConsent(body.smsConsent, phone);
  if (body.smsConsent?.optedIn === true && !phone.trim()) {
    return NextResponse.json({ error: "Please enter your mobile number or uncheck the optional texting box." }, { status: 400 });
  }
  // Do not lose an otherwise valid lead if older or malformed consent metadata
  // cannot be verified. The absence of a server-generated consent record
  // means no permission to text.

  const reference = body.submissionId || randomUUID();
  const lead: ContactLead = { name: name.trim(), email: email.trim(), phone: phone.trim(), message: appendWebsiteSmsConsent(message.trim(), smsConsent), attribution: summarizeAttribution(body.attribution), ...(smsConsent ? { smsConsent } : {}) };
  const started = Date.now();
  const emailed = await sendNotification(lead, reference);

  function measureAcceptedLead() {
    if (lead.attribution.leadSource === "ChatGPT Ads") {
      after(() => reportChatGPTLead(req, reference));
    }
  }

  if (emailed) {
    after(async () => {
      // Retries reuse the same CRM identity, so a lost receipt cannot duplicate a lead.
      if (!await saveToCRM(lead, reference)) {
        await sendNotification(lead, reference, true);
      }
    });
    measureAcceptedLead();
    console.info("Contact accepted via email", { reference, durationMs: Date.now() - started });
    return NextResponse.json({ success: true }, { status: 200 });
  }

  // Email is normally the fast durable handoff. During an email outage, wait for
  // a confirmed CRM save instead of claiming receipt or losing the lead.
  if (await saveToCRM(lead, reference)) {
    after(async () => { await sendNotification(lead, reference); });
    measureAcceptedLead();
    console.info("Contact accepted via CRM fallback", { reference, durationMs: Date.now() - started });
    return NextResponse.json({ success: true }, { status: 200 });
  }

  return NextResponse.json(
    { error: "We couldn’t confirm your request. Please try again or call (314) 818-0815." },
    { status: 503 }
  );
}
