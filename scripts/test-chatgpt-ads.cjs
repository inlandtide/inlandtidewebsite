const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const host = 'https://mouldingstl.com';
const token = 'gAAAAAbSynthetic_Click_Reference-Example==';
const paid = '?utm_source=chatgpt&utm_medium=cpc&oppref=' + encodeURIComponent(token);
function load(file, scope) {
  const exports = {};
  const source = fs.readFileSync('app/lib/'+file+'.ts','utf8');
  const compiled = ts.transpileModule(source, {compilerOptions:{
    module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2020
  }});
  vm.runInNewContext(compiled.outputText, {exports,URL,URLSearchParams,AbortSignal,...scope});
  return exports;
}
function land(query, navigator={}, origin=host) {
  const document = {};
  const mod = load('chatgpt-click',{document,navigator,window:{location:new URL(origin+'/'+query)}});
  mod.rememberChatGPTClick();
  return document.cookie;
}
test('Only a tagged ChatGPT ad click stores the unmodified, encoded ID on the real site',()=>{
  for (const domain of [host,'https://www.mouldingstl.com']) {
    assert.equal(land(paid,{},domain),'__Secure-msl-chatgpt='+encodeURIComponent(token)+'; Max-Age=2592000; Secure; SameSite=Lax; Path=/api/contact');
  }
  for (const origin of ['http://mouldingstl.com','https://mouldingstl.com.example.org','https://preview.vercel.app']) {
    assert.equal(land(paid,{},origin),undefined);
  }
  assert.equal(land(''),undefined);
  assert.equal(land('?utm_source=chatgpt.com&utm_medium=organic'),undefined);
  assert.equal(land('?oppref='+token),undefined);
  for (const q of [paid+'&oppref=abc',paid.split('oppref=')[0],paid.replace(encodeURIComponent(token),'test%40example.com')]) {
    assert.match(land(q),/Max-Age=0/);
  }
  for (const privacy of [{globalPrivacyControl:true},{doNotTrack:'1'}]) {
    assert.match(land(paid,privacy),/Max-Age=0/);
  }
});

async function measure({origin=host, env='production', key='mock', ref=token, headers={}, fail=false}={}) {
  const calls = [], logs = [];
  const click = load('chatgpt-click',{});
  const log = (...a)=>logs.push(a);
  const api = load('chatgpt-conversion',{
    require: name=>{assert.equal(name,'./chatgpt-click');return click},
    console:{info:log,error:log}, process:{env:{VERCEL_ENV:env,CHATGPT_ADS_CONVERSION_KEY:key}},
    fetch:async(url,options)=>{calls.push({url,options});if(fail)throw Error(token);return {ok:true,status:200}},
  });
  await api.reportChatGPTLead({
    nextUrl:new URL(origin+'/api/contact'),headers:{get:name=>headers[name]},
    cookies:{get:name=>name===click.clickCookie && ref ? {value:ref} : undefined},
  },'mock-submission-reference');
  assert.ok(!JSON.stringify(logs).includes(token));
  return calls;
}
test('Conversion delivery ignores preview traffic, missing click IDs, missing keys and privacy opt-outs',async()=>{
  for (const options of [{env:'preview'},{origin:'https://example.com'},{key:''},{ref:''},
    {ref:'a visitor email@example.com'},{headers:{'sec-gpc':'1'}},{headers:{dnt:'1'}}]) {
    assert.equal((await measure(options)).length,0);
  }
});
test('Only non-contact conversion fields reach the API and failures stay isolated',async()=>{
  for(const fail of [false,true]) {
    const calls=await measure({headers:{referer:host+'/lp/picture-frame-moulding?email=visitor@example.com'},fail});
    assert.equal(calls.length,1);
    const {url,options}=calls[0];
    assert.equal(new URL(url).origin,'https://bzr.openai.com');
    assert.equal(options.headers.Authorization,'Bearer mock');
    assert.equal(options.redirect,'error');
    const body=JSON.parse(options.body);
    const timestamp_ms=body.events[0].timestamp_ms;
    assert.ok(Math.abs(Date.now()-timestamp_ms)<10000);
    assert.deepEqual(body,{events:[{
      id:'mock-submission-reference',type:'lead_created',timestamp_ms,action_source:'web',
      source_url:host+'/lp/picture-frame-moulding',oppref:token,opt_out:true,data:{type:'customer_action'},
    }]});
  }
});
