import test from'node:test';import assert from'node:assert/strict';import{mkdtemp,rm}from'node:fs/promises';import{tmpdir}from'node:os';import{join}from'node:path';
import{handleEnquiry}from'./enquiry-worker.mjs';import{PreviewBucket}from'./enquiry-preview.mjs';
const base='https://www.dockio.in',owner={'oai-authenticated-user-id':'test-owner','oai-authenticated-user-email':'owner@example.test'};
const valid={intent:'Request a team proposal',name:'Test Buyer',email:'buyer@example.test',company:'Synthetic QA Company',requesterRole:'Technology lead',specialistRole:'AI engineer',seniority:'Senior',teamSize:'2',location:'Mumbai, India',arrangement:'Hybrid',duration:'6 months',startDate:'2026-12-01',environment:'Client approved environment',procurement:'Exploring options',message:'Synthetic test of the enquiry submission and access boundary.',consent:'yes',website:''};
async function context(t){const dir=await mkdtemp(join(tmpdir(),'dockio-test-'));t.after(()=>rm(dir,{recursive:true,force:true}));return{BUCKET:new PreviewBucket(dir),INBOX_OWNER_EMAIL:'owner@example.test'};}
function post(changes={},id=crypto.randomUUID(),file){const f=new FormData();for(const[k,v]of Object.entries({...valid,...changes,requestId:id}))f.set(k,v);if(file)f.set('document',file,file.name||'brief.pdf');return new Request(base+'/api/enquiries',{method:'POST',body:f,headers:{Origin:base,'CF-Connecting-IP':'192.0.2.1'}});}
test('capture persists complete requirement and PDF; retry is idempotent; owner can download and delete',async t=>{const env=await context(t),id=crypto.randomUUID(),file=new File(['%PDF-1.4\n synthetic test'], 'brief.pdf',{type:'application/pdf'});let r=await handleEnquiry(post({},id,file),env);assert.equal(r.status,201);assert.match((await r.json()).reference,/^DK-/);r=await handleEnquiry(post({},id,file),env);assert.equal(r.status,200);assert.equal((await env.BUCKET.list({prefix:'enquiries/'})).objects.length,1);const saved=await(await env.BUCKET.get(`enquiries/${id}.json`)).json();assert.equal(saved.data.teamSize,2);assert.equal(saved.document.name,'brief.pdf');r=await handleEnquiry(new Request(base+`/admin/enquiries/${id}/document`,{headers:owner}),env);assert.equal(r.status,200);assert.match(r.headers.get('content-disposition'),/^attachment/);assert.equal(await r.text(),'%PDF-1.4\n synthetic test');r=await handleEnquiry(new Request(base+`/admin/enquiries/${id}?action=delete`,{method:'POST',headers:{...owner,Origin:'https://attacker.example'}}),env);assert.equal(r.status,403);r=await handleEnquiry(new Request(base+`/admin/enquiries/${id}?action=delete`,{method:'POST',headers:{...owner,Origin:base}}),env);assert.equal(r.status,303);assert.equal(await env.BUCKET.get(`enquiries/${id}.json`),null);});
test('anonymous and other signed-in accounts cannot list, read or download enquiries',async t=>{const env=await context(t),id=crypto.randomUUID();await handleEnquiry(post({},id),env);for(const path of ['/admin/enquiries',`/admin/enquiries/${id}`,`/admin/enquiries/${id}/document`]){for(const[h,status]of [[{},401],[{...owner,'oai-authenticated-user-email':'other@example.test'},403]]){const r=await handleEnquiry(new Request(base+path,{headers:h}),env);assert.equal(r.status,status);assert.doesNotMatch(await r.text(),/Synthetic QA Company|buyer@example/);assert.equal(r.headers.get('cache-control'),'no-store');}}});
test('reject invalid data, oversized and fake PDFs before saving',async t=>{const env=await context(t);for(const fields of [{email:'invalid'},{consent:''},{teamSize:'0'},{message:'short'},{website:'spam'},{startDate:'2026-02-30'},{intent:'unknown'}])assert.equal((await handleEnquiry(post(fields),env)).status,400);for(const file of[new File(['not a PDF'],'brief.pdf'),new File(['%PDF-'+'.'.repeat(5*1024*1024)],'large.pdf')])assert.equal((await handleEnquiry(post({},undefined,file),env)).status,400);assert.equal((await env.BUCKET.list({prefix:'enquiries/'})).objects.length,0);const oversized=new Request(base+'/api/enquiries',{method:'POST',headers:{'Content-Type':'multipart/form-data; boundary=test','Content-Length':String(7*1024*1024)},body:'x'});assert.equal((await handleEnquiry(oversized,env)).status,413);});
test('escape stored text, reject changed retries and enforce rate limiting',async t=>{const env=await context(t),id=crypto.randomUUID();await handleEnquiry(post({company:'<img src=x onerror=alert(1)>'},id),env);let r=await handleEnquiry(new Request(base+`/admin/enquiries/${id}`,{headers:owner}),env);const html=await r.text();assert.match(html,/&lt;img/);assert.doesNotMatch(html,/<img src=x/);assert.equal((await handleEnquiry(post({},id),env)).status,409);for(let i=0;i<4;i++)assert.equal((await handleEnquiry(post(),env)).status,201);assert.equal((await handleEnquiry(post(),env)).status,429);});
test('storage failure never reports successful capture; cross-origin allowlist is enforced',async t=>{const env=await context(t);env.BUCKET.put=async()=>{throw Error('Secret backend diagnostics');};const r=await handleEnquiry(post(),env);assert.equal(r.status,503);assert.doesNotMatch(await r.text(),/Secret backend/);const request=post();request.headers.set('Origin','https://attacker.example');assert.equal((await handleEnquiry(request,env)).status,403);const allowed=new Request(base+'/api/enquiries',{method:'OPTIONS',headers:{Origin:'https://sankalpmore.github.io'}});assert.equal((await handleEnquiry(allowed,env)).headers.get('access-control-allow-origin'),'https://sankalpmore.github.io');});
const discussionValid={formType:'discussion',name:'Test Product Manager',email:'pm@example.test',company:'Synthetic Discussion Company',intent:'AI implementation',message:'We need to connect approved product knowledge to our service workflow.',consent:'yes',website:''};
function discussionPost(changes={},id=crypto.randomUUID(),file){const form=new FormData();for(const[k,v]of Object.entries({...discussionValid,...changes,requestId:id}))form.set(k,v);if(file)form.set('document',file,file.name||'brief.pdf');return new Request(base+'/api/enquiries',{method:'POST',body:form,headers:{Origin:base,'CF-Connecting-IP':'192.0.2.2'}});}
test('short discussion accepts a business brief without team fields and offers an idempotent reference',async t=>{
 const env=await context(t),id=crypto.randomUUID();let response=await handleEnquiry(discussionPost({},id),env);assert.equal(response.status,201);const first=await response.json();assert.match(first.reference,/^DK-/);assert.equal(response.headers.get('cache-control'),'no-store');
 const saved=await(await env.BUCKET.get(`enquiries/${id}.json`)).json();assert.equal(saved.data.formType,'discussion');assert.equal(saved.data.intent,'AI implementation');assert.equal(saved.data.timeline,'');assert.equal(saved.data.requesterRole,'');assert.equal(saved.data.teamSize,undefined);assert.equal(saved.document,null);
 response=await handleEnquiry(discussionPost({},id),env);assert.equal(response.status,200);assert.equal((await response.json()).reference,first.reference);assert.equal((await env.BUCKET.list({prefix:'enquiries/'})).objects.length,1);
 response=await handleEnquiry(discussionPost({message:'A different business requirement changes this same submission.'},id),env);assert.equal(response.status,409);
});

