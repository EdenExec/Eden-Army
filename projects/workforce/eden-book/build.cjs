// Builds index.html (one self-contained file). Run:
//   npm install --prefix <scratch> qrcode@1.5.4 && NODE_PATH=<scratch>/node_modules node build.cjs
const fs=require('fs'),path=require('path'),QR=require('qrcode');
const here=__dirname, uni=path.join(here,'../../eden-university/playbook');
const b64=f=>fs.readFileSync(path.join(uni,f)).toString('base64');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const SITE='edenpartnergroup.com', SHARED='+15169284845';
const fmt=t=>t.replace(/^\+1(\d{3})(\d{3})(\d{4})$/,'$1-$2-$3');
const ask=(s)=>`<span class="tc">${esc(s)}</span>`;

// Work contact details only (CloudTalk, 1 Jan 2027). No personal numbers.
const P=[
 {k:'kev',n:'Kev Williams',t:'President / CEO',o:'Boise',e:'kev@edenexec.com',p:'+19163121073',x:1000},
 {k:'nick',n:'Nick Leckwold',t:'Managing Partner (COO / CRO duties)',o:'Boise',e:'nick@edenexec.com',p:SHARED,x:1001},
 {k:'evan',n:'Evan MacArthur',t:'Division Manager, Vancouver',o:'Vancouver',e:'evan@edenexec.com',p:'+13632081342',x:1002},
 {k:'andrew',n:'Andrew Johnson',t:'Senior Recruiter',o:'Vancouver',e:'andrew@edenexec.com',p:'+15646762826',x:1003},
 {k:'bridger',n:'Bridger Stainbrook',t:'Hiring team ops lead, Recruiter',tc:'role to confirm',o:'Vancouver',oc:'office to confirm',e:'bridger@edenexec.com',p:SHARED,x:1005},
 {k:'noah',n:'Noah Fields',t:'Business Development Manager',o:'Vancouver',e:'noah@edenexec.com',p:'+17282319574',x:1006},
 {k:'evanm',n:'Evan Mitsch',t:'Junior Recruiter',o:'Boise',e:'evanm@edenexec.com',p:SHARED,x:1007},
 {k:'henry',n:'Henry Demsky',t:'BD Associate',o:'Vancouver',start:'Starts Mon 4 Jan 2027'},
 {k:'riley',n:'Riley Hilgart',t:'Recruiting Coordinator · Admin',tc:'to confirm',o:'Boise',oc:'office to confirm'},
 {k:'sadie',n:'Sadie Kienzle',t:'Operations / Executive Assistant (intern)',tc:'role to confirm',o:'Boise',oc:'office to confirm'},
 {k:'harrison',n:'Harrison',t:'Recruiting Intern (Jr. Headhunter)',o:'Boise',oc:'office to confirm',note:'Works under Bridger'},
];
const by=Object.fromEntries(P.map(p=>[p.k,p]));
const initials=n=>n.split(' ').map(w=>w[0]).join('');
const vcard=p=>{const [first,...last]=p.n.split(' ');return ['BEGIN:VCARD','VERSION:3.0',`N:${last.join(' ')};${first};;;`,`FN:${p.n}`,'ORG:Eden Partner Group',`TITLE:${p.t.replace(/ · /g,', ')}`,p.p&&`TEL;TYPE=WORK,VOICE:${p.p}`,p.e&&`EMAIL;TYPE=WORK:${p.e}`,`URL:https://${SITE}`,'END:VCARD'].filter(Boolean).join('\r\n')};

