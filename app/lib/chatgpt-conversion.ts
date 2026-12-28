import type { NextRequest } from "next/server";
import { clickCookie, isClickRef } from "./chatgpt-click";

const endpoint = "https://bzr.openai.com/v1/events?pid=WfeQDSFuhQSuLThEvGEWnW";
const formPaths = ["/", "/contact", "/lp/picture-frame-moulding"];

// Called after acceptance only. Never pass the lead, request URL, contact fields
// or browser headers to the vendor. The shared submission ID deduplicates retries.
export async function reportChatGPTLead(req: NextRequest, reference: string) {
  try {
    const key = process.env.CHATGPT_ADS_CONVERSION_KEY;
    if (!key || process.env.VERCEL_ENV !== "production" ||
        !["mouldingstl.com", "www.mouldingstl.com"].includes(req.nextUrl.hostname) ||
        req.headers.get("sec-gpc") === "1" || req.headers.get("dnt") === "1") return;
    const oppref = req.cookies.get(clickCookie)?.value;
    if (!isClickRef(oppref)) return;
    const referrer = req.headers.get("referer");
    const source = referrer ? new URL(referrer) : null;
    const path = source?.origin === req.nextUrl.origin && formPaths.includes(source.pathname)
      ? source.pathname : "/";
    const body = JSON.stringify({ events: [{
      id: reference, type: "lead_created", timestamp_ms: Date.now(), action_source: "web",
      source_url: "https://mouldingstl.com" + path, oppref, opt_out: true,
      data: { type: "customer_action" },
    }] });
    const response = await fetch(endpoint, {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(4000),
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body,
    });
    if (response.ok) console.info("ChatGPT Ads accepted consultation event");
    else console.error("ChatGPT Ads declined consultation event", { status: response.status });
  } catch {
    console.error("ChatGPT Ads measurement unavailable");
  }
}
