'use strict';
const email='info@tripletree.in';
const services={
 events:[
 ['◈','Conference & Summit Management','End-to-end research, programme development, planning and coordination for corporate and industry conferences.'],
 ['◎','Executive Forums & Roundtables','Focused, carefully structured meetings for decision-makers, industry specialists and stakeholders.'],
 ['▦','Exhibitions & Trade Shows','Participation strategies, exhibitor coordination, showcase planning and visitor experience.'],
 ['◉','Speaker & Delegate Management','Speaker outreach, invitation management, attendee coordination and registration support.'],
 ['✳','Sponsorship & Partnerships','Aligned sponsorship opportunities, partnership planning and exhibitor engagement.'],
 ['⚙','Event Planning & Operations','Venue and supplier coordination, digital planning, branding, logistics, participant communications and on-ground support.'],
 ['◇','Workshops & Training Events','Interactive learning, knowledge sharing and professional development programmes.'],
 ['✧','Corporate & Networking Events','Curated business gatherings and networking experiences designed around your goals.']
 ],
 growth:[
 ['✧','AI-Assisted Workflow Support','Explore practical AI-enabled research, reporting and software-assisted process automation, aligned to your needs and with human review.'],
 ['▦','B2B Data & Audience Intelligence','Business and market research across industries, geographies, company sizes and decision-making functions. Identify relevant audiences through authorised sources.'],
 ['◎','Lead Generation','Audience profiling, prospect research, campaign coordination and qualified lead handover aligned to your criteria.'],
 ['◈','Healthcare Data & Research','Specialty-focused healthcare organisation and professional research to support relevant, permission-aware outreach.'],
 ['▤','Data Management & SQL','Database design support, structured data organisation, query optimisation and reporting to inform better business decisions.'],
 ['✓','Data Cleansing & Validation','Review and standardise existing records, remove duplicates and improve the completeness and quality of your business database.'],
 ['⚙','Technographic Intelligence','Research business technology adoption and segment prospective organisations by relevant tools, platforms and systems.'],
 ['✉','Email Marketing','Targeted campaign planning, messaging support, segmentation and permission-based engagement, with opt-out handling.'],
 ['◇','Data Enrichment & Reverse Appending','Add missing, authorised business attributes such as company, industry, role, website and location to your existing records.'],
 ['▥','B2B Email Lists & Segmentation','Build relevant professional contact segments from appropriate, authorised sources, tailored to campaign needs.'],
 ['✳','Customer Insights & Analytics','Audience research and performance insights to help your teams evaluate outreach, refine strategy and identify opportunities.']
 ],
 people:[
 ['◎','Recruitment','We help you define the role, find suitable candidates and coordinate interviews with your team.'],
 ['▤','Payroll','We help your team organise monthly payroll inputs, check changes and prepare for each pay cycle.']
 ]
};
const serviceFeatures={
 events:{image:'solution-event-tech.jpg',alt:'Illustrative digital event design and venue floorplan software',heading:'Better events through better systems.',description:'Explore how digital floor plans, delegate registration, scheduling and operational coordination can work together to shape a more organised event experience.'},
 growth:{image:'solution-ai-workflow.jpg',alt:'Illustrative AI-assisted digital workflow and analytics interface',heading:'Smarter workflows. Better decisions.',description:'Discuss AI-enabled automation, data organisation and business research tools that can help your team work with greater clarity and efficiency.'},
 people:{image:'solution-hr-system.jpg',alt:'Illustrative recruitment pipeline and workforce management interface',heading:'HR consultancy',description:'Work with us on a single hire or get ongoing support with payroll. We can fit into the processes your team already uses.'}
};
const stages=[
 {label:'Discover',title:'Start with the purpose.',description:'We understand your objectives, target audiences, industry landscape and the outcomes you want to create.',bullets:['Audience & market research','Objectives and concept strategy','Format, programme and positioning'],image:'strategy-planning.jpg',alt:'Event planning documents and architectural venue layouts'},
 {label:'Design',title:'Make the idea tangible.',description:'We shape the conference experience around its purpose, from the venue and stage to the programme and delegate journey.',bullets:['Creative direction & event branding','Venue, stage & AV planning','Programme and session design'],image:'workshop-detail.jpg',alt:'Workshop materials and a tablet arranged on a planning table'},
 {label:'Connect',title:'Bring the right people together.',description:'We map relevant audiences, identify potential partners and coordinate speaker, exhibitor and delegate engagement.',bullets:['Speaker & partner coordination','Audience development','Delegate communications'],image:'about-network.jpg',alt:'Professionals networking in a sunlit international business atrium'},
 {label:'Deliver',title:'Bring every detail to life.',description:'We coordinate the operational moving parts of your gathering so the experience can run as planned.',bullets:['Registration and attendee journey','Technical and supplier coordination','On-ground event operations'],image:'about-operations.jpg',alt:'Event operations checklist, venue layout and coordination materials'},
 {label:'Grow',title:'Make the connection last.',description:'After the event, we focus on learning from feedback, following up on relevant connections and identifying future opportunities.',bullets:['Post-event feedback and reporting','Permission-based follow-up','Ideas for continued engagement'],image:'about-feedback.jpg',alt:'Post-event feedback and reports being reviewed'}
];
const eventFormats={
 'Global Business Summits':{image:'summit-blue.jpg',summary:'A strategic format for larger audiences, keynote speakers, expert panels and business discussions across sectors.',items:['Main-stage keynotes and panel discussions','Curated content and programme coordination','Networking and sponsorship opportunities']},
 'Executive Leadership Forums':{image:'roundtable-warm.jpg',summary:'A more intimate format for senior leaders to discuss shared challenges, emerging opportunities and industry strategy.',items:['Focused executive roundtables','Facilitated discussions and peer exchange','Purposeful stakeholder connections']},
 'Trade Shows & Exhibitions':{image:'expo-bright.jpg',summary:'A platform for organisations to exhibit capabilities, showcase products and connect with prospective business partners.',items:['Exhibitor and sponsor coordination','Product showcase and networking spaces','Delegate and visitor engagement']},
 'Workshops & Training':{image:'training-theatre.jpg',summary:'Purposeful professional development and industry learning experiences.',items:['Expert-led knowledge sharing','Interactive learning formats','Professional skills development']}
};
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const modal=$('#modal'),modalContent=$('#modalContent');
let lastFocused=null,activeStep=0,activeCategory='events',requestData=null,stepTimer=null;
const esc=(value)=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderServices(category){
 if(!services[category]||!$('#servicesPanel'))return;
 activeCategory=category;
 $$('[data-category]').forEach(btn=>{let yes=btn.dataset.category===category;btn.setAttribute('aria-selected',yes);btn.tabIndex=yes?0:-1;});
 const panel=$('#servicesPanel');panel.setAttribute('aria-labelledby','service-'+category);
 const feature=serviceFeatures[category];
 panel.innerHTML=`<div class="service-feature"><div class="service-feature-visual"><img src="assets/${feature.image}" alt="${esc(feature.alt)}"></div><div class="service-feature-copy"><h3>${esc(feature.heading)}</h3><p>${esc(feature.description)}</p></div></div><div class="services-grid">`+services[category].map(([icon,title,description],i)=>`<article class="service-card" style="animation-delay:${Math.min(i,6)*45}ms"><span class="service-icon" aria-hidden="true">${icon}</span><h3>${esc(title)}</h3><p>${esc(description)}</p><button type="button" data-contact="${esc(title)}">Enquire about this service</button></article>`).join('')+'</div>';
}
function setStep(index){
 if(!$('#journeyPanel')||index<0||index>=stages.length)return;
 activeStep=index;const stage=stages[index];
 $$('[data-step]').forEach(btn=>{let yes=Number(btn.dataset.step)===index;btn.setAttribute('aria-selected',yes);btn.tabIndex=yes?0:-1;});
 $('#journeyPanel').setAttribute('aria-labelledby','tab-step-'+index);
 $('#progressLine').style.width=(index/4*100)+'%';$('#travelDot').style.left=(index/4*100)+'%';
 $('#stepLabel').innerHTML='<span></span>'+esc(stage.label);
 $('#stepTitle').textContent=stage.title;$('#stepDescription').textContent=stage.description;
 $('#stepBullets').innerHTML=stage.bullets.map(v=>'<li>'+esc(v)+'</li>').join('');
 const image=$('#stepImage');clearTimeout(stepTimer);image.classList.add('changing');
 stepTimer=setTimeout(()=>{image.src='assets/'+stage.image;image.alt=stage.alt;image.classList.remove('changing')},180);
 $('#prevStep').disabled=index===0;$('#nextStep').disabled=index===stages.length-1;
}
function openModal(html){
 if(!modal.open){lastFocused=document.activeElement;modalContent.innerHTML=html;modal.showModal();}
 else{modalContent.innerHTML=html;}
 enableValidation(modalContent);
 requestAnimationFrame(()=>{const target=$('input,select,textarea',modalContent)||$('#modalTitle');if(target){if(target.tagName==='H2')target.tabIndex=-1;target.focus({preventScroll:true});}});
 document.body.style.overflow='hidden';
}
function closeModal(){if(modal.open)modal.close();}
modal.addEventListener('close',()=>{document.body.style.overflow='';requestData=null;modalContent.innerHTML='';if(lastFocused&&document.contains(lastFocused))lastFocused.focus();});
function showEvent(name){
 const event=eventFormats[name];if(!event)return;
 openModal(`<p class="eyebrow"><span></span> Event format</p><h2 id="modalTitle">${esc(name)}</h2><img src="assets/${event.image}" alt="Illustrative event setting" style="aspect-ratio:2.15;object-fit:cover;margin:15px 0 20px;border-radius:3px"><p>${esc(event.summary)}</p><h3 style="font-size:18px;color:#075437">Experience highlights</h3><ul>${event.items.map(s=>'<li>'+esc(s)+'</li>').join('')}</ul><p class="form-note">This is an event format, not a confirmed scheduled event. Dates, venue, fees and capacity have not yet been published.</p><div class="modal-actions"><button class="btn btn-green" data-register="${esc(name)}">Ask about attending</button><button class="btn btn-outline" data-contact="Plan ${esc(name)}">Organise this format</button></div>`);
}
function showRegistration(preset=''){
 const options=Object.keys(eventFormats).map(n=>`<option ${n===preset?'selected':''}>${esc(n)}</option>`).join('');
 openModal(`<p class="eyebrow"><span></span> Event enquiry</p><h2 id="modalTitle">Connect with your next opportunity.</h2><p>Choose an event format and how you’d like to participate.</p>
 <form class="modal-form" id="registrationForm"><div class="field full"><label for="eventType">Event format</label><select id="eventType" name="event" required><option value="">Choose an event format</option>${options}<option>Other / recommend a programme</option></select></div><div class="field"><label for="fullName">Full name</label><input id="fullName" name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></div><div class="field"><label for="regEmail">Work email</label><input id="regEmail" name="email" type="email" autocomplete="email" required maxlength="160" placeholder="name@company.com"></div><div class="field"><label for="company">Organisation</label><input id="company" name="company" autocomplete="organization" maxlength="120" placeholder="Company name"></div><div class="field"><label for="country">Country</label><input id="country" name="country" autocomplete="country-name" maxlength="80" placeholder="Country" required></div><div class="field full"><label for="role">Participation type</label><select id="role" name="role" required><option>Delegate</option><option>Speaker</option><option>Sponsor</option><option>Exhibitor</option></select></div><p class="form-note full">This enquiry does not reserve a place.</p><button class="btn btn-green full" type="submit">Review enquiry</button></form>`);
}
function showContact(topic='Business enquiry'){
 openModal(`<p class="eyebrow"><span></span> Let's connect</p><h2 id="modalTitle">Tell us about your project.</h2><p>Share a few details to prepare an enquiry to info@tripletree.in, with a copy to you.</p><form class="modal-form" id="modalContactForm">
 <div class="field"><label for="modalConName">Full name</label><input id="modalConName" name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></div><div class="field"><label for="modalConEmail">Email</label><input id="modalConEmail" name="email" autocomplete="email" type="email" required placeholder="name@company.com"></div><div class="field full"><label for="modalConTopic">I'm interested in</label><input id="modalConTopic" name="topic" required maxlength="150" value="${esc(topic)}"></div><div class="field full"><label for="modalMessage">How can we help?</label><textarea id="modalMessage" name="message" required maxlength="1800" placeholder="Tell us about your goals, timeline or requirements"></textarea></div><p class="form-note full">Review your message before sending it from your email app.</p><button class="btn btn-green full" type="submit">Review enquiry</button></form>`);
}




