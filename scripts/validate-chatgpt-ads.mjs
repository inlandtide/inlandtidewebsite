// Server-side, opt-in smoke test for the conversion credential. This endpoint
// supports validate_only so no conversion, lead, CRM entry or email is created.
import { randomUUID } from "node:crypto";

const key = process.env.CHATGPT_ADS_CONVERSION_KEY;
if (!key) throw new Error("ChatGPT Ads validation requires the production conversion key.");
const response = await fetch("https://bzr.openai.com/v1/events?pid=WfeQDSFuhQSuLThEvGEWnW", {
  method: "POST", redirect: "error", signal: AbortSignal.timeout(8000),
  headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
  body: JSON.stringify({
    validate_only: true,
    events: [{
      id: randomUUID(), type: "lead_created", timestamp_ms: Date.now(),
      source_url: "https://mouldingstl.com/lp/picture-frame-moulding", action_source: "web",
      opt_out: true, data: { type: "customer_action" },
    }],
  }),
});
if (!response.ok) throw new Error("ChatGPT Ads validation failed with HTTP " + response.status);
const result = await response.json().catch(() => ({}));
if (result.error || result.errors?.length || result.success === false || result.invalid_count > 0) {
  throw new Error("ChatGPT Ads rejected the validation payload.");
}
console.info("ChatGPT Ads lead_created validation passed (validate_only) HTTP " + response.status);
