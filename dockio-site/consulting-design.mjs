import { industries } from './gsi-redesign.mjs';
import { coworkerExamples } from './service-case.mjs';
import { workPage, controlsPage } from './enterprise-coworkers.mjs';
import { addBusinessFunctions, button, figure, rows, textLink } from './business-functions.mjs';

const sectorExamples = {
  banking: ['Banking','Shared AI platforms','One platform, many departments.','A global bank’s operating model gives employees a catalogue of approved skills and tools. Authorised process owners combine them into tasks and define the data, permissions and reviewer for their department.','/our-work/#platform-delivery','Explore the platform operating model'],
  pharma: ['Pharma','Document control','A revised procedure is ready for quality review.','The agent compares the proposed revision with the current approved version, links each changed passage and flags missing references. The quality reviewer resolves the gaps and signs off the controlled document.','/functions/#risk','Explore control evidence'],
  logistics: ['Logistics','Shipment exceptions','A missed collection puts the delivery window at risk.','The agent checks the booking, dispatch notes and carrier update, then prepares alternate windows and a draft message. The dispatcher confirms capacity with the carrier before offering a new time.','/functions/service-operations/','Explore service operations'],
  technology: ['IT & software','Release readiness','An alert arrives after a software release.','The agent brings the service ticket, release record and current runbook together. It flags gaps in the timeline. A service owner assesses the cause and authorises any production change.','/functions/technology-operations/','Explore technology operations'],
  retail: ['Retail','Product information','A supplier’s new specification disagrees with the listing.','The agent compares the supplier file, current catalogue and approval history. It highlights the conflicting field and its sources. The category owner verifies the change before a new description reaches stores.','/functions/#procurement','Explore supplier commitments']
};

function industryGallery() {
  return `<section class="sector-gallery wrap" aria-labelledby="sectors-title"><div class="consult-section-bar"><h2 id="sectors-title">Explore by industry</h2>${textLink('/industries/','All industries')}</div><div class="sector-tiles">${industries.map(({key,route})=>{
    const [name,work]=sectorExamples[key];
    return `<a href="${route}/"><img src="/assets/industry-${key}-thumb.webp" srcset="/assets/industry-${key}-thumb.webp 168w, /assets/industry-${key}.webp 1440w" sizes="(max-width:680px) 46vw, 18vw" alt="" width="320" height="195" loading="lazy"><strong>${name}</strong><span>${work}</span></a>`;
  }).join('')}</div></section>`;
}

function home() {
  return {
    title:'Enterprise AI strategy, implementation and specialist teams',
    description:'Dockio builds enterprise AI coworkers and governed agent workflows. Explore department examples, connected business systems, specialist teams and rollout support.',
    body:`<section class="consult-cover"><div class="consult-cover-inner"><div class="consult-cover-copy"><h1>AI coworkers for everyday work.</h1><p>We connect enterprise AI to the records and tools your teams already use. A coworker can trace a project delay, find a bottleneck or prepare an investment decision. You set the approvals for what happens next.</p><div class="consult-actions">${button('/project-enquiry/','Discuss your project')}${textLink('/services/embedded-ai-teams/','Find an AI specialist')}</div></div><figure class="cover-image"><img src="/assets/port-operations.webp" width="1774" height="887" alt="Two operations specialists review a work order overlooking a container terminal." fetchpriority="high"></figure></div></section>
      ${coworkerExamples()}
      ${industryGallery()}
      <section class="consult-tasks"><div class="wrap consult-section consult-split"><header><h2>What makes one workflow worth scaling?</h2><p>Start with a decision a team makes regularly. Measure the effort and quality today, then follow what changes when employees use a coworker in the same process.</p></header><div>${rows([['Employee adoption','Count people who complete the task and return to use it again.'],['Operational capacity','Include time spent checking evidence and correcting the result.'],['Business outcomes','Follow turnaround and quality through to spending, revenue or losses that Finance can verify.']])}<div class="consult-inline">${textLink('/our-work/#platform-delivery','Explore a shared enterprise AI platform')}${textLink('/services/strategy/#capacity','Estimate capacity for a workflow')}</div></div></div></section>
      <section class="consult-team-feature"><div class="consult-feature-inner">${figure('people-ai-work','Two colleagues working through a delivery requirement')}<div class="consult-feature-copy"><h2>Meet the people who will do the work.</h2><p>See how a Dockio business analyst tests an exception and how a product manager decides what is ready to ship. Discuss the work with the specialist before agreeing an assignment.</p>${button('/services/embedded-ai-teams/#work-samples','Review specialist work samples')}${textLink('/contact/?service=teams','Share a team requirement')}</div></div></section>
      <section class="consult-section wrap consult-split"><header><h2>From the first brief to rollout.</h2>${textLink('/our-work/','See what we deliver')}</header><dl class="consult-rows"><div><dt>${textLink('/services/implementation-sprint/','Commission a first sprint')}</dt><dd>Agree the scope, fee and acceptance tests for one workflow. Review the working integration and its running costs before funding a wider rollout.</dd></div><div><dt>${textLink('/services/agent-controls/','Review production controls')}</dt><dd>Set permissions, human approvals and recovery steps with the people who own your systems.</dd></div><div><dt>${textLink('/delivery-example/','See how Dockio operates ChangingBox')}</dt><dd>Follow the booking, payment and support responsibilities behind our own storage marketplace.</dd></div></dl></section>
      <section class="consult-end"><div class="wrap"><h2>What would you like to change?</h2>${button('/project-enquiry/','Discuss your project')}</div></section>`
  };
}