function buildMailto(data){
 const parts=['subject='+encodeURIComponent(data.subject),'body='+encodeURIComponent(data.body)];
 if(data.copyTo)parts.unshift('cc='+encodeURIComponent(data.copyTo));
 return 'mailto:'+email+'?'+parts.join('&');
}
function showConfirmation(kind,fields){
 const reg=kind==='registration';
 const purpose={Delegate:'Please share the next available dates, venue and delegate pass options.',Speaker:'Could you share the speaking opportunities, submission requirements and deadlines?',Sponsor:'Please send the sponsorship packages, audience profile and availability.',Exhibitor:'Please share the exhibition floor plan, booth options and pricing.'};
 const topic=reg?fields.role+' enquiry | '+fields.event:fields.topic.trim().replace(/[\r\n]+/g,' ')
 const team=reg||/event|summit|speaker|conference|sponsor|exhibit|forum|workshop/i.test(topic)?'Events':/talent|HR|payroll|recruit/i.test(topic)?'People':'Business'
 const message=reg?'I am interested in '+fields.event+' as '+(fields.role==='Exhibitor'?'an ':'a ')+fields.role.toLowerCase()+'. '+purpose[fields.role]:fields.message.trim()
 const signature=[fields.name.trim(),fields.company?.trim(),fields.country?.trim(),fields.email].filter(Boolean).join(' • ')
 const body=['Dear Triple Tree Connect '+team+' Team,',message,'Kind regards,\r\n'+signature].filter(Boolean).join('\r\n\r\n')
 requestData={subject:topic+' | '+(fields.company?.trim()||fields.name.trim()),body,copyTo:fields.email,filename:'Triple-Tree-Connect-Enquiry.txt'};
 openModal(`<p class="eyebrow"><span></span>Review enquiry</p><h2 id="modalTitle">Ready to send?</h2><div class="confirmation"><p><b>To</b> · ${email}</p><p><b>Cc</b> · ${esc(fields.email)}</p><p><strong>${esc(requestData.subject)}</strong></p></div><div class="letter">${esc(body)}</div><p class="form-note">Open your draft and press Send in your email app. If the formatting changes, copy the message below and paste it into your draft.</p><div class="modal-actions"><button class="btn btn-green" data-send-email>Open email draft</button><button class="btn btn-outline" data-copy>Copy message</button><button class="btn btn-outline" data-download>Download</button></div><p id="modalStatus" aria-live="polite"></p>`);
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button,a');if(!target)return;
 if(target.matches('[data-register]')){e.preventDefault();showRegistration(target.dataset.register);}
 else if(target.matches('[data-contact]')){e.preventDefault();showContact(target.dataset.contact);}
 else if(target.matches('[data-event]')){showEvent(target.dataset.event);}
 else if(target.matches('[data-copy]')&&requestData){copyLetter(requestData.body)}
 else if(target.matches('[data-category]')){renderServices(target.dataset.category);}
 else if(target.matches('[data-step]')){setStep(Number(target.dataset.step));}
 else if(target.matches('[data-switch]')){renderServices(target.dataset.switch);}
 else if(target.matches('.close-modal')){closeModal();}
 else if(target.matches('[data-send-email]')&&requestData){window.location.href=buildMailto(requestData);$('#modalStatus').textContent='Your email app should open with our address and your CC address. Please review and press Send there.';}
 else if(target.matches('[data-download]')&&requestData){const url=URL.createObjectURL(new Blob([requestData.body],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=requestData.filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);$('#modalStatus').textContent='Your enquiry has been downloaded.';}
});
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
const enquiryForms = '#registrationForm,#contactForm,#modalContactForm';
const requiredMessages = {
 name: 'Enter your full name.',
 email: 'Enter your email address.',
 country: 'Enter your country.',
 event: 'Choose an event format.',
 role: 'Choose how you would like to participate.',
 message: 'Describe your enquiry.'
};

