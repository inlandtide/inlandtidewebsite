const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function load(path, dependencies = {}, globals = {}) {
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  vm.runInNewContext(code, { exports, require: id => dependencies[id] ?? require(id), URL, URLSearchParams, console: {info(){},error(){}}, ...globals });
  return exports;
}
const core = load('app/lib/lead-attribution.ts');
const smsConsent = load('app/lib/sms-consent.ts');
const valid = {name:'Test <Lead>',email:'test@example.com',phone:'+13145550100',message:'<b>Example inquiry</b>'};
const deferred = () => { let resolve; const promise = new Promise(r=>{resolve=r}); return {promise,resolve}; };
function setup({email = async()=>true, crm = async()=>true, measure = async()=>{}} = {}) {
  const pending = [], calls = [];
  const route = load('app/api/contact/route.ts', {
    '../../lib/chatgpt-conversion':{reportChatGPTLead:measure},
    '../../lib/lead-attribution':core,
    '../../lib/sms-consent':smsConsent,
    '../../lib/contact-delivery':{
      sendNotification: async(...args)=>{calls.push(['email',...args]);return email(...args)},
      saveToCRM: async(...args)=>{calls.push(['crm',...args]);return crm(...args)},
    },
    'next/server':{after:fn=>pending.push(fn),NextResponse:{json:(body,init)=>({body,...init})}},
  });
  return {...route,pending,calls,submit:(body=valid)=>route.POST({json:async()=>body})};
}

test('Only confirmed ChatGPT Ads leads schedule measurement, also during email fallback', async()=>{
  const calls = [];
  const reference = '94e570c5-6410-4522-9e31-ac80940b4a90';
  for (const [query, email, crm, trap, expected] of [
    ['chatgpt&utm_medium=cpc', true, true, '', 1],
    ['chatgpt&utm_medium=cpc', false, true, '', 1],
    ['chatgpt&utm_medium=cpc', false, false, '', 0],
    ['chatgpt&utm_medium=cpc', true, true, 'spam', 0],
    ['chatgpt.com&utm_medium=organic', true, true, '', 0],
    ['google&utm_medium=cpc', true, true, '', 0],
    ['facebook&utm_medium=paid_social', true, true, '', 0],
  ]) {
    const app = setup({email:async()=>email,crm:async()=>crm,measure:async(_,ref)=>calls.push(ref)});
    const touch = core.captureTouch('https://mouldingstl.com/?utm_source='+query, '');
    await app.submit({...valid, submissionId:reference, attribution:core.advanceAttribution(null,touch), projectWebsite:trap});
    assert.equal(calls.length,0);
    for (const work of app.pending) await work();
    assert.deepEqual(calls.splice(0),expected?[reference]:[]);
  }
});

test('A filled consultation trap produces no email, CRM delivery or deferred work', async()=>{
  for (const value of ['https://example.invalid', true, null]) {
    const app = setup();
    const response = await app.submit({...valid, projectWebsite:value});
    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(app.calls.length, 0);
    assert.equal(app.pending.length, 0);
  }
});

test('Empty consultation trap still delivers a real inquiry', async()=>{
  const app = setup();
  assert.equal((await app.submit({...valid, projectWebsite:''})).status, 200);
  for (const work of app.pending) await work();
  assert.deepEqual(app.calls.map(call=>call[0]), ['email', 'crm']);
});

test('Unclear one-word details request clarification with a missing or one-word location', async()=>{
  const app = setup();
  for (const message of [
    'Project details:\ntsst',
    'Project type: Not sure yet\n\nProject details:\ntsst',
    'Project location: Clayton\n\nProject details:\ntsst',
    'Project type: Luxury & Decorative Moulding\n\nProject location: cuppedia\n\nProject details:\nclementia',
  ]) {
    const result = await app.submit({...valid, projectWebsite:'', message});
    assert.equal(result.status, 422);
    assert.match(result.body.error, /ZIP code/);
  }
  assert.equal(app.pending.length, 0);
  assert.equal(app.calls.length, 0);
});