test('specialist requests retain the selected role in both briefs and drop it for unrelated discussions',async t=>{
  for(const specialistRole of ['AI business analyst','AI product manager','AI product lead']){
    const env=await context(t);
    for(const request of [post({specialistRole}),discussionPost({intent:'Embedded AI teams',specialistRole})]){
      const id=(await request.clone().formData()).get('requestId');
      assert.equal((await handleEnquiry(request,env)).status,201);
      const saved=await(await env.BUCKET.get(`enquiries/${id}.json`)).json();
      assert.equal(saved.data.specialistRole,specialistRole);
    }
  }
  const env=await context(t),id=crypto.randomUUID();
  assert.equal((await handleEnquiry(discussionPost({intent:'Embedded AI teams',specialistRole:'Unknown'},undefined),env)).status,400);
  assert.equal((await handleEnquiry(discussionPost({intent:'AI strategy',specialistRole:'AI business analyst'},id),env)).status,201);
  const stored=await(await env.BUCKET.get(`enquiries/${id}.json`)).json();
  assert(!Object.hasOwn(stored.data,'specialistRole'));
});
test('short discussion preserves optional context and PDF; enquiry privacy applies to both form types',async t=>{
 const env=await context(t),id=crypto.randomUUID(),file=new File(['%PDF-1.4\n synthetic discussion brief'],'discussion.pdf',{type:'application/pdf'});
 const response=await handleEnquiry(discussionPost({requesterRole:'Delivery manager',timeline:'This quarter',industry:'Pharma & life sciences',location:'Mumbai',environment:'Approved enterprise platform',audience:'Product or delivery'},id,file),env);assert.equal(response.status,201);
 const saved=await(await env.BUCKET.get(`enquiries/${id}.json`)).json();assert.equal(saved.data.timeline,'This quarter');assert.equal(saved.data.industry,'Pharma & life sciences');assert.equal(saved.document.name,'discussion.pdf');
 for(const headers of [{},{...owner,'oai-authenticated-user-email':'other@example.test'}]){const r=await handleEnquiry(new Request(base+`/admin/enquiries/${id}`,{headers}),env);assert.ok([401,403].includes(r.status));assert.doesNotMatch(await r.text(),/Synthetic Discussion Company|pm@example/);}
 const ownerPage=await handleEnquiry(new Request(base+`/admin/enquiries/${id}`,{headers:owner}),env);const html=await ownerPage.text();assert.match(html,/<h1>Business enquiries<\/h1>/);assert.match(html,/This quarter/);assert.match(html,/Download PDF/);
});
test('short discussion rejects unsupported or malformed context before capture',async t=>{
 const env=await context(t);for(const change of [{intent:'Unsupported service'},{intent:''},{timeline:'Tomorrow at noon'},{industry:'Unknown industry'},{audience:'Administrator'},{environment:'x'.repeat(301)},{formType:'unknown'},{message:' '.repeat(40)},{email:'invalid'},{consent:''}])assert.equal((await handleEnquiry(discussionPost(change),env)).status,400);
 let request=discussionPost();let form=await request.formData();form.append('intent','RFI/RFP');request=new Request(base+'/api/enquiries',{method:'POST',body:form,headers:{Origin:base}});assert.equal((await handleEnquiry(request,env)).status,400);
 const fakeFile=new File(['not a PDF'],'brief.pdf');assert.equal((await handleEnquiry(discussionPost({},undefined,fakeFile),env)).status,400);assert.equal((await env.BUCKET.list({prefix:'enquiries/'})).objects.length,0);
});
test('legacy team and short discussion coexist without weakening team validation or preview disclosure',async t=>{
 const env=await context(t);assert.equal((await handleEnquiry(post({requesterRole:''}),env)).status,400);assert.equal((await handleEnquiry(post(),env)).status,201);
 env.PREVIEW_MODE=true;const response=await handleEnquiry(discussionPost({intent:'RFI/RFP'}),env);assert.equal(response.status,201);const body=await response.json();assert.match(body.reference,/^PREVIEW-/);assert.equal(body.preview,true);
 const entries=await env.BUCKET.list({prefix:'enquiries/'});assert.equal(entries.objects.length,2);
});