const serviceCovers = {
  '/services':['Enterprise AI services.','Choose an investment to assess, a system to build or a skill your delivery team needs.','enterprise-workshop','Colleagues reviewing work during a planning session'],
  '/services/strategy':[null,null,'people-workflow','Strategy and operations colleagues reviewing a workflow'],
  '/services/integration':[null,null,'industry-technology','Two engineers reviewing an integration'],
  '/services/adoption':[null,null,'people-ai-work','Colleagues reviewing a task together'],
  '/approach':[null,null,'team-at-work','A delivery team discussing a work item'],
  '/why-dockio':[null,null,'enterprise-workshop','A working session focused on enterprise delivery']
};

const secondaryIntros = {
  '/about':['About Dockio','Dockio is an enterprise AI consultancy and systems integrator based in Mumbai. Our analysts, product managers and engineers help client teams choose, build and run AI workflows.'],
  '/privacy':['How we handle your enquiry','This notice explains how Dockio Technosolutions Private Limited handles the information you share through this website.'],
  '/insights':['Perspectives on enterprise AI','Read about choosing a first workflow, taking a pilot into production and measuring the change once people use it.'],
  '/budgetops':['BudgetOps','Dockio is developing BudgetOps to help a sponsor assess the next funding request against adoption, delivery evidence and realised business value.'],
  '/request-ai-team':['Request an AI specialist or team',null],
  '/industries/professional-services':['Give engagement teams a head start on a client brief.','An agent can assemble approved research, previous methods and source references. The engagement lead checks relevance, confidentiality and the conclusions shared with the client.','people-workflow','Consulting colleagues reviewing a work item','/contact/?service=teams','Discuss an engagement team'],
  '/industries/private-equity':['Which workflow is worth repeating across the portfolio?','Start in one portfolio company with a process owner, an operating baseline and a clear cost to serve. Compare the result with local systems, volumes and controls before funding a second rollout.','enterprise-workshop','A working session on an operating plan','/services/strategy/#capacity','Assess a workflow'],
  '/industries/enterprise-operations':['Find the handoff holding up a request.','A case can cross a service desk, a finance queue and a local approver. We connect timestamps, missing evidence and ownership so the process lead can decide what to change.','industry-logistics','Operations staff reviewing a handoff','/functions/service-operations/','Follow a service queue']
};

function refreshIntro(route,entry) {
  const [title,lead,photo,alt,url,label]=secondaryIntros[route];
  if (photo) {
    const section=`<section class="consult-feature"><div class="consult-feature-inner"><div class="consult-feature-copy"><p class="consult-kicker">${entry.breadcrumbs.at(-1).name}</p><h1>${title}</h1><p>${lead}</p>${button(url,label)}</div>${figure(photo,alt,true)}</div></section>`;
    entry.body=entry.body.replace(/<section\b[^>]*>[\s\S]*?<\/section>/,section);
  } else {
    entry.body=entry.body.replace(/<h1>[\s\S]*?<\/h1>/,`<h1>${title}</h1>`);
    if(lead) entry.body=entry.body.replace(/<p class="lead">[\s\S]*?<\/p>/,`<p class="lead">${lead}</p>`);
  }
  if(lead) entry.description=lead;
}

function designPractice(route, entry) {
  const [title,lead,photo,alt]=serviceCovers[route];
  entry.body=entry.body.replace(/<section class="practice-head wrap">([\s\S]*?)<\/section>/,(_,content)=>{
    if(title) content=content.replace(/<h1>[\s\S]*?<\/h1>/,`<h1>${title}</h1>`);
    if(lead) content=content.replace(/<p>[\s\S]*?<\/p>/,`<p>${lead}</p>`);
    return `<section class="consult-feature"><div class="consult-feature-inner"><div class="consult-feature-copy">${content}</div>${figure(photo,alt,true)}</div></section>`;
  });
}

export function applyConsultingDesign(site) {
  const {routes}=site;
  routes['/']=home();
  addBusinessFunctions(routes);
  routes['/our-work']=workPage();
  routes['/services/agent-controls']=controlsPage();
  for (const [route,entry] of Object.entries(routes)) if (serviceCovers[route]) designPractice(route,entry);
  for (const [route,entry] of Object.entries(routes)) if (secondaryIntros[route]) refreshIntro(route,entry);
  for (const sector of industries) {
    const [,,title,copy,href,label]=sectorExamples[sector.key];
    routes[sector.route].body=routes[sector.route].body.replace(/<section class="sector-delivery">[\s\S]*?<\/section>/,
      `<section class="consult-notes"><div class="wrap consult-section consult-split"><header><p class="consult-kicker">${sector.key==='banking'?'Platform operating model':'Workflow example'}</p><h2>${title}</h2></header><div class="consult-reading"><p>${copy}</p><h3>What to measure</h3><p>${sector.measures}</p>${textLink(href,label)}</div></div></section>`);
  }
  site.after=site.after.replace('<h3>Explore</h3>','<h3>Explore</h3><a href="/functions/">Departments</a>').replace('<h3>Resources</h3>','<h3>Resources</h3><a href="/our-work/">Our work</a>');
  return site;
}