test('A ZIP, a clear short scope, a longer description and optional ad-page details still deliver', async()=>{
  for (const message of [
    'Project location: Clayton 63105\n\nProject details:\nInterior',
    'Project location: Clayton\n\nProject details:\nWainscoting.',
    'Project location: Clayton\n\nProject details:\nkitchen project',
    'Project details:\nkitchen project',
    'Project details:\nWainscoting',
    'Project location: Clayton\n\nProject details:\nInterior\nWe would like crown in the living room.',
    'Project type: Picture Frame Moulding\n\nProject location: Clayton',
  ]) {
    const app = setup();
    assert.equal((await app.submit({...valid, message})).status, 200);
    for (const work of app.pending) await work();
    assert.deepEqual(app.calls.map(call=>call[0]), ['email', 'crm']);
  }
});

test('Success waits for email acceptance, then returns before any CRM work', async()=>{
  const email = deferred(), crm = deferred();
  const app = setup({email:()=>email.promise,crm:()=>crm.promise});
  let returned = false;
  const request = app.submit().then(r=>{returned=true;return r});
  await new Promise(r=>setImmediate(r));
  assert.equal(returned,false);
  assert.deepEqual(app.calls.map(x=>x[0]),['email']);
  email.resolve(true);
  const response = await request;
  assert.equal(response.status,200);
  assert.equal(response.body.success,true);
  assert.deepEqual(app.calls.map(x=>x[0]),['email']);
  assert.equal(app.pending.length,1);
  const background = app.pending[0]();
  assert.deepEqual(app.calls.map(x=>x[0]),['email','crm']);
  crm.resolve(true);
  await background;
  assert.equal(app.calls.length,2);
});

test('A missing crm receipt alerts the team without undoing success or blindly appending twice', async()=>{
  const app = setup({crm:async()=>false});
  assert.equal((await app.submit()).status,200);
  await app.pending[0]();
  assert.deepEqual(app.calls.map(x=>x[0]),['email','crm','email']);
  assert.equal(app.calls[2][3],true);
  assert.equal(app.calls[0][2],app.calls[2][2]);
});

test('An email outage waits for a confirmed CRM fallback and retries notification with the same reference', async()=>{
  const crm = deferred();
  const app = setup({email:async()=>false,crm:()=>crm.promise});
  let returned = false;
  const request=app.submit().then(r=>{returned=true;return r});
  await new Promise(r=>setImmediate(r));
  assert.equal(returned,false);
  crm.resolve(true);
  assert.equal((await request).status,200);
  await app.pending[0]();
  assert.deepEqual(app.calls.map(x=>x[0]),['email','crm','email']);
  assert.equal(app.calls[0][2],app.calls[2][2]);
});

test('Never report success when both delivery destinations fail', async()=>{
  const app=setup({email:async()=>false,crm:async()=>false});
  const response=await app.submit();
  assert.equal(response.status,503);
  assert.equal(response.body.success,undefined);
  assert.equal(app.pending.length,0);
  assert.ok(response.body.error.includes('(314) 818-0815'));
});

test('Invalid JSON, wrong types, blank or oversize values never send a lead', async()=>{
  const app=setup();
  for(const body of [null,[],{}, {...valid,name:' '},{...valid,email:'invalid'},{...valid,phone:{}},{...valid,message:'a'.repeat(10001)}]) {
    assert.equal((await app.submit(body)).status,400);
  }
  assert.equal((await app.POST({json:async()=>{throw Error('bad JSON')}})).status,400);
  assert.equal(app.calls.length,0);
});

function deliveryWith(fetch, env={RESEND_API:'test',CRM_INGEST_SECRET:'mock-crm-key'}) {
  const timeouts=[];
  const delivery=load('app/lib/contact-delivery.ts', {'./lead-attribution':core}, {
    fetch,process:{env},AbortSignal:{timeout:ms=>{timeouts.push(ms);return AbortSignal.timeout(ms)}},
  });
  return {...delivery,timeouts};
}
const lead={...valid,attribution:core.summarizeAttribution(null)};
test('Resend request preserves recipients/reply-to, escapes lead fields and separates alert idempotency', async()=>{
  const sent=[];
  const d=deliveryWith(async(url,init)=>{sent.push({url,...init});return {ok:true,status:200,json:async()=>({id:'receipt'})}});
  assert.equal(await d.sendNotification(lead,'ref1'),true);
  assert.equal(await d.sendNotification(lead,'ref1'),true);
  assert.equal(await d.sendNotification(lead,'ref1',true),true);
  const payload=JSON.parse(sent[0].body);
  assert.deepEqual(payload.to,['tim@inlandtide.com','ryan@inlandtide.com']);
  assert.equal(payload.reply_to,valid.email);
  assert.ok(payload.html.includes('&lt;b&gt;Example inquiry&lt;/b&gt;'));
  assert.ok(payload.html.includes('Reference: ref1'));
  assert.equal(sent[0].headers['Idempotency-Key'],sent[1].headers['Idempotency-Key']);
  assert.notEqual(sent[0].headers['Idempotency-Key'],sent[2].headers['Idempotency-Key']);
  assert.deepEqual(d.timeouts,[10000,10000,10000]);
});