function projectPost(changes = {}, id = crypto.randomUUID(), file) {
 const form = new FormData();
 const fields = {formType:'project',email:'buyer@example.test',company:'Example Ltd',message:'Review one service queue against approved policy.',offer:'banking',landingPage:'/industries/financial-services/',referralSource:'Google search',consent:'yes',requestId:id,...changes};
 for (const [key,value] of Object.entries(fields)) form.set(key,value);
 if (file) form.set('document',file,file.name);
 return new Request(base+'/api/enquiries',{method:'POST',body:form,headers:{Origin:base}});
}
test('project briefs accept either workflow text or a sanitised PDF without staffing fields and retain referral context',async t=>{
 const env=await context(t), id=crypto.randomUUID();
 let response=await handleEnquiry(projectPost({},id),env);
 assert.equal(response.status,201);
 const receipt=await response.json();
 response=await handleEnquiry(projectPost({},id),env);
 assert.equal(response.status,200);assert.equal((await response.json()).reference,receipt.reference);
 const stored=await (await env.BUCKET.get('enquiries/'+id+'.json')).json();
 assert.equal(stored.data.intent,'Enterprise AI platform for banking');assert.equal(stored.data.landingPage,'/industries/financial-services/');assert.equal(stored.data.referralSource,'Google search');
 const pdf=new File(['%PDF-1.4\nTest brief'],'brief.pdf',{type:'application/pdf'});
 const pdfId=crypto.randomUUID();
 assert.equal((await handleEnquiry(projectPost({message:'',offer:'rfi'},pdfId,pdf),env)).status,201);
 assert.equal((await (await env.BUCKET.get('enquiries/'+pdfId+'.json')).json()).data.intent,'Project RFI / RFP');
 const portfolioId=crypto.randomUUID();
 assert.equal((await handleEnquiry(projectPost({offer:'portfolio'},portfolioId),env)).status,201);
 assert.equal((await (await env.BUCKET.get('enquiries/'+portfolioId+'.json')).json()).data.intent,'Portfolio and programme delivery');
});
test('project briefs require a valid description or PDF and reject invalid contact information and consent',async t=>{
 const env=await context(t);
 for(const patch of [{message:''},{message:'short'},{email:'invalid'},{company:''},{consent:''},{offer:'other fake'}]){
  assert.equal((await handleEnquiry(projectPost(patch),env)).status,400);
 }
 assert.equal((await handleEnquiry(projectPost({message:''},undefined,new File(['plain text'],'brief.pdf')),env)).status,400);
 const id=crypto.randomUUID();
 assert.equal((await handleEnquiry(projectPost({landingPage:'/contact/?email=person',referralSource:'custom'},id),env)).status,201);
 const entry=await (await env.BUCKET.get('enquiries/'+id+'.json')).json();
 assert.equal(entry.data.landingPage,'');assert.equal(entry.data.referralSource,'Direct / unknown');
});
