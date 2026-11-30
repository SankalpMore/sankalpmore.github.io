import { address, escape } from './search-metadata.mjs';

import { functions, otherFunctions } from './department-content.mjs';
export { functions };

export function breadcrumbs(items) {
  const trail = [{name:'Home',route:'/'}, ...items];
  return {
    trail,
    html:`<nav class="seo-breadcrumb wrap" aria-label="Breadcrumb"><ol>${trail.map(({name,route},i) =>
      i === trail.length-1 ? `<li><span aria-current="page">${escape(name)}</span></li>` : `<li><a href="${address(route)}">${escape(name)}</a></li>`).join('')}</ol></nav>`
  };
}

export const textLink = (href,label) => `<a class="consult-link" href="${href}">${label}</a>`;
export const button = (href,label) => `<a class="consult-button" href="${href}">${label}</a>`;
export const requireLink = focus => '/project-enquiry/?offer=' + focus;
export const functionUrl = item => '/functions/' + item.slug + '/';
export const figure = (file,alt,eager = false) => `<figure class="consult-image"><img src="/assets/${file}.webp" alt="${escape(alt)}" width="1440" height="960" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}></figure>`;

export function rows(entries) {return `<dl class="consult-rows">${entries.map(([title,copy])=>`<div><dt>${escape(title)}</dt><dd>${escape(copy)}</dd></div>`).join('')}</dl>`;}

function departmentPage(item) {
  const route = '/functions/' + item.slug;
  const {trail,html} = breadcrumbs([{name:'Departments',route:'/functions'},{name:item.name,route}]);
  return {title:item.name+' with enterprise AI',description:item.intro,breadcrumbs:trail,
    body:`${html}<section class="consult-feature"><div class="consult-feature-inner"><div class="consult-feature-copy"><p class="consult-kicker">${escape(item.name)}</p><h1>${item.headline}</h1><p>${item.intro}</p>${button(requireLink(item.focus),'Discuss this department’s work')}</div>${figure(item.photo,item.alt,true)}</div></section>
      <section class="consult-section wrap consult-split"><header><p class="consult-kicker">Worked example</p><h2>${item.question}</h2></header>${rows(item.steps)}</section>
      <section class="consult-notes"><div class="wrap consult-section"><div class="consult-split"><header><h2>Where an AI coworker can help</h2></header><div class="consult-reading"><p>${item.roles.map(escape).join(' · ')}</p></div></div>
        <div class="consult-three department-uses">${item.uses.map(([title,copy])=>`<article><h3>${escape(title)}</h3><p>${escape(copy)}</p></article>`).join('')}</div></div></section>
      <section class="consult-section wrap consult-split"><header><h2>Business value</h2><p>${item.benefit}</p></header><div>${rows([['Approval',item.review],['What to measure',item.measures],['After handover',item.handover]])}<div class="consult-inline">${textLink('/services/agent-controls/','Review agent controls')}${textLink(...item.related)}</div></div></section>`};
}

export function addBusinessFunctions(routes) {
  const route='/functions';
  const {trail,html}=breadcrumbs([{name:'Departments',route}]);
  routes[route]={title:'Enterprise AI by department and role',description:'Explore AI coworker use cases, accountable roles, source systems and business benefits across eight departments, including PMO, operations, technology and finance.',breadcrumbs:trail,
    body:`${html}<section class="consult-title wrap"><p class="consult-kicker">Departments</p><h1>Where AI fits into your department.</h1><p>Choose a department to see the decisions its people own, the work a coworker can prepare and the measures that show whether it helped.</p></section>
      <section class="wrap func-index" aria-label="Detailed department examples">${functions.map(item=>`<a href="${functionUrl(item)}">${figure(item.photo,item.alt)}<span class="consult-kicker">${escape(item.name)}</span><h2>${item.headline}</h2></a>`).join('')}</section>
      <section class="consult-notes"><div class="wrap consult-section consult-split"><header><h2>Five more departments</h2><p>Each team works from its own records and retains its approval responsibilities.</p></header><div class="function-details">${otherFunctions.map(({focus,name,roles,copy,review})=>`<details id="${focus}"><summary>${escape(name)}</summary><h3>Who uses it</h3><p>${roles.map(escape).join(' · ')}</p><h3>Work a coworker can support</h3><p>${escape(copy)}</p><h3>Ownership and business benefits</h3><p>${escape(review)}</p>${textLink(requireLink(focus),'Discuss this department’s work')}</details>`).join('')}</div></div></section>`};
  for (const item of functions) routes['/functions/'+item.slug]=departmentPage(item);
}