test('Direct CRM delivery keeps a stable ID and requires an explicit committed receipt',async()=>{
  let sent;
  const d=deliveryWith(async(url,init)=>{sent={url,...init};return {ok:true,status:200,json:async()=>({status:'success',integration:'crm_intake_v1',id:'crm-record'})}});
  assert.equal(await d.saveToCRM(lead,'ref'),true);
  assert.equal(sent.url,'https://crm.ckcwoodworks.com/api/intake/website_msl');
  assert.equal(sent.headers['x-crm-key'],'mock-crm-key');
  const payload=JSON.parse(sent.body);
  assert.equal(payload.externalId,'ref');assert.equal(payload.name,valid.name);
  assert.equal(payload.sourceLabel,'Direct / unknown');assert.deepEqual(d.timeouts,[8000]);
});

test('A lost CRM acknowledgement retries the exact same ID/content; permanent errors stop immediately',async()=>{
  const sent=[];
  const d=deliveryWith(async(url,init)=>{sent.push(init);if(sent.length===1)throw Error('response lost');return {ok:true,status:200,json:async()=>({status:'success',integration:'crm_intake_v1',id:'saved-once'})}});
  assert.equal(await d.saveToCRM(lead,'ref'),true);
  assert.equal(sent.length,2);assert.equal(sent[0].body,sent[1].body);
  let calls=0;const bad=deliveryWith(async()=>{calls++;return {ok:false,status:401,json:async()=>({})}});
  assert.equal(await bad.saveToCRM(lead,'ref'),false);assert.equal(calls,1);
});

test('Missing config, rejected receipts, malformed bodies and timeouts are safe failures', async()=>{
  const noConfig=deliveryWith(async()=>{throw Error('must not fetch')},{});
  assert.equal(await noConfig.sendNotification(lead,'ref'),false);
  assert.equal(await noConfig.saveToCRM(lead,'ref'),false);
  for (const fetch of [
    async()=>{throw Error('AbortError')},
    async()=>({ok:false,status:500,json:async()=>({id:'not-accepted',status:'success'})}),
    async()=>({ok:true,status:200,json:async()=>{throw Error('HTML login response')}}),
    async()=>({ok:true,status:200,json:async()=>({})}),
  ]) {
    const d=deliveryWith(fetch);
    assert.equal(await d.sendNotification(lead,'ref'),false);
    assert.equal(await d.saveToCRM(lead,'ref'),false);
  }
});
test('Profile-aware mail accepts a durable CRM receipt with full inquiry, without a second send', async()=>{
 const sent=[];const d=deliveryWith(async(url,init)=>{sent.push({url,...init});return {ok:true,status:200,json:async()=>({accepted:true,integration:'crm_notification_preferences_v1'})}}, {RESEND_API:'test',CRM_INGEST_SECRET:'mock-crm-key',CRM_NOTIFICATION_PREFERENCES:'true'});
 assert.equal(await d.sendNotification(lead,'profile-ref'),true);assert.equal(sent.length,1);
 assert.ok(sent[0].url.endsWith('/notify'));assert.equal(sent[0].headers['x-crm-key'],'mock-crm-key');
 const body=JSON.parse(sent[0].body);assert.equal(body.lead.message,lead.message);assert.equal(body.mail.reply_to,lead.email);assert.equal(body.lead.externalId,'profile-ref');
});
test('Emergency mail after a lost broker receipt keeps per-recipient payload and provider identities stable',async()=>{
 const sent=[];const d=deliveryWith(async(url,init)=>{sent.push({url,...init});if(url.endsWith('/notify'))throw Error('lost acknowledgement');return {ok:true,status:200,json:async()=>({id:'receipt'})}}, {RESEND_API:'test',CRM_INGEST_SECRET:'mock-crm-key',CRM_NOTIFICATION_PREFERENCES:'true'});
 assert.equal(await d.sendNotification(lead,'same-ref'),true);assert.equal(await d.sendNotification(lead,'same-ref'),true);
 const mail=sent.filter(s=>s.url.includes('api.resend.com'));assert.equal(mail.length,4);
 assert.equal(mail[0].body,mail[2].body);assert.equal(mail[0].headers['Idempotency-Key'],mail[2].headers['Idempotency-Key']);assert.notEqual(mail[0].headers['Idempotency-Key'],mail[1].headers['Idempotency-Key']);
 const broker=JSON.parse(sent[0].body);for(const m of mail){const p=JSON.parse(m.body);assert.equal(p.to.length,1);assert.deepEqual(p,{...broker.mail,to:p.to,text:broker.mail.text||lead.message});assert.match(m.headers['Idempotency-Key'],/^ckc-crm-[a-f0-9]{64}$/);}
});
test('A broker identity conflict never falls back to a changed email; unconfirmed emergency delivery fails',async()=>{
 for(const status of [409,503]){
 let direct=0;const d=deliveryWith(async(url)=>{if(url.endsWith('/notify'))return{ok:false,status,json:async()=>({})};direct++;return{ok:false,status:500,json:async()=>({})}}, {RESEND_API:'test',CRM_INGEST_SECRET:'mock-crm-key',CRM_NOTIFICATION_PREFERENCES:'true'});
 assert.equal(await d.sendNotification(lead,'ref'),false);assert.equal(direct,status===409?0:2);
 }
});