function validateField(field) {
 const value = field.value.trim();
 let message = '';
 if (field.required && !value) {
  message = requiredMessages[field.name] ||
   (field.tagName === 'SELECT' ? 'Choose an enquiry topic.' : 'Enter an enquiry topic.');
 } else if (field.validity.typeMismatch) {
  message = 'Enter an email address such as name@example.com.';
 } else if (!field.validity.valid) {
  message = field.validationMessage;
 }
 const id = field.id + '-error';
 let error = document.getElementById(id);
 if (message) {
  if (!error) {
   error = document.createElement('span');
   error.id = id;
   error.className = 'field-error';
   error.setAttribute('aria-live','polite');
   field.after(error);
  }
  error.textContent = message;
  field.setAttribute('aria-invalid','true');
  field.setAttribute('aria-describedby',id);
 } else if (error) {
  error.remove();
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
 }
 return !message;
}

function enableValidation(root) {
 $$(enquiryForms,root).forEach(form => { form.noValidate = true; });
}
enableValidation(document);
document.addEventListener('input', e => {
 if (e.target.matches('[aria-invalid="true"]') && e.target.form?.matches(enquiryForms)) validateField(e.target);
});
document.addEventListener('submit', e => {
 const form = e.target;
 if (!form.matches(enquiryForms)) return;
 e.preventDefault();
 const invalid = $$('input,select,textarea',form).filter(field => !validateField(field));
 if (invalid.length) {
  invalid[0].focus();
  return;
 }
 const fields = Object.fromEntries(new FormData(form).entries());
 showConfirmation(form.id === 'registrationForm' ? 'registration' : 'contact', fields);
});
$('#prevStep')?.addEventListener('click',()=>setStep(activeStep-1));
$('#nextStep')?.addEventListener('click',()=>setStep(activeStep+1));
function tabKeys(e,selector,callback){let tabs=$$(selector);let index=tabs.indexOf(e.target);if(index<0)return;let next=index;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();callback(tabs[next]);tabs[next].focus();}
$('.journey-steps')?.addEventListener('keydown',e=>tabKeys(e,'[data-step]',b=>setStep(Number(b.dataset.step))));
$('.service-tabs[role=tablist]')?.addEventListener('keydown',e=>tabKeys(e,'[data-category]',b=>renderServices(b.dataset.category)));
const menuToggle=$('.menu-toggle'),nav=$('#nav');
function toggleMenu(open){menuToggle.setAttribute('aria-expanded',open);menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);}
menuToggle.addEventListener('click',()=>toggleMenu(menuToggle.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a,button'))toggleMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open)toggleMenu(false)});
window.addEventListener('resize',()=>{if(window.innerWidth>850)toggleMenu(false)});
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver'in window&&!reduceMotion.matches){const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('visible');observer.unobserve(item.target)}}),{threshold:0.08,rootMargin:'0px 0px -18px 0px'});$$('.reveal').forEach(el=>{el.classList.add('ready');observer.observe(el)});}
if('IntersectionObserver'in window){const links=$$('#nav a[href^="#"]');const navObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>link.classList.toggle('active',link.hash==='#'+entry.target.id))}})},{rootMargin:'-18% 0px -60% 0px'});links.forEach(link=>{const section=$(link.hash);if(section)navObserver.observe(section)});}
$('#year').textContent=new Date().getFullYear();renderServices(new URLSearchParams(location.search).get('category')||'events');setStep(0);
$$('[data-format-filter]').forEach(button=>button.addEventListener('click',()=>{const format=button.dataset.formatFilter;$$('[data-format-filter]').forEach(b=>b.setAttribute('aria-pressed',b===button));$$('[data-format]').forEach(card=>{card.hidden=format!=='all'&&card.dataset.format!==format;if(!card.hidden)card.classList.add('visible')})}));

