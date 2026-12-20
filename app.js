'use strict';
const email='nithin@triple-tree.in';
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
 ['◎','Talent Acquisition','End-to-end recruitment support, from role definition and candidate sourcing to screening and interview coordination.'],
 ['◈','Executive Search','Targeted search and assessment support for senior leaders, specialist roles and key positions.'],
 ['▦','HR Solutions','Practical support for human resource processes, policy documentation, onboarding and workforce operations.'],
 ['▤','Payroll Management','Payroll administration support and coordination of employee benefits and applicable statutory processes, tailored to business requirements.'],
 ['✳','HR Training & Development','Customised workshops, leadership development, interpersonal skills and HR knowledge-sharing programmes.'],
 ['◇','Workforce Planning & Staffing','Talent pipeline development, workforce planning and staffing support designed around organisational needs.'],
 ['✓','Employee Lifecycle Support','Structured onboarding, employee engagement, performance process support and offboarding coordination.'],
 ['⚙','HR Process Consulting','Review people operations and workflows, identify improvement opportunities and streamline HR administration.']
 ]
};
const serviceFeatures={
 events:{image:'solution-event-tech.jpg',alt:'Illustrative digital event design and venue floorplan software',heading:'Better events through better systems.',description:'Explore how digital floor plans, delegate registration, scheduling and operational coordination can work together to shape a more organised event experience.'},
 growth:{image:'solution-ai-workflow.jpg',alt:'Illustrative AI-assisted digital workflow and analytics interface',heading:'Smarter workflows. Better decisions.',description:'Discuss AI-enabled automation, data organisation and business research tools that can help your team work with greater clarity and efficiency.'},
 people:{image:'solution-hr-system.jpg',alt:'Illustrative recruitment pipeline and workforce management interface',heading:'A more connected approach to HR.',description:'Explore human-led recruitment and practical HR systems that support talent pipelines, onboarding, employee operations and people administration.'}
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
 requestAnimationFrame(()=>{const target=$('input,select,textarea',modalContent)||$('#modalTitle');if(target){if(target.tagName==='H2')target.tabIndex=-1;target.focus({preventScroll:true});}});
 document.body.style.overflow='hidden';
}
function closeModal(){if(modal.open)modal.close();}
modal.addEventListener('close',()=>{document.body.style.overflow='';requestData=null;modalContent.innerHTML='';if(lastFocused&&document.contains(lastFocused))lastFocused.focus();});
function showEvent(name){
 const event=eventFormats[name];if(!event)return;
 openModal(`<p class="eyebrow"><span></span> Event format</p><h2 id="modalTitle">${esc(name)}</h2><img src="assets/${event.image}" alt="Illustrative event setting" style="aspect-ratio:2.15;object-fit:cover;margin:15px 0 20px;border-radius:3px"><p>${esc(event.summary)}</p><h3 style="font-size:18px;color:#075437">Experience highlights</h3><ul>${event.items.map(s=>'<li>'+esc(s)+'</li>').join('')}</ul><p class="form-note">This is an event format, not a confirmed scheduled event. Dates, venue, fees and capacity have not yet been published.</p><div class="modal-actions"><button class="btn btn-green" data-register="${esc(name)}">Register interest</button><button class="btn btn-outline" data-contact="Plan ${esc(name)}">Organise this format</button></div>`);
}
function showRegistration(preset=''){
 const options=Object.keys(eventFormats).map(n=>`<option ${n===preset?'selected':''}>${esc(n)}</option>`).join('');
 openModal(`<p class="eyebrow"><span></span> Delegate interest</p><h2 id="modalTitle">Connect with your next opportunity.</h2><p>Tell us which kind of event you're interested in. We'll prepare an enquiry addressed to our team, with a copy to your entered email. You must manually send it from your email app.</p>
 <form class="modal-form" id="registrationForm"><div class="field full"><label for="eventType">Event format</label><select id="eventType" name="event" required><option value="">Choose an event format</option>${options}<option>Other / recommend a programme</option></select></div><div class="field"><label for="fullName">Full name</label><input id="fullName" name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></div><div class="field"><label for="regEmail">Work email</label><input id="regEmail" name="email" type="email" autocomplete="email" required maxlength="160" placeholder="name@company.com"></div><div class="field"><label for="company">Organisation</label><input id="company" name="company" autocomplete="organization" maxlength="120" placeholder="Company name"></div><div class="field"><label for="country">Country</label><input id="country" name="country" autocomplete="country-name" maxlength="80" placeholder="Country" required></div><div class="field full"><label for="role">Participation type</label><select id="role" name="role" required><option>Delegate</option><option>Speaker</option><option>Sponsor</option><option>Exhibitor</option></select></div><p class="form-note full">No fee is collected yet. This is an interest request, not a payment receipt or confirmed admission. Your draft stays in this browser until you choose to send it. There is no automatic acknowledgement yet.</p><button class="btn btn-green full" type="submit">Prepare my registration enquiry</button></form>`);
}
function showContact(topic='Business enquiry'){
 openModal(`<p class="eyebrow"><span></span> Let's connect</p><h2 id="modalTitle">Tell us about your project.</h2><p>Share a few details to prepare an enquiry to nithin@triple-tree.in, with a copy to your entered email.</p><form class="modal-form" id="modalContactForm">
 <div class="field"><label for="modalConName">Full name</label><input id="modalConName" name="name" autocomplete="name" required maxlength="100" placeholder="Your name"></div><div class="field"><label for="modalConEmail">Email</label><input id="modalConEmail" name="email" autocomplete="email" type="email" required placeholder="name@company.com"></div><div class="field full"><label for="modalConTopic">I'm interested in</label><input id="modalConTopic" name="topic" required maxlength="150" value="${esc(topic)}"></div><div class="field full"><label for="modalMessage">How can we help?</label><textarea id="modalMessage" name="message" required maxlength="1800" placeholder="Tell us about your goals, timeline or requirements"></textarea></div><p class="form-note full">Your information is not sent or stored by this website. Review the email draft and send it manually; an automatic acknowledgement is not yet active.</p><button class="btn btn-green full" type="submit">Prepare enquiry</button></form>`);
}
function showPrivacy(){
 openModal(`<p class="eyebrow"><span></span> Information</p><h2 id="modalTitle">Privacy notice</h2><div class="privacy-text"><p>This website is a business-information and enquiry interface. The current version has no payment collection, tracking analytics or online registration database.</p><h3>Enquiries</h3><p>Information you enter in a form stays in the current browser session while you prepare it. If you choose to send an email, your email provider handles that message and the recipient receives its contents.</p><h3>Payments</h3><p>Online payment collection is not active. A dedicated payment and registration policy will be required before paid registrations launch.</p><h3>Questions</h3><p>For information about handling enquiries, contact <a class="text-link" href="mailto:${email}">${email}</a>.</p></div>`);
}
function makeToken(){const bytes=new Uint8Array(4);crypto.getRandomValues(bytes);return 'TTC-INT-'+[...bytes].map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();}
function buildMailto(data){
 const parts=['subject='+encodeURIComponent(data.subject),'body='+encodeURIComponent(data.body)];
 if(data.copyTo)parts.unshift('cc='+encodeURIComponent(data.copyTo));
 return 'mailto:'+email+'?'+parts.join('&');
}
function showConfirmation(kind,fields){
 const reg=kind==='registration';const token=reg?makeToken():null;
 let lines=reg?['Triple Tree Connect — event interest enquiry','Reference: '+token,'Event format: '+fields.event,'Name: '+fields.name,'Email: '+fields.email,'Organisation: '+(fields.company||'Not specified'),'Country: '+fields.country,'Participation: '+fields.role,'Status: Draft enquiry — registration and payment not confirmed.']:['Triple Tree Connect — business enquiry','Name: '+fields.name,'Email: '+fields.email,'Topic: '+fields.topic,'Message: '+fields.message];
 requestData={subject:reg?'Event interest: '+fields.event+' ('+token+')':'Business enquiry: '+fields.topic,body:lines.join('\n'),copyTo:fields.email,filename:reg?token+'.txt':'TTC-business-enquiry.txt'};
 openModal(`<p class="eyebrow"><span></span> Enquiry prepared</p><h2 id="modalTitle">${reg?'Your next step starts here.':'Your enquiry is ready.'}</h2><p>${reg?'Your interest request is prepared. Send it to our team for programme details and registration availability.':'Review your details and send your enquiry using your preferred email app.'}</p><div class="confirmation">${reg?'<p>Draft reference</p><div class="token">'+esc(token)+'</div><p><strong>Event:</strong> '+esc(fields.event)+'</p><p><strong>Participation:</strong> '+esc(fields.role)+'</p>':'<p><strong>Topic:</strong> '+esc(fields.topic)+'</p>'}<p><strong>Name:</strong> ${esc(fields.name)}</p><p><strong>Email:</strong> ${esc(fields.email)}</p><p><strong>To:</strong> <a class="text-link" href="mailto:${email}">${email}</a></p><p><strong>Copy to:</strong> ${esc(fields.email)}</p><p><strong>Status:</strong> Not sent yet${reg?' · Not a confirmed ticket':''}</p></div><div class="modal-actions"><button class="btn btn-green" data-send-email>Open email draft</button><button class="btn btn-outline" data-download>Download enquiry</button></div><p id="modalStatus" class="modal-status" aria-live="polite"></p><p class="form-note">The website has not sent this enquiry automatically. Press Send in your email app to deliver it to both addresses. A separate automatic acknowledgement is not yet active.</p>`);
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button,a');if(!target)return;
 if(target.matches('[data-register]')){e.preventDefault();showRegistration(target.dataset.register);}
 else if(target.matches('[data-contact]')){e.preventDefault();showContact(target.dataset.contact);}
 else if(target.matches('[data-event]')){showEvent(target.dataset.event);}
 else if(target.matches('[data-policy]')){showPrivacy();}
 else if(target.matches('[data-category]')){renderServices(target.dataset.category);}
 else if(target.matches('[data-step]')){setStep(Number(target.dataset.step));}
 else if(target.matches('[data-switch]')){renderServices(target.dataset.switch);}
 else if(target.matches('.close-modal')){closeModal();}
 else if(target.matches('[data-send-email]')&&requestData){window.location.href=buildMailto(requestData);$('#modalStatus').textContent='Your email app should open with our address and your CC address. Please review and press Send there.';}
 else if(target.matches('[data-download]')&&requestData){const url=URL.createObjectURL(new Blob([requestData.body],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=requestData.filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);$('#modalStatus').textContent='Your enquiry has been downloaded.';}
});
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.addEventListener('submit',e=>{if(!e.target.matches('#registrationForm,#contactForm,#modalContactForm'))return;e.preventDefault();if(!e.target.reportValidity())return;const fields=Object.fromEntries(new FormData(e.target).entries());showConfirmation(e.target.id==='registrationForm'?'registration':'contact',fields);});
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
