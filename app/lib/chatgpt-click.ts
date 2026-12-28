// Keep the actual click token separate from the lead record and all notification emails.
export const clickCookie = "__Secure-msl-chatgpt";
const cookieOptions = "; Secure; SameSite=Lax; Path=/api/contact";

export function isClickRef(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_+./=-]{12,2048}$/.test(value);
}

export function rememberChatGPTClick() {
  const { hostname, protocol, search } = window.location;
  if (protocol !== "https:" || !["mouldingstl.com", "www.mouldingstl.com"].includes(hostname)) return;
  const params = new URLSearchParams(search);
  const denied = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl ||
    navigator.doNotTrack === "1";
  const refs = params.getAll("oppref");
  const paid = params.get("utm_source") === "chatgpt" && params.get("utm_medium") === "cpc";
  if (denied || (paid && (refs.length !== 1 || !isClickRef(refs[0])))) {
    document.cookie = clickCookie + "=; Max-Age=0" + cookieOptions;
  } else if (paid && refs.length === 1 && isClickRef(refs[0])) {
    document.cookie = clickCookie + "=" + encodeURIComponent(refs[0]) + "; Max-Age=2592000" + cookieOptions;
  }
}