const menus={
 About:[['Our approach','about.html#journey']],
 Events:[['Completed events','events.html#manila'],['Event formats','events.html#formats'],['Upcoming events','events.html#upcoming'],['Participate','events.html#participate']],
 Solutions:[['Conference management','solutions.html?category=events'],['AI, data & growth','solutions.html?category=growth'],['HR consultancy','solutions.html?category=people#servicesPanel'],['All events','events.html']],


};
function closeGroups(){
 nav.querySelectorAll('.navgroup button').forEach(b=>{b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true})
}
for(const a of [...nav.children]){
 const label=a.textContent.trim(),items=menus[label];if(!items)continue;
 const group=document.createElement('div');group.className='navgroup';a.replaceWith(group);group.append(a)
 group.insertAdjacentHTML('beforeend','<button aria-label="'+label+' menu" aria-controls="sub'+label+'" aria-expanded="false"></button><div hidden class="subnav" id="sub'+label+'">'+items.map(([name,url])=>'<a href="'+url+'">'+esc(name)+'</a>').join('')+'</div>')
 const b=group.querySelector('button'),list=b.nextElementSibling
 function expand(){closeGroups();b.setAttribute('aria-expanded','true');list.hidden=false}
 b.onclick=e=>{e.stopPropagation();list.hidden||innerWidth>850?expand():closeGroups()}
 group.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>850)expand()}
 group.onpointerleave=()=>{if(innerWidth>850&&!group.matches(':focus-within:has(:focus-visible)'))closeGroups()}
 group.onfocusout=e=>{if(e.relatedTarget&&!group.contains(e.relatedTarget))closeGroups()}
 group.onkeydown=e=>{if(e.key==='Escape'&&!list.hidden){e.stopPropagation();closeGroups();b.focus()}}
}
document.addEventListener('click',e=>{closeGroups();if(!e.target.closest('.site-header'))toggleMenu(false)})
async function copyLetter(body){
 const status=$('#modalStatus')
 try{
 if(window.ClipboardItem&&navigator.clipboard?.write){
 const html='<div style="font:16px/1.6 Arial;color:#15372c">'+body.split(/\r?\n\r?\n/).map(t=>'<p>'+esc(t).replace(/\r?\n/g,'<br>')+'</p>').join('')+'</div>'
 await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([html],{type:'text/html'}),'text/plain':new Blob([body],{type:'text/plain'})})])
 }else await navigator.clipboard.writeText(body)
 status.textContent='Message copied.'
 }catch{const r=document.createRange();r.selectNodeContents($('.letter'));getSelection().removeAllRanges();getSelection().addRange(r);status.textContent='Select Copy on your device to copy the highlighted message.'}
}

