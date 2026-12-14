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

function render(hostname) {
  const requests = [];
  const record = (node) => requests.push(node.src);
  const window = { location: { hostname } };
  const document = {
    createElement: (tag) => { assert.equal(tag, "script"); return {}; },
    getElementsByTagName: () => [{ parentNode: { insertBefore: record } }],
    head: { appendChild: record },
  };
  for (const script of [tags.metaPixelScript, tags.googleAnalyticsScript]) {
    runInNewContext(script, { window, document });
  }
  return { requests, window };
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
    const { requests, window } = render(host);
    assert.deepEqual(requests, [], host);
    assert.equal(window.fbq, undefined);
    assert.equal(window.gtag, undefined);
    assert.equal(window.dataLayer, undefined);
  }
});