test('Website SMS checkbox is optional and preserves consent evidence and attribution on the CRM and email handoff', async()=>{
  for (const optedIn of [true,false]) {
    const app=setup();
    const submittedAt=new Date().toISOString();
    const consent={optedIn,submittedAt,disclosureVersion:smsConsent.smsConsentVersion};
    const touch=core.captureTouch('https://mouldingstl.com/?utm_source=google&utm_medium=cpc','');
    const attribution=core.advanceAttribution(null,touch);
    const result=await app.submit({...valid,phone: optedIn ? valid.phone : '',smsConsent:consent,attribution});
    assert.equal(result.status,200);
    for(const work of app.pending) await work();
    assert.deepEqual(app.calls.map(call=>call[0]),['email','crm']);
    for(const call of app.calls){
      assert.ok(call[1].message.startsWith(valid.message));
      assert.ok(call[1].message.includes('Choice: '+(optedIn?'YES (checked)':'NO (unchecked)')));
      assert.ok(call[1].message.includes(submittedAt));
      assert.ok(call[1].message.includes(smsConsent.smsConsentVersion));
      assert.equal(call[1].attribution.leadSource,core.summarizeAttribution(attribution).leadSource);
    }
  }
});
test('A checked SMS consent box requires a number; malformed or legacy consent does not create affirmative permission or lose a valid inquiry',async()=>{
  const consent={optedIn:true,submittedAt:new Date().toISOString(),disclosureVersion:smsConsent.smsConsentVersion};
  const missing=setup();
  assert.equal((await missing.submit({...valid,phone:' ',smsConsent:consent})).status,400);
  assert.equal(missing.calls.length,0);
  for (const value of [undefined,{...consent,optedIn:'true'},{...consent,disclosureVersion:'wrong'}, {...consent,submittedAt:'invalid'}]) {
    const app=setup();
    assert.equal((await app.submit({...valid,smsConsent:value})).status,200);
    assert.equal(app.calls[0][1].message,valid.message);
  }
});
test('Identical consent metadata yields stable content for retries',()=>{
  const value={optedIn:true,submittedAt:new Date().toISOString(),disclosureVersion:smsConsent.smsConsentVersion};
  const one=smsConsent.parseWebsiteSmsConsent(value,valid.phone);
  const two=smsConsent.parseWebsiteSmsConsent(value,valid.phone);
  assert.equal(smsConsent.appendWebsiteSmsConsent(valid.message,one),smsConsent.appendWebsiteSmsConsent(valid.message,two));
});