function filterEditions(status){
 document.querySelectorAll('.edition-controls button').forEach(button=>button.setAttribute('aria-pressed',String(button.textContent===status)));
 document.querySelectorAll('.edition').forEach(card=>card.hidden=status!=='All events' && card.dataset.status!==status);
}
document.querySelectorAll('.edition-controls button').forEach(button=>button.addEventListener('click',()=>filterEditions(button.textContent)));
function syncEditionLink(){
 if(['#manila','#upcoming','#johannesburg'].includes(location.hash)){
 filterEditions('All events');
 document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
 }
}
window.addEventListener('hashchange',syncEditionLink);
syncEditionLink();
document.querySelectorAll('a[href="events.html#upcoming"],a[href="events.html#manila"]').forEach(link=>link.addEventListener('click',()=>filterEditions('All events')));
if(document.querySelector('.edition-grid')&&window.summitLinks){
 const grid=document.querySelector('.edition-grid')
 function updateCalendar(){
 const now=Date.now(),cards=[...grid.querySelectorAll('.edition')]
 let changed=false
 for(const card of cards){
 const item=window.summitLinks[card.id]
 const state=now>=Date.parse(item.end)?'Completed':now>=Date.parse(item.start)?'Live':'Upcoming'
 if(card.dataset.status!==state){changed=true;card.dataset.status=state;card.querySelector('.edition-photo span').textContent=state}
 if(card.getAttribute('href')!==item.url)card.href=item.url
 }
 if(changed||!grid.dataset.sorted){
 grid.dataset.sorted='true'
 const rank={Live:0,Upcoming:1,Completed:2}
 cards.sort((a,b)=>rank[a.dataset.status]-rank[b.dataset.status]||(Date.parse(window.summitLinks[a.id].start)-Date.parse(window.summitLinks[b.id].start))*(a.dataset.status==='Completed'?-1:1))
 grid.append(...cards)
 }
 filterEditions(document.querySelector('.edition-controls [aria-pressed=true]').textContent)
 }
 updateCalendar()
 setInterval(updateCalendar,1000)
 document.addEventListener('visibilitychange',updateCalendar)
}
