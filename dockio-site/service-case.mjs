import { functions, functionUrl, textLink } from './business-functions.mjs';
import { escape } from './search-metadata.mjs';

export function coworkerExamples(){
  const choices=functions.map((item,i)=>`<input type="radio" class="case-choice" name="coworker-role" id="coworker-${item.role}" aria-controls="example-${item.role}" ${i===0?'checked':''}><label for="coworker-${item.role}">${item.role}</label>`).join('');
  const examples=functions.map(item=>`<article class="case-reply" id="example-${item.role}"><h3>${escape(item.name)}</h3><blockquote>${escape(item.question)}</blockquote><dl><dt>Where it looks</dt><dd>${escape(item.sources)}</dd><dt>What you receive</dt><dd>${escape(item.answer)}</dd><dt>Who authorises action</dt><dd>${escape(item.action)}</dd></dl>${textLink(functionUrl(item),'Explore '+item.role+' use cases')}</article>`).join('');
  return `<section class="case-section coworker-examples" id="department-examples"><div class="wrap case-layout"><div class="case-intro"><p class="consult-kicker">Department examples</p><h2>What would you ask an AI coworker?</h2><p>A delivery risk, a slow queue and an ageing application call for different decisions. Choose a role to follow the evidence from question to authorised action.</p>${textLink('/functions/','Explore all eight departments')}</div><div class="case-file"><fieldset class="case-switch"><legend class="file-title">Choose a role</legend>${choices}<div class="case-replies">${examples}</div></fieldset></div></div></section>`;
}
