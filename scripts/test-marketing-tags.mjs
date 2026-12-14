import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import ts from "typescript";

// Execute the exact inline snippets in a simulated browser. The stubs record
// script insertions without connecting to either provider or sending events.
const tags = {};
runInNewContext(ts.transpileModule(readFileSync("app/lib/analytics-tags.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, { exports: tags });

function render(hostname, repeat = false) {
  const requests = [];
  const clicks = [];
  const record = (node) => requests.push(node.src);
  const window = { location: { hostname, pathname: "/" } };
  const document = {
    addEventListener: (type, callback, options) => {
      assert.equal(type, "click");
      assert.equal(options.capture, true);
      assert.equal(options.passive, true);
      clicks.push(callback);
    },
    createElement: (tag) => { assert.equal(tag, "script"); return {}; },
    getElementsByTagName: () => [{ parentNode: { insertBefore: record } }],
    head: { appendChild: record },
  };
  for (const script of [tags.metaPixelScript, tags.googleAnalyticsScript]) {
    runInNewContext(script, { window, document });
  }
  if (repeat) runInNewContext(tags.googleAnalyticsScript, { window, document });
  return { requests, window, clicks };
}

test("production installs the same Meta and Google tags once with working lead queues", () => {
  for (const host of ["mouldingstl.com", "www.mouldingstl.com"]) {
    const { requests, window } = render(host);
    assert.deepEqual(requests, [
      "https://connect.facebook.net/en_US/fbevents.js",
      "https://www.googletagmanager.com/gtag/js?id=G-FWKJVE2EMS",
    ]);
    assert.deepEqual([...window.fbq.queue[0]], ["init", "3892771434365667"]);
    assert.deepEqual([...window.fbq.queue[1]], ["track", "PageView"]);
    assert.deepEqual([...window.dataLayer[1]], ["config", "G-FWKJVE2EMS"]);
    window.fbq("track", "Lead");
    window.gtag("event", "generate_lead");
    assert.equal(window.fbq.queue.length, 3);
    assert.equal(window.dataLayer.length, 3);
    assert.deepEqual([...window.fbq.queue[2]], ["track", "Lead"]);
    assert.deepEqual([...window.dataLayer[2]], ["event", "generate_lead"]);
  }
});

test("preview, development and unrelated domains load neither provider", () => {
  for (const host of ["localhost", "127.0.0.1", "inlandtidewebsite.vercel.app", "preview.vercel.app",
    "manus.im", "mouldingstl.com.example.org", "preview.mouldingstl.com", ""]) {
    const { requests, window, clicks } = render(host);
    assert.deepEqual(requests, [], host);
    assert.equal(clicks.length, 0);
    assert.equal(window.fbq, undefined);
    assert.equal(window.gtag, undefined);
    assert.equal(window.dataLayer, undefined);
  }
});

function tap(href, isTrusted = true) {
  const link = { getAttribute: (attr) => attr === "href" ? href : null };
  return { isTrusted, target: { closest: (selector) => selector === "a[href]" ? link : null } };
}

test("phone and consultation taps send only fixed event names, once, with no lead conversions", () => {
  const { clicks, window, requests } = render("mouldingstl.com", true);
  assert.equal(clicks.length, 1);
  assert.equal(requests.length, 2);
  const [click] = clicks;
  click(tap("/contact"));
  window.location.pathname = "/lp/picture-frame-moulding";
  click(tap("#request-consultation"));
  click(tap("tel:+13148180815"));
  assert.deepEqual(Array.from(window.dataLayer, (args) => [...args]).slice(2), [
    ["event", "consultation_link_click"],
    ["event", "consultation_link_click"],
    ["event", "phone_link_click"],
  ]);
  assert.equal(window.fbq.queue.length, 2);
});

test("unrelated, internal, untrusted and non-link clicks do not count, and a blocked tag cannot break navigation", () => {
  const { clicks: [click], window } = render("www.mouldingstl.com");
  for (const href of ["/gallery", "tel:+10000000000", "mailto:test@example.com", "/contact?private=1", "https://elsewhere.example/contact"]) {
    click(tap(href));
  }
  click(tap("/contact", false));
  click({ isTrusted: true, target: {} });
  for (const path of ["/privacy-policy", "/seo-dashboard"]) {
    window.location.pathname = path;
    click(tap("tel:+13148180815"));
  }
  assert.equal(window.dataLayer.length, 2);
  window.location.pathname = "/";
  window.gtag = () => { throw new Error("tag blocked"); };
  assert.doesNotThrow(() => click(tap("/contact")));
  window.gtag = undefined;
  assert.doesNotThrow(() => click(tap("tel:+13148180815")));
});