(async()=>{
for(const p of P) if(p.e&&p.p){p.vc=vcard(p);p.qr=await QR.toString(p.vc,{type:'svg',errorCorrectionLevel:'M',margin:4,color:{dark:'#161615',light:'#ffffff'}});}

const node=(k,cls='')=>{const p=by[k];return `<a class="node ${cls}" href="#p-${k}" data-s="${esc(p.n+' '+p.t+' '+p.o)}"><b>${esc(p.n)}</b><span>${esc(p.t)}</span>${p.tc?ask(p.tc):''}${p.start?`<i>${esc(p.start)}</i>`:''}</a>`};
const org=`
<div class="tree">
 <div class="spine">${node('kev','lead')}<u class="v"></u>${node('nick','lead')}<u class="v g"></u></div>
 <div class="branches">
  <div class="branch"><h3>Vancouver division</h3>${node('evan','head')}
   <ul class="grp"><li>${node('andrew')}</li><li>${node('noah')}</li><li>${node('bridger')}<ul class="rep"><li>${node('harrison')}</li></ul></li></ul></div>
  <div class="branch"><h3>Reports to Nick</h3><ul class="rep first"><li>${node('henry','head')}</li></ul><p class="mut small">Vancouver office.</p></div>
  <div class="branch"><h3>Boise</h3><ul class="grp"><li>${node('evanm')}</li><li>${node('riley')}</li><li>${node('sadie')}</li></ul></div>
 </div>
 <p class="key"><span><i class="solid"></i>Reporting line</span><span><i class="dash"></i>Grouped by team or office; reporting line to be confirmed</span></p>
</div>`;

const cards=P.map(p=>{
 const line=p.p?(p.p===SHARED?`<a href="tel:${p.p}">${fmt(p.p)}</a> <small>Eden line (shared). Direct line to come.</small>`:`<a href="tel:${p.p}">${fmt(p.p)}</a>`):'<em>To come</em>';
 const mail=p.e?`<a href="mailto:${p.e}">${p.e}</a> <button class="cp" type="button" data-c="${p.e}">Copy</button>`:'<em>To come</em>';
 return `<article class="card" id="p-${p.k}" data-s="${esc([p.n,p.t,p.o,p.e,p.p&&fmt(p.p),p.x].filter(Boolean).join(' '))}">
 <header><div><h3>${esc(p.n)}</h3><p>${esc(p.t)} ${p.tc?ask(p.tc):''}</p></div><div class="ext">${p.x?`<b>${p.x}</b><span>ext.</span>`:`<b class="none">${initials(p.n)}</b><span>ext. to come</span>`}</div></header>
 <dl><dt>Office</dt><dd>${p.o} ${p.oc?ask(p.oc):''}</dd><dt>Email</dt><dd>${mail}</dd><dt>Line</dt><dd>${line}</dd></dl>
 ${p.qr?`<button class="btn share" type="button" data-k="${p.k}">Share my card</button>`:`<p class="mut small">${p.start?p.start+'. ':''}Card opens when email and line are set.</p>`}
</article>`}).join('\n');
const qrs=P.filter(p=>p.qr).map(p=>`<template id="qr-${p.k}" data-n="${esc(p.n)}" data-t="${esc(p.t)}">${p.qr}</template>`).join('\n');

const HB='https://docs.google.com/document/d/1En3_wWDsZYxAoLZztdEuP7g0x5t-g7IeQZCpJp7XVeE/edit';
const UNI='https://claude.ai/artifact/HvndSDZzNnPVMg2TP5Q6WZ';
const ext=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

const FAQ=[
['The week',[
['When is my scorecard open?','It opens Thursday at 5:00 PM PT and closes Sunday at 5:00 PM PT. Complete it before the Friday scorecard meeting.'],
['Where do I fill it in?','On your own desk page, in the Scorecard folder. If you do not have the link, ask leadership.'],
['When is the Friday Power Hour?','Friday, 10:00 PT / 11:00 MT.'],
['How many RPs do I owe a day?','The desk scorecards count days at 15 RPs, ideally reached by noon. Eden University teaches 20 a day and 100 a week. '+ask('which is current: to confirm')],
['What if I did the call but did not log it?','It does not count. Crelate is the record. Log every activity the same day.'],
['How often are formal scorecard reviews?','On the 2nd and 4th Friday of each month. The Round Table scorecard shows the week’s numbers every Friday.'],
]],
['Starting out',[
['What does my first 90 days look like?','A 90-day ramp with scorecard reviews at days 15, 30, 45, 60 and 75. We train with the camcorder method: I do, we do, you do.'],
['Where is Eden University?',`${ext(UNI,'Open Eden University')}. Four levels, 100 to 400. Most people finish 100 and 200 in their first six months.`],
['When is Headhunter Training?','Wednesdays, 8:00 PT / 9:00 MT. It is a can’t-miss meeting.'],
['Do I have to sign the handbook?','Yes. Every team member signs the handbook acknowledgement on their desk page by their second scorecard.'],
]],
['Time, hours and days off',[
['What are standard hours?','The handbook draft sets 7:00 AM to 5:00 PM, Monday to Friday, local time. The wording is still being finalised, so ask leadership before you rely on it.'],
['How do I request PTO?','Add it in the PTO folder on your desk page and leadership approves it there. Ask at least two weeks ahead, and put it on the shared calendar.'],
['How much PTO do I get?','The handbook draft gives full-time staff 10 days a year, 15 for senior roles as set in the offer letter, plus a paid winter closure of about two weeks. It is granted each January, prorated for new hires, and does not roll over.'],
['What are the holidays?','New Year’s Day, Memorial Day, Independence Day, Labor Day, Thanksgiving and the day after. Christmas and New Year fall inside the winter closure. A floating holiday is being finalised, ask leadership.'],
['What about sick time?','It is separate from PTO, at least 5 days a year. It covers your own illness or care, a family member’s, or a medical appointment. Washington accrual rules apply to Washington staff; see the handbook.'],
['What is the Sabbath?','Eden rests from Friday sunset to Saturday sunset. No meetings are booked and no work is expected. Client emergencies go to leadership. Taking part in any faith practice is never required.'],
['What do I do on an ice or snow day?','If roads are unsafe, do not drive. Tell your manager by 7:00 AM and work from home. Leadership calls an office closure in the team channel by 6:30 AM.'],
]],
['Help, tools and money out',[
['Who do I ask for IT, Crelate or CloudTalk access?','Open a ticket. IT requests, leads, travel and reimbursements go through a ticket, not a text.'],
['Can I get reimbursed?','Ask before you spend. Submit receipts through a ticket within 30 days. Meal limits are being finalised, ask leadership.'],
['How does travel to Boise work?','Book nothing yet. The travel policy is being finalised, ask leadership, and send the request as a ticket.'],
['I need to miss a meeting. What do I do?','Tell the owner at least 24 hours ahead. Afterwards, read the notes and confirm your action items within 24 hours.'],
['Who do I ask about everything else?','Time off: your manager. Training and levels: your trainer, then leadership. Anything else: leadership.'],
]]];
let nq=0;
const faq=FAQ.map(([g,l])=>`<div class="fg"><h3>${g}</h3>${l.map(([q,a])=>(nq++,`<details data-s><summary>${q}</summary><p>${a}</p></details>`)).join('')}</div>`).join('');

const GL=[
['10-5-3-1','Your 10-year dream, 5-year vision, 3-year goal and 1-year plan, with quarterly rocks.'],
['1-3-1','Bring the options: three of them and one recommendation.'],
['BD','Business development: winning the client work.'],
['Big 3','What makes a name a candidate: the match, the money and the motivation.'],
['Camcorder method','How we train: I do, we do, you do.'],
['CLAMPS','What moves a candidate: Location, Advancement, Money, People, Security, each scored 0 to 5.'],
['CloudTalk','Eden’s phone system. Your line and extension live there.'],
['Crelate','Eden’s CRM. Every activity gets logged.'],
['Days at 15','How many of the week’s five days reached 15 RPs.'],
['Depth chart','The names at a client, role by role, for each job order.'],
['Eden Standard','Our four core values: Stewardship, Curiosity, Improvement, Dedication.'],
['Eden University','Our training, in levels 100 to 400.'],
['Flip marketing','On a new job order, market your best candidate to that client’s competitors the same week. After a placement, call the company the person left.'],
['FTI','First-time interview.'],
['GGOTW','Good Guy / Good Gal of the week, named at the Monday Sales Kick Off.'],
['Industry intel','The weekly news sweep: funding, expansions, contracts and leadership moves. Being the consultant.'],
['JO','Job order.'],
['Lockdown call','After the client’s offer call, the recruiter, the client’s recruiter and the candidate confirm the resignation and surface any counteroffer.'],
['LVM','Left voicemail.'],
['MP','Marketing presentation: a call to a hiring authority about a candidate.'],
['MPC','Most placeable candidate: a strong person in a role the market is always looking for.'],
['Must-Dos','The six recruiter standards: plan the week ahead; don’t chase the day; audit your inventory; build your own book; autopsy your work; activity, inventory, skill.'],
['Name Game','Owning the names: who holds each role at each company.'],
['Pod','A small team built around one strong desk, with the work shared inside it.'],
['Power Hour','A protected calling block.'],
['PTC','Presented to client.'],
['Radical candor','Honest feedback that is direct, caring and in the moment.'],
['Ramp','A new hire’s first 90 days, with reviews at days 15, 30, 45, 60 and 75.'],
['Round Table','Where the team reviews the work together: the Monday Sales Kick Off, and the Friday scorecard.'],
['RP','Recruiting presentation: a call to a candidate about an opportunity, logged in Crelate.'],
['Scorecard','Your weekly Friday record: the numbers, candor, Must-Dos, the 42-box card and an autopsy.'],
['Seven Pillars','Eden’s core values, in order: Righteousness, Winning, Accountability, Discipline, Transparency, Growth, Execution.'],
['Submittal','A candidate sent to a client. The packet is the candidate summary plus a cover page against the client’s must-dos.'],
];
const gloss=GL.map(([t,d])=>`<div class="term" data-s><dt>${t}</dt><dd>${d}</dd></div>`).join('');

const M=[
['Monday','Sales Kick Off · Round Table','7:00 PT / 8:00 MT',['Weekend recap','Last week’s wins','Nick’s Good Guy / Good Gal of the week','Job orders: who has which','Elevator pitch: 30 seconds on what you are pitching, so others can watch for the same']],
['Monday','Finance and Admin','Time to come',['Agenda to come']],
['Wednesday','Internal Gut Checks','Time to come',['Must-Dos','Job order progress','PIP review, continued education and training: on track or off track']],
['Wednesday','Headhunter Training','8:00 PT / 9:00 MT',['The week’s training session']],
['Friday','Scorecards','10:00 PT / 11:00 MT',['Scorecards open Thursday 5:00 PM PT','Complete yours before the meeting']],
];
const meet=M.map(([d,n,w,a])=>`<div class="mtg" data-s><div class="when"><b>${d}</b><span>${w}</span></div><div><h3>${n}</h3><ol>${a.map(x=>`<li>${x}</li>`).join('')}</ol></div></div>`).join('');

let html=fs.readFileSync(path.join(here,'template.html'),'utf8');
const sub={FONT:b64('norwester.woff2'),GLOBE:b64('eden-globe.png'),ORG:org,CARDS:cards,QRS:qrs,FAQ:faq,GLOSS:gloss,MEET:meet,HB,NP:String(P.length),NQ:String(nq),NG:String(GL.length)};
html=html.replace(/\{\{(\w+)\}\}/g,(_,k)=>{if(!(k in sub))throw Error(k);return sub[k]});
fs.writeFileSync(path.join(here,'index.html'),html);
fs.writeFileSync(process.env.VC_OUT||'/dev/null',JSON.stringify(Object.fromEntries(P.filter(p=>p.vc).map(p=>[p.k,p.vc]))));
console.log(P.length,'people',nq,'questions',GL.length,'terms',html.length,'bytes');
})();
