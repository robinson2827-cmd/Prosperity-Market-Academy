/* Prosperity Market Academy app: state, progress, gamification, routing and views.
 Content lives in js/content/*, activities in js/engine/*. */

const ICON={
 investor:'<svg viewBox="0 0 32 32"><path d="M4 28h24"/><path class="r" d="M4 26C14 25 22 19 28 4"/></svg>',
 trader:'<svg viewBox="0 0 32 32"><path d="M9 5v22M23 4v22"/><rect x="6" y="10" width="6" height="11"/><rect class="r" x="20" y="8" width="6" height="12"/></svg>',
 analyst:'<svg viewBox="0 0 32 32"><path d="M4 6L28 26"/><path class="r" d="M4 26L28 6"/><circle cx="16" cy="16" r="2.5" fill="currentColor"/></svg>',
 bonus:'<svg viewBox="0 0 32 32"><path d="M4 26l8-8 6 4 10-14"/><path class="r" d="M21 8h7v7"/></svg>'
};
const LV=[[0,'Observer'],[400,'Analyst'],[1100,'Associate'],[2000,'Strategist'],[3200,'Market fluent']];
const B=[
 {id:'first',n:'First step',d:'Pass any lesson check',m:'1'},
 {id:'perfect',n:'Clean sheet',d:'Score 3/3 on a lesson check',m:'3/3'},
 {id:'master',n:'Mastery',d:'Pass a module mastery check',m:'80%'},
 {id:'reflect',n:'Reflective learner',d:'Write reflections for 3 modules',m:'R3'},
 {id:'eq',n:'Equilibrium',d:'Finish the supply and demand lab',m:'S/D'},
 {id:'comp',n:'Compounder',d:'Finish the compounding lab',m:'72'},
 {id:'desk',n:'Analyst desk',d:'Finish the analyst lab',m:'P/E'},
 {id:'div',n:'Diversifier',d:'Finish the portfolio lab',m:'60/40'},
 {id:'daily',n:'Daily habit',d:'Answer a daily challenge',m:'D'},
 {id:'streak',n:'On a roll',d:'Learn three days in a row',m:'3d'},
 {id:'charts',n:'Chart reader',d:'Finish every chart exercise',m:'9'},
 {id:'grad',n:'Investor foundations',d:'Finish everything ready in Course 1',m:'C1'}
];
const LABB={markets:'eq',money:'comp',reading:'desk',risk:'div'};
const COHORT=[['Avery K.',1840],['Jordan M.',1520],['Sam R.',1310],['Priya N.',980],['Leo T.',760],['Mina S.',540],['Chris D.',310]];
const LEGACY={hub:'home',markets:'investor-2',money:'investor-1',reading:'investor-6',risk:'investor-10'};

/* ---------- state ---------- */
let S;
const KEY='ticker-academy-v1';
const fresh=()=>({xp:0,mods:{},labs:{},ex:{},badges:[],days:[],daily:'',dailyOk:false,sel:{},runs:[],mastery:{},notes:{},last:''});
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function loadLS(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
const level=x=>{let i=0;LV.forEach((l,j)=>{if(x>=l[0])i=j});return{i,name:LV[i][1],cur:LV[i][0],next:LV[i+1]?.[0],nextName:LV[i+1]?.[1]}};
function streak(){const d=new Set(S.days);let o=d.has(today())?0:-1,n=0;while(d.has(today(o))){n++;o--}return n}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);

/* ---------- module structure and progress ---------- */
const vkey=(m,k)=>`${m.id}-v${k+1}`,vidsOk=m=>m.vids.map((v,k)=>[v,vkey(m,k)]).filter(([,id])=>typeof VIDEOS!=='undefined'&&VIDEOS[id]&&(VIDEOS[id].yt||VIDEOS[id].bunny||VIDEOS[id].src&&VIDEOS[id].vtt));
const left=m=>m.lessons.length-m.covL.length+m.acts.length-m.covA.length+m.vids.length-vidsOk(m).length;
const isBuilt=m=>m.built.lessons.length+m.built.labs.length+m.built.ex.length>0;
const mqs=m=>m.built.lessons.flatMap(id=>LESSONS[id].quiz.map((q,qi)=>({...q,lid:id,qi})));
function steps(m){
 const b=m.built,s=[{k:'intro',t:'Start here',s:'The big question and your goals'}];
 b.lessons.forEach(id=>s.push({k:'lesson',id,t:LESSONS[id].t,s:`Learn it · ${LESSONS[id].min} min`}));
 if(isBuilt(m))vidsOk(m).forEach(([t,id])=>s.push({k:'video',id,t,s:'Watch it · animated video'}));
 b.labs.forEach(id=>s.push({k:'lab',id,t:LABINFO[id].t,s:'Build it · interactive lab'}));
 b.ex.forEach(id=>s.push({k:'ex',id,t:EXINFO[id].t,s:EXINFO[id].il?'Find it · practice chart':'Find it · real chart'}));
 if(b.lessons.length)s.push({k:'mastery',t:'Mastery check',s:'Show it · 80% to pass'});
 if(isBuilt(m))s.push({k:'reflect',t:'Reflect',s:'Explain your thinking'});
 s.forEach(x=>{if(['lesson','lab','ex'].includes(x.k)){x.lock=!ACCESS.has(x.k,x.id);if(x.lock)x.s+=ACCESS.isFree(m,x.k,x.id)?' · free with an account':' · locked'}});
 s.forEach(x=>{if(x.k==='video'&&VIDEOS[x.id].bunny&&!ACCESS.canWatch(m,x.id)){x.lock=true;x.s+=ACCESS.isFree(m,'video',x.id)?' · free with an account':' · locked'}});
 const mi=s.find(x=>x.k==='mastery');if(mi&&b.lessons.some(id=>!ACCESS.has('lesson',id))){mi.lock=true;mi.s+=' · locked'}
 const rf=s.find(x=>x.k==='reflect');if(rf&&s.every(x=>!['lesson','lab','ex'].includes(x.k)||x.lock)){rf.lock=true;rf.s+=' · locked'}
 s.push({k:'summary',t:isBuilt(m)?'Summary and vocabulary':'What this module will cover',s:isBuilt(m)?'Review and what comes next':'Planned lessons and activities'});
 return s;
}
function stepDone(m,st){
 if(st.k==='lesson')return(S.mods[st.id]||0)>=2;
 if(st.k==='lab')return!!S.labs[st.id];
 if(st.k==='ex')return!!S.ex[st.id];
 if(st.k==='mastery')return(S.mastery[m.id]||0)>=80;
 if(st.k==='reflect')return(S.notes[m.id]||'').trim().length>=40;
 return null;
}
const counted=m=>steps(m).filter(st=>stepDone(m,st)!==null);
const modProg=m=>{const c=counted(m);return c.length?c.filter(st=>stepDone(m,st)).length/c.length:0};
const courseItems=c=>c.mods.flatMap(m=>counted(m).map(st=>stepDone(m,st)));
const courseProg=c=>{const a=courseItems(c);return a.length?a.filter(Boolean).length/a.length:0};
const status=m=>{if(!isBuilt(m))return['plan','Planned'];const p=modProg(m);return p===1?['done','Complete']:['ready',p>0?'In progress':'Ready to learn']};
function nextItem(){
 const order=S.last&&modById(S.last)?[modById(S.last),...MODS]:MODS;
 for(const m of order){if(!isBuilt(m))continue;const s=steps(m);for(let i=0;i<s.length;i++)if(stepDone(m,s[i])===false&&!s[i].lock)return{m,i,t:s[i].t}}
 return null;
}

/* ---------- gamification ---------- */
function award(n,why){
 const before=level(S.xp).i;S.xp+=n;
 if(!S.days.includes(today()))S.days.push(today());
 toast(`<b>+${n} XP</b> · ${why}`);
 const after=level(S.xp);
 if(after.i>before){toast(`Level up: <b>${after.name}</b>`);burst()}
 badges();save();chrome();
}
function badges(){
 const has={first:Object.values(S.mods).some(v=>v>=2),perfect:Object.values(S.mods).some(v=>v===3),daily:!!S.dailyOk,streak:streak()>=3,
  master:Object.values(S.mastery).some(v=>v>=80),reflect:Object.values(S.notes).filter(t=>t.trim().length>=40).length>=3,
  charts:Object.keys(EXINFO).every(k=>S.ex[k]),grad:courseProg(COURSES[0])===1};
 for(const k in LABB)has[LABB[k]]=!!S.labs[k];
 B.forEach(b=>{if(has[b.id]&&!S.badges.includes(b.id)){S.badges.push(b.id);toast(`Badge unlocked: <b>${b.n}</b>`);burst()}});
}
let shownXP=null;
function chrome(){
 const el=$('#cxp'),to=S.xp,from=shownXP??to;shownXP=to;
 if(RM||from===to)el.textContent=to;else{const t0=performance.now();const step=t=>{const p=Math.min(1,(t-t0)/700);el.textContent=Math.round(from+(to-from)*p);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
 $('#cst').textContent=streak()+(streak()===1?' day':' days');
 $('#clv').textContent=level(S.xp).name;
}
const NAV=[['home','Home'],['courses','Courses'],['dashboard','Dashboard'],['dictionary','Dictionary'],['achievements','Achievements'],['help','Help'],['pricing','Plans'],['lab','Practice Lab'],['account','Account']];
function nav(r){$('#nav').innerHTML=NAV.filter(([id])=>!(ACCESS.local&&['pricing','lab','account'].includes(id))).map(([id,n])=>`<a href="#${id}"${id===r?' aria-current="page"':''}>${id==='account'&&!ACCESS.info.signed_in?'Sign in':n}</a>`).join('');const cur=$('#nav [aria-current]');if(cur)$('#nav').scrollLeft=cur.offsetLeft-$('#nav').offsetLeft-24}
const bar=p=>`<div class="bar"><i data-w="${Math.round(p*100)}"></i></div>`;
const chip=m=>{const[k,t]=status(m);return `<span class="st ${k}">${t}</span>`};

/* ---------- dictionary links ---------- */
const TERMS=GLOSSARY.flatMap(g=>[g.t,...(g.a||[])].map(w=>({w,id:g.id}))).sort((a,b)=>b.w.length-a.w.length);
const TRE=new RegExp('(?<![\\w-])('+TERMS.map(x=>x.w.replace(/[.*+?^${}()|[\]\\/]/g,'\\$&')).join('|')+')(?![\\w-])','gi');
function linkTerms(text,used){return text.replace(TRE,w=>{const hit=TERMS.find(x=>x.w.toLowerCase()===w.toLowerCase());if(!hit||used.has(hit.id))return w;used.add(hit.id);return `<button class="term" data-act="term" data-term="${hit.id}">${w}</button>`})}
const termsIn=text=>{const u=new Set();linkTerms(text,u);return u};
const gloss=id=>GLOSSARY.find(g=>g.id===id);

/* ---------- views ---------- */
function home(){
 const lv=level(S.xp),p=lv.next?(S.xp-lv.cur)/(lv.next-lv.cur):1,nx=nextItem(),st=streak();
const pool=Object.entries(LESSONS).filter(([,l])=>l.quiz).flatMap(([id,l])=>l.quiz.map(q=>({...q,c:(MODS.find(m=>m.built.lessons.includes(id))||{}).t||l.t})));
 const h=[...today()].reduce((a,ch)=>(a*31+ch.charCodeAt(0))%9973,7),dq=pool.length?pool[h%pool.length]:null,doneToday=S.daily===today();
 return `<section class="band crest" aria-labelledby="crest-h"><div class="wrap"><svg class="sprout" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#d4af37" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M24 44V22"/><path d="M24 26c0-8-6-13-15-13 0 8 6 13 15 13z"/><path d="M24 21c0-8 6-14 15-14 0 9-6 14-15 14z"/></g></svg>
  <h1 id="crest-h">Prosperity</h1><p class="sub">MARKET ACADEMY</p><p class="lines">INVESTING · TRADING · FINANCIAL EDUCATION</p><hr><p class="tag">Commit. Learn. Grow. Prosper.</p>
  <blockquote><p>“Commit thy works unto the LORD, and thy thoughts shall be established.”</p><cite>PROVERBS 16:3</cite></blockquote></div></section>
 <section class="band hero"><div class="wrap">
  <div class="readout"><p class="k">Your progress</p>
   <div class="ringwrap">${ring(p)}<div class="rv"><b>${S.xp}</b><span>XP earned</span></div></div>
   <h2 class="lvn">${lv.name}</h2><p>${lv.next?`${lv.next-S.xp} XP to ${lv.nextName}`:'Top level reached.'}</p>
   ${nx?`<button class="go" data-act="next" data-m="${nx.m.id}" data-i="${nx.i}">Continue: ${esc(nx.t)}</button>`:`<a class="go" href="#courses">Browse the course catalog</a>`}
   <div class="mini"><span>Streak <b>${st} ${st===1?'day':'days'}</b></span><span>Badges <b>${S.badges.length} of ${B.length}</b></span></div>
  </div>
  <div class="strips"><p class="k">Financial markets, explained for everyone</p><h2>You do not need to be a financial expert to begin.</h2>
   <p>These ideas are learnable. Learn it, see it, build it, then try it yourself on real charts, at your own pace. No hype, no tips, no promises of profit.</p>
   ${COURSES.map(c=>{const b=c.mods.filter(isBuilt).length;return `<a class="strip" href="#${c.id}"><span class="ico">${ICON[c.id]}</span><div><small>${c.n<4?"Course "+c.n:"Bonus course"} · ${c.level}</small><b>${c.name}</b><small>${c.mods.length} modules · ${b?`${b} ready to learn`:'in development'}</small>${bar(courseProg(c))}</div><span class="pct">${Math.round(courseProg(c)*100)}%</span></a>`}).join('')}
  </div></div></section>
  <div class="tape" aria-hidden="true"><div>${[['Spread','$0.10','bid 49.95 / ask 50.05'],['Rule of 72','9 yrs','to double at 8%'],['Real return','\u22122%','4% savings, 6% inflation'],['P/E','20\u00d7','$40 price, $2 EPS'],['Drawdown','\u221225%','$120k to $90k'],['Equation','A = L + E','always balances'],['Gross margin','40%','$200M revenue, $120M COGS']].map(t=>`<span><b>${t[0]}</b> <em>${t[1]}</em> ${t[2]}</span>`).join('').repeat(2)}</div></div>
  <section class="band two"><div class="wrap">
   <div><h2>Daily challenge</h2><p class="k">One question a day from across the lessons. One attempt, 25 XP.</p>
    ${dq?`<div class="daily"><span class="tag">${esc(dq.c)}</span>
     <fieldset><legend>${dq.q}</legend>${order(dq.o.length,today()+dq.q).map(i=>`<button class="opt" data-act="daily" data-o="${i}" data-a="${dq.a}"${doneToday?' disabled':''}>${dq.o[i]}</button>`).join('')}<p class="why"${doneToday?'':' hidden'}>${doneToday?(S.dailyOk?'Answered correctly today. ':'Answered today. ')+'The answer: '+dq.o[dq.a]+'. '+dq.w+' Come back tomorrow for a new one.':''}</p></fieldset>
    </div>`:`<div class="daily"><p>${ACCESS.info.signed_in?'Open a lesson to add its questions to the daily challenge.':'<a href="#account">Create a free account</a> to get a daily question from the introductory lessons.'}</p></div>`}</div>
   <div><h2>How every module works</h2><ol class="flow">${[['Learn it','Short, plain-language lessons'],['See it','Visual examples and charts'],['Build it','Labs where you move the numbers'],['Find it','Spot the idea on real charts'],['Show it','A mastery check at 80%'],['Reflect','Explain your thinking in your own words']].map(f=>`<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('')}</ol>
    <p class="note">Animated videos, the trading simulators and the later courses are still being built. Anything not ready is labelled "Planned".</p></div>
  </div></section>`;
}

function catalog(){
 return `<section class="band chead"><div class="wrap"><h1>Course catalog</h1><p>Three learning paths and a bonus course, 42 modules in all. Start with The Independent Investor: it is useful even if you never trade.</p></div></section>
 <section class="band"><div class="wrap cat">${COURSES.map(c=>`<article class="ccard"><a class="chd" href="#${c.id}"><span class="ico">${ICON[c.id]}</span><div><small>${c.level}</small><b>${c.name}</b><small>${c.sub}</small></div></a>
  <ol class="mlist">${c.mods.map(m=>`<li><a href="#${m.id}"><span class="mn">${m.n}</span><span>${m.t}</span>${chip(m)}</a></li>`).join('')}</ol></article>`).join('')}</div></section>`;
}

function coursePage(c){
 return `<section class="band chead"><div class="wrap"><a class="back" href="#courses">Course catalog</a>
  <div class="ch"><span class="ico">${ICON[c.id]}</span><div><p class="k">${c.n<4?'Course '+c.n:'Bonus course'} · ${c.level}</p><h1>${c.name}</h1><p>${c.sub}</p></div>
  <div class="cring">${ring(courseProg(c))}<div class="rv"><b>${Math.round(courseProg(c)*100)}%</b></div></div></div>
  <p class="out"><b>Purpose</b> ${c.purpose}</p></div></section>
 <section class="band"><div class="wrap mods">${c.mods.map(m=>{const b=m.built,ready=[b.lessons.length&&`${b.lessons.length} lesson${b.lessons.length>1?'s':''}`,b.labs.length&&`${b.labs.length} lab${b.labs.length>1?'s':''}`,b.ex.length&&`${b.ex.length} chart exercise${b.ex.length>1?'s':''}`].filter(Boolean).join(', ');
  return `<a class="mcard ${status(m)[0]}" href="#${m.id}"><div class="mtop"><span class="mn">${m.n}</span>${chip(m)}</div><b>${m.t}</b><p>${m.eq}</p><small>${ready?'Ready now: '+ready:`${m.lessons.length} lessons and ${m.acts.length} activities planned`}</small>${isBuilt(m)?bar(modProg(m)):''}</a>`}).join('')}</div></section>`;
}

let quizAns={};
function quizHTML(key,qs){return `<div data-quiz="${key}">${qs.map((q,qi)=>`<fieldset><legend>${qi+1}. ${q.q}</legend>${order(q.o.length,key+qi+q.q).map(oi=>`<button class="opt" data-act="ans" data-q="${qi}" data-o="${oi}">${q.o[oi]}</button>`).join('')}<p class="why" hidden></p></fieldset>`).join('')}<div class="qres"></div></div>`}

function stepBody(m,st,i,all){
 if(st.lock)return lockedBody(m,st);
 if(st.k==='intro'){const b=m.built;
  return `<p class="k">Module ${m.n} · ${m.c.name}</p><h2>${m.t}</h2><aside class="eq"><small>Essential question</small><b>${m.eq}</b></aside>
   ${m.why?`<p>${m.why}</p>`:''}
   ${m.obj?`<h3>By the end you will be able to</h3><ul class="goals">${m.obj.map(o=>`<li>${o}</li>`).join('')}</ul>`:''}
   ${isBuilt(m)?`<h3>Ready in this module now</h3><ul class="goals">${all.slice(1,-1).map(s=>`<li>${s.t} <small>${s.s}</small></li>`).join('')}</ul>${left(m)?`<p class="note">${left(m)} more lessons, activities and videos for this module are planned; see the last step for the list.</p>`:''}`
    :`<div class="planned"><b>This module is planned and not built yet.</b> You can read what it will cover in the next step. Start with a module marked "Ready to learn" in the meantime.</div>`}`}
 if(st.k==='lesson'){const l=LESSONS[st.id],best=S.mods[st.id],used=new Set();
  return `<p class="k">Learn it · ${l.min} min read${best!=null?` · best score ${best}/3`:''}</p><h2>${l.t}</h2>${l.body.map(p=>`<p>${linkTerms(p,used)}</p>`).join('')}
   ${SIMPLE[st.id]?`<button class="btn ghost" data-act="simple" aria-expanded="false">Explain it more simply</button><div class="simple" hidden><b>In plain words</b><p>${SIMPLE[st.id]}</p></div>`:''}
   <aside class="so"><b>So what</b>${l.so}</aside>
   <h3>Check your understanding</h3><p class="k">Pass with 2 of 3 for 100 XP. A perfect score adds 50. Tap any underlined word for its meaning.</p>${quizHTML('L:'+st.id,l.quiz)}`}
 if(st.k==='video'){const v=VIDEOS[st.id];
  return `<p class="k">Watch it · animated video</p><h2>${esc(st.t)}</h2>${v.bunny?`<div class="vid vidwait" id="vidroot" role="status">Loading the video…</div><div id="vidtr"></div>`:v.yt?`<iframe class="vid" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.yt)}?rel=0" title="${esc(st.t)}" allow="encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>`:`<video class="vid" controls preload="metadata" src="${esc(v.src)}"><track kind="captions" srclang="en" label="English" src="${esc(v.vtt)}" default></video>`}${v.tr?`<p><a href="${esc(v.tr)}">Read the transcript</a></p>`:''}<p class="note">Videos explain ideas; any charts in them are labelled as synthetic or historical, and nothing in them is a prediction or financial advice.</p>`}
 if(st.k==='lab'){const l=LABINFO[st.id];
  return `<p class="k">Build it · interactive lab</p><h2>${l.t}</h2><p>${l.brief}</p><div class="challenge${S.labs[st.id]?' done':''}" id="chal"><b>Challenge</b><span>${l.goal}</span><span class="state">${S.labs[st.id]?'Complete':'+150 XP'}</span></div><div id="labroot"></div>`}
 if(st.k==='ex'){const e=EXINFO[st.id];
  return `<p class="k">Find it · ${e.il?'illustrative chart':'real market data'}</p><h2>${e.t}</h2><p>${e.brief}</p><div class="challenge${S.ex[st.id]?' done':''}" id="chal"><b>Challenge</b><span>${e.goal}</span><span class="state">${S.ex[st.id]?'Complete':'+100 XP'}</span></div><div id="exroot"></div>`}
 if(st.k==='mastery'){const qs=mqs(m),need=Math.ceil(qs.length*.8),best=S.mastery[m.id];
  return `<p class="k">Show it · mastery check${best!=null?` · best ${best}%`:''}</p><h2>Mastery check</h2><p>${qs.length} questions from every lesson in this module. Get ${need} or more right (80%) to pass and earn 100 XP. If you miss one, you will see why and which lesson to review. You can retry as often as you like.</p>${quizHTML('M:'+m.id,qs)}`}
 if(st.k==='reflect')return `<p class="k">Reflect</p><h2>Explain your thinking</h2><p>Writing it down is how you find out what you really understand. Answer in your own words; this stays in your browser.</p>
   <ol class="goals"><li>Answer the essential question: <b>${m.eq}</b></li><li>Which activity was hardest, and what mistake did you make?</li><li>What will you do differently next time?</li></ol>
   <label for="note" class="k">Your reflection</label><textarea id="note" rows="7" placeholder="Start writing...">${esc(S.notes[m.id]||'')}</textarea>
   <p class="note" id="notest">${(S.notes[m.id]||'').trim().length>=40?'Saved. You can keep editing.':'Write at least a few sentences (40 characters) to complete this step. It saves as you type.'}</p>`;
 /* summary */
 const voc=new Set();
 const openL=m.built.lessons.filter(id=>ACCESS.has('lesson',id));
 openL.forEach(id=>LESSONS[id].body.forEach(p=>termsIn(p).forEach(t=>voc.add(t))));
 const li=(arr,cov)=>arr.map(t=>cov.includes(t)?`<li class="cv">${t} <small>covered</small></li>`:`<li>${t}</li>`).join('');
 const planned=`<h3>Lessons</h3><ul class="plist">${li(m.lessons,m.covL)}</ul><h3>Activities</h3><ul class="plist">${li(m.acts,m.covA)}</ul>${m.vids.length?`<h3>Animated videos</h3><ul class="plist">${m.vids.map((t,k)=>vidsOk(m).some(x=>x[1]===vkey(m,k))?`<li class="cv">${t} <small>ready</small></li>`:`<li>${t} <small>planned</small></li>`).join('')}</ul>`:''}`;
 if(!isBuilt(m))return `<p class="k">Planned module</p><h2>What this module will cover</h2><aside class="eq"><small>Essential question</small><b>${m.eq}</b></aside>${planned}<p class="note">None of this module is built yet. Each lesson will include an explanation, a visual demonstration, a guided activity and a chance to try it yourself.</p>`;
 return `<p class="k">Summary</p><h2>What you learned</h2><ul class="goals">${openL.map(id=>`<li><b>${LESSONS[id].t}:</b> ${LESSONS[id].so}</li>`).join('')}${openL.length<m.built.lessons.length?`<li>${m.built.lessons.length-openL.length} more lesson${m.built.lessons.length-openL.length>1?'s':''} in this module ${m.built.lessons.length-openL.length>1?'are':'is'} locked. <a href="#pricing">See the plans</a>.</li>`:''}${m.built.ex.length&&!m.built.lessons.length?'<li>You practised reading real and illustrative charts. Patterns describe what happened; they never guarantee what comes next.</li>':''}</ul>
  ${voc.size?`<h3>Vocabulary review</h3><div class="voc">${[...voc].map(id=>`<button class="term" data-act="term" data-term="${id}">${gloss(id).t}</button>`).join('')}</div>`:''}
  ${left(m)?`<details class="later"><summary>The full module plan: ${left(m)} items still being built</summary>${planned}<p class="note">Items marked “covered” are taught by the lessons and activities in this module now.</p></details>`:''}`;
}

function modulePage(m){
 const all=steps(m),sel=Math.min(S.sel[m.id]??0,all.length-1),st=all[sel],ms=m.c.mods,mi=ms.indexOf(m);
 const dot=(s,i)=>{const d=stepDone(m,s);return s.lock&&!d?'\u{1F512}':d?'\u2713':s.k==='intro'?'\u2605':s.k==='summary'?'\u2261':s.k==='video'?'\u25B7':s.k==='lab'?'\u25B6':s.k==='ex'?'\u2197':s.k==='mastery'?'\u2691':s.k==='reflect'?'\u270E':i};
 const prev=sel>0?`<button class="btn ghost" data-act="step" data-i="${sel-1}">\u2190 ${esc(all[sel-1].t)}</button>`:mi>0?`<a class="btn ghost" href="#${ms[mi-1].id}">\u2190 Module ${mi}</a>`:'<span></span>';
 const next=sel<all.length-1?`<button class="btn" data-act="step" data-i="${sel+1}">${esc(all[sel+1].t)} \u2192</button>`:mi<ms.length-1?`<a class="btn" href="#${ms[mi+1].id}">Next module: ${esc(ms[mi+1].t)} \u2192</a>`:`<a class="btn" href="#${m.c.id}">Back to the course \u2192</a>`;
 return `<section class="band chead"><div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="#courses">Courses</a> / <a href="#${m.c.id}">${m.c.name}</a> / <span>Module ${m.n}</span></nav>
  <div class="ch"><span class="ico">${ICON[m.c.id]}</span><div><p class="k">Module ${m.n} of ${ms.length} ${chip(m)}</p><h1>${m.t}</h1><p>${m.eq}</p></div>
  ${isBuilt(m)?`<div class="cring">${ring(modProg(m))}<div class="rv"><b>${Math.round(modProg(m)*100)}%</b></div></div>`:''}</div></div></section>
 <section class="band cbody"><div class="wrap">
  <nav class="steps" aria-label="Module steps">${all.map((s,i)=>`<button data-act="step" data-i="${i}"${i===sel?' aria-current="step"':''} class="${stepDone(m,s)?'ok':''}"><span class="dot">${dot(s,i)}</span><span><b>${esc(s.t)}</b><small>${s.s}</small></span></button>`).join('')}</nav>
  <article class="panel">${stepBody(m,st,sel,all)}<div class="pn">${prev}${next}</div></article></div></section>`;
}

function dashboard(){
 const built=MODS.filter(isBuilt),items=built.flatMap(m=>counted(m).map(st=>stepDone(m,st))),done=items.filter(Boolean).length,nx=nextItem();
 const cur=S.last&&modById(S.last)?modById(S.last):(nx?nx.m:built[0]);
 const weak=[...Object.entries(S.mods).filter(([id,v])=>LESSONS[id]&&v<3).map(([id,v])=>({t:LESSONS[id].t,w:`best ${v}/3 on the lesson check`,m:MODS.find(m=>m.built.lessons.includes(id))})),
  ...Object.entries(S.mastery).filter(([id,v])=>v<80).map(([id,v])=>({t:modById(id).t,w:`mastery ${v}%, 80% needed`,m:modById(id)}))];
 const notes=Object.entries(S.notes).filter(([id,t])=>t.trim().length>=40);
 return `<section class="band chead"><div class="wrap"><h1>Your dashboard</h1><p>Everything you have done so far, and what to do next. Progress is saved in this browser.</p></div></section>
 <section class="band"><div class="wrap">
  <div class="big dash"><div><small>Overall progress</small><b>${items.length?Math.round(done/items.length*100):0}%</b><small>${done} of ${items.length} ready activities</small></div><div><small>Level</small><b>${level(S.xp).name}</b><small>${S.xp} XP</small></div><div><small>Streak</small><b>${streak()} ${streak()===1?'day':'days'}</b><small>${S.days.length} learning ${S.days.length===1?"day":"days"}</small></div><div><small>Badges</small><b>${S.badges.length} of ${B.length}</b><small><a href="#achievements">See all</a></small></div></div>
  <div class="dgrid">
   <div class="panel"><h2>Continue learning</h2>${nx?`<p>Current module: <b>${cur.c.name}, module ${cur.n}: ${cur.t}</b></p><button class="go" data-act="next" data-m="${nx.m.id}" data-i="${nx.i}">Continue: ${esc(nx.t)}</button>`:'<p>You have finished everything that is ready. New modules are on the way.</p>'}
    <h3>Areas to improve</h3>${weak.length?`<ul class="goals">${weak.map(w=>`<li><a href="#${w.m.id}">${w.t}</a> <small>${w.w}</small></li>`).join('')}</ul>`:'<p class="note">Nothing flagged yet. Lessons you score under 3/3 and mastery checks under 80% will show here.</p>'}
    <h3>Your reflections</h3>${notes.length?`<ul class="goals">${notes.map(([id,t])=>`<li><a href="#${id}">${modById(id).t}</a> <small>${esc(t.trim().slice(0,90))}${t.trim().length>90?'\u2026':''}</small></li>`).join('')}</ul>`:'<p class="note">Reflections you write at the end of each module appear here.</p>'}</div>
   <div class="panel"><h2>Module completion</h2><div class="scroll"><table class="stack"><thead><tr><th>Module</th><th>Progress</th><th>Mastery</th></tr></thead><tbody>${built.map(m=>`<tr><td><a href="#${m.id}">${m.c.n}.${m.n} ${m.t}</a></td><td>${Math.round(modProg(m)*100)}%</td><td>${m.built.lessons.length?(S.mastery[m.id]!=null?S.mastery[m.id]+'%':'Not taken'):'No check yet'}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">Only modules with ready content are listed. Saved portfolios, trading plans, journal entries, simulator results and certificates will appear here once those tools are built.</p>
    <p><a href="#cohort">See the pilot cohort board (sample data)</a></p></div>
  </div></div></section>`;
}

function dictionary(){
 const letters=[...new Set(GLOSSARY.map(g=>g.t[0].toUpperCase()))].sort();
 return `<section class="band chead"><div class="wrap"><h1>Financial dictionary</h1><p>${GLOSSARY.length} terms in plain language. Every underlined word in a lesson opens its entry here without leaving the page.</p>
  <label class="k" for="dq">Search the dictionary</label><input id="dq" type="search" placeholder="Try: spread, ETF, drawdown" autocomplete="off"></div></section>
 <section class="band"><div class="wrap"><nav class="az" aria-label="Jump to letter">${letters.map(l=>`<a href="#dictionary" data-act="az" data-l="${l}">${l}</a>`).join('')}</nav>
  <dl class="gl" id="gl">${[...GLOSSARY].sort((a,b)=>a.t.localeCompare(b.t)).map(g=>`<div id="g-${g.id}" data-s="${esc((g.t+' '+(g.a||[]).join(' ')+' '+g.d).toLowerCase())}"><dt>${g.t}${g.a?` <small>${g.a.join(', ')}</small>`:''}</dt><dd>${g.d}</dd></div>`).join('')}</dl>
  <p class="note" id="dnone" hidden>No matching terms. Try a shorter word.</p></div></section>`;
}

function achievements(){
 const lv=level(S.xp);
 return `<section class="band chead"><div class="wrap"><h1>Achievements</h1><p>Badges reward learning and discipline: finishing lessons, passing checks, reflecting and coming back. Never risk-taking or profit.</p></div></section>
 <section class="band two"><div class="wrap"><div><h2>Badges</h2><p class="k">${S.badges.length} of ${B.length} unlocked</p><div class="badges">${B.map(b=>{const on=S.badges.includes(b.id);return `<div class="badge${on?'':' off'}">${medal(b,on)}<b>${b.n}</b><small>${b.d}</small></div>`}).join('')}</div></div>
 <div><h2>Levels</h2><ol class="ladder">${LV.map((l,i)=>`<li class="${i<=lv.i?'y':''}"><b>${l[1]}</b><small>${l[0].toLocaleString('en-US')} XP</small></li>`).join('')}</ol>
  <h3>How to earn XP</h3><ul class="goals"><li>Pass a lesson check: 100 XP, plus 50 for a perfect score</li><li>Finish a lab: 150 XP</li><li>Finish a chart exercise: 100 XP</li><li>Pass a mastery check: 100 XP</li><li>Write a reflection: 25 XP</li><li>Daily challenge: 25 XP</li></ul></div></div></section>`;
}

function cohort(){
 const rows=[...COHORT,['You',S.xp]].sort((a,b)=>b[1]-a[1]);
 return `<section class="band chead"><div class="wrap"><a class="back" href="#dashboard">Dashboard</a><h1>Pilot cohort</h1><p>Ranked by XP earned from learning, never by trading results. Only first names and initials are shown.</p><small>Sample cohort data for the demo.</small></div></section>
 <section class="band"><div class="wrap"><div class="scroll"><table><thead><tr><th>Rank</th><th>Learner</th><th>XP</th><th>Level</th></tr></thead><tbody>${rows.map((r,i)=>`<tr${r[0]==='You'?' class="me"':''}><td class="rank">${i+1}</td><td>${r[0]}</td><td>${r[1].toLocaleString('en-US')}</td><td>${level(r[1]).name}</td></tr>`).join('')}</tbody></table></div></div></section>`;
}

function help(){
 const F=[['Do I need to know anything about finance first?','No. Every lesson assumes you are starting from zero, explains ideas in everyday words first, then teaches the official term.'],
  ['Will this academy make me money?','No course can promise that, and this one never will. The goal is understanding and good decisions: knowing how markets work, how to manage risk, and when not to invest or trade.'],
  ['Is this financial advice?','No. It is education. Nothing here tells you what to buy or sell.'],
  ['Where is my progress saved?','In this browser on this device. Clearing your browser data, or switching device, starts you fresh.'],
  ['Are the charts real?','Chart exercises marked "real market data" use historical Apple and S&P 500 prices. Ones marked "illustrative" are drawn for teaching. Labs use stated assumptions and are not forecasts.'],
  ['Why do some modules say "Planned"?','The academy is being built in phases. Planned modules show what they will cover but have no lessons yet, so nothing unfinished is presented as ready.'],
  ['I am under 18. Can I use this?','Yes. All practice here is simulated. Real investing for minors needs an adult and a custodial account.'],
  ['Can I use a keyboard or screen reader?','Yes. Every activity works with taps or the keyboard as well as the mouse, and animations stop if your device asks for reduced motion.']];
 return `<section class="band chead"><div class="wrap"><h1>About and help</h1><p>Prosperity Market Academy exists to make financial markets understandable for everyday people, without jargon, gatekeeping or hype. Students learn to think for themselves rather than follow signals or gurus.</p></div></section>
 <section class="band"><div class="wrap faq">${F.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>`;
}

/* ---------- dictionary panel ---------- */
function openTerm(id){const g=gloss(id);if(!g)return;const d=$('#dict');d.querySelector('h2').textContent=g.t;d.querySelector('p').textContent=g.d;d.querySelector('a').href='#dictionary';d.querySelector('a').dataset.go=g.id;d.hidden=false;d.querySelector('button').focus()}
function closeTerm(){$('#dict').hidden=true}

/* ---------- rendering ---------- */
function route(){const r=(location.hash.slice(1)||'home').split('?')[0];if(LEGACY[r]){location.replace('#'+LEGACY[r]);return null}return r}
function render(){
 const r=route();if(r===null)return;
 const c=COURSES.find(x=>x.id===r),m=modById(r);
 nav(c||m||r==='courses'?'courses':r==='cohort'?'dashboard':NAV.some(n=>n[0]===r)?r:'home');quizAns={};closeTerm();
 if(m){S.last=m.id;save()}
 if(m&&!ACCESS.moduleReady(m)){$('#main').innerHTML='<p class="band" role="status">Opening the module…</p>';ACCESS.loadModule(m).then(()=>{if(route()===r)render()},e=>{$('#main').innerHTML=`<p class="band" role="alert">This module could not be loaded: ${esc(e.message)}. Check your connection and reload the page.</p>`});return}
 const view=m?modulePage(m):c?coursePage(c):({courses:catalog,dashboard,dictionary,achievements,cohort,help,pricing,account,lab:labPage,reset:resetPage}[r]||home)();
 $('#main').innerHTML=`<div class="view">${view}</div>`;
 document.title=(m?m.t:c?c.name:(NAV.find(n=>n[0]===r)||['','Home'])[1])+' · Prosperity Market Academy';
 if(m){const all=steps(m),st=all[Math.min(S.sel[m.id]??0,all.length-1)];
  if(st.lock){}
  else if(st.k==='lab')LABS[st.id]($('#labroot'),()=>labDone(m,st.id));
  else if(st.k==='video'&&VIDEOS[st.id].bunny)mountVideo(st.id)
  else if(st.k==='ex'){if(MD||EXINFO[st.id].il)EX[st.id]($('#exroot'),()=>exDone(m,st.id));else $('#exroot').textContent='Market data did not load: the file market-data.js is missing or could not be read. It must sit next to index.html with exactly that name.'}
  else if(st.k==='reflect')bindNote(m)}
 if(r==='dictionary')bindDict();
 if(r==='account')bindAccount();if(r==='pricing')bindPricing();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{$$('[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');$$('[data-off]').forEach(e=>e.style.strokeDashoffset=e.dataset.off)}));
 chrome();
}
// A hosted course video: the server checks access and returns a signed link that expires, plus the
// transcript. Nothing here decides access; a refused request shows the server's message.
function mountVideo(id){const root=$('#vidroot');
 if(!ACCESS.sb){root.textContent='This preview copy has no account service, so course videos play only on the live site.';return}
 ACCESS.video(id).then(r=>{if($('#vidroot')!==root)return;
  if(!/^https:\/\/(player|iframe)\.mediadelivery\.net\/embed\//.test(r.url||''))throw new Error('The video link was not valid.');
  root.outerHTML=`<iframe class="vid" src="${esc(r.url)}" title="${esc(r.title||'Course video')}" allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  if(r.transcript)$('#vidtr').innerHTML=`<details class="vidtr"><summary>Read the transcript</summary>${r.transcript.split(/\n{2,}/).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('')}</details>`},
 e=>{if($('#vidroot')!==root)return;root.setAttribute('role','alert');root.textContent=`${e.message} Reload the page to try again.`})}
function markStep(){const b=$('.steps button[aria-current]');if(b){b.classList.add('ok');b.querySelector('.dot').textContent='\u2713'}}
function finish(m,kind,xp,why){const ch=$('#chal');if(ch){ch.classList.add('done');ch.querySelector('.state').textContent='Complete'}markStep();burst();award(xp,why);if(modProg(m)===1)toast(`Module complete: <b>${m.t}</b>`)}
function exDone(m,id){if(S.ex[id])return;S.ex[id]=true;finish(m,'ex',100,EXINFO[id].t+' complete')}
function labDone(m,id){if(S.labs[id])return;S.labs[id]=true;finish(m,'lab',150,LABINFO[id].t+' complete')}
function bindNote(m){const t=$('#note');let tm;t.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{const was=(S.notes[m.id]||'').trim().length>=40;S.notes[m.id]=t.value;const now=t.value.trim().length>=40;
 $('#notest').textContent=now?'Saved. You can keep editing.':'Write at least a few sentences (40 characters) to complete this step. It saves as you type.';
 if(now&&!was&&!S.notesXP?.[m.id]){S.notesXP={...(S.notesXP||{}),[m.id]:1};markStep();award(25,'Reflection saved')}else{badges();save()}},400)})}
function bindDict(){const q=$('#dq');q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let n=0;$$('#gl>div').forEach(d=>{const on=!v||d.dataset.s.includes(v);d.hidden=!on;if(on)n++});$('#dnone').hidden=n>0})}

function onAnswer(b){
 const box=b.closest('[data-quiz]'),key=box.dataset.quiz,[kind,id]=key.split(':'),qi=+b.dataset.q,a=quizAns[key]=quizAns[key]||{};if(qi in a)return;
 const m=modById(location.hash.slice(1)),qs=kind==='L'?LESSONS[id].quiz:mqs(m),q=qs[qi],o=+b.dataset.o,fs=b.closest('fieldset');
 a[qi]=o===q.a;fs.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.o===q.a)x.classList.add('right')});if(o!==q.a)b.classList.add('wrong');
 const w=fs.querySelector('.why');w.hidden=false;
 if(o===q.a)w.textContent='Correct. '+q.w;
 else{const ls=kind==='M'?steps(m).findIndex(s=>s.id===q.lid):-1;
  w.innerHTML=`You chose \u201c${q.o[o]}\u201d. The answer is \u201c${q.o[q.a]}\u201d. ${q.w}${ls>0?` <button class="btn ghost sm" data-act="step" data-i="${ls}">Review: ${esc(LESSONS[q.lid].t)}</button>`:''}`}
 if(Object.keys(a).length<qs.length)return;
 const sc=Object.values(a).filter(Boolean).length,res=box.querySelector('.qres'),all=steps(m),cur=Math.min(S.sel[m.id]??0,all.length-1),nxt=cur+1<all.length?cur+1:null;
 const nextBtn=nxt!=null?`<button class="btn" data-act="step" data-i="${nxt}">Next: ${esc(all[nxt].t)}</button>`:'';
 if(kind==='L'){const prev=S.mods[id]||0;S.mods[id]=Math.max(prev,sc);
  res.innerHTML=`<b>${sc}/3${sc>=2?' · passed':' · 2 of 3 needed to pass'}</b><button class="btn ghost" data-act="step" data-i="${cur}">Retake</button>${sc>=2?nextBtn:''}`;
  let xp=0;if(sc>=2&&prev<2)xp+=100;if(sc===3&&prev<3)xp+=50;
  if(sc>=2)markStep();if(xp){if(sc===3)burst();award(xp,sc===3?'Perfect check':'Lesson passed')}else{badges();save();chrome()}}
 else{const pc=Math.round(sc/qs.length*100),prev=S.mastery[m.id]??-1;S.mastery[m.id]=Math.max(prev,pc);const pass=pc>=80;
  res.innerHTML=`<b>${sc}/${qs.length} · ${pc}%${pass?' · mastery passed':' · 80% needed'}</b><button class="btn ghost" data-act="step" data-i="${cur}">${pass?'Take it again':'Try again'}</button>${pass?nextBtn:''}${pass?'':'<span class="note">Review the lessons linked under the questions you missed, then try again.</span>'}`;
  if(pass)markStep();if(pass&&prev<80){burst();award(100,'Mastery check passed')}else{badges();save();chrome()}}
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,m=modById(location.hash.slice(1));
 if(a==='next'){S.sel[b.dataset.m]=+b.dataset.i;save();if(location.hash==='#'+b.dataset.m)render();else location.hash=b.dataset.m}
 if(a==='step'&&m){S.sel[m.id]=+b.dataset.i;save();render();$('.cbody')?.scrollIntoView({behavior:RM?'auto':'smooth'})}
 if(a==='ans')onAnswer(b);
 if(a==='simple'){const s=b.nextElementSibling,open=s.hidden;s.hidden=!open;b.setAttribute('aria-expanded',open);b.textContent=open?'Hide the simpler version':'Explain it more simply'}
 if(a==='term'){e.preventDefault();openTerm(b.dataset.term)}
 if(a==='dclose')closeTerm();
 if(a==='dgo'){closeTerm();const id=b.dataset.go;if(location.hash==='#dictionary')$('#g-'+id)?.scrollIntoView();else{e.preventDefault();location.hash='dictionary';setTimeout(()=>$('#g-'+id)?.scrollIntoView(),60)}}
 if(a==='az'){e.preventDefault();const d=$$('#gl>div').find(x=>x.querySelector('dt').textContent[0].toUpperCase()===b.dataset.l);d?.scrollIntoView({behavior:RM?'auto':'smooth'})}
 if(a==='daily'){if(S.daily===today())return;const o=+b.dataset.o,ok=o===+b.dataset.a,fs=b.closest('fieldset');
  fs.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.dataset.o===b.dataset.a)x.classList.add('right')});if(!ok)b.classList.add('wrong');
  S.daily=today();S.dailyOk=S.dailyOk||ok;if(!S.days.includes(today()))S.days.push(today());
  const w=fs.querySelector('.why');w.hidden=false;w.textContent=(ok?'Correct. ':'Not this time. ')+'Come back tomorrow for a new question.';
  if(ok)award(25,'Daily challenge');else{badges();save();chrome()}}
});
addEventListener('keydown',e=>{if(e.key==='Escape')closeTerm()});
addEventListener('hashchange',()=>{render();scrollTo({top:0});ACCESS.maybeRefresh(['lab','pricing'].includes(route()))});

async function start(d){
 const base=d&&d.xp!=null?d:loadLS();S=Object.assign(fresh(),base||{});
 window.claude?.hot?.snapshot?.(()=>S);
 try{await ACCESS.init()}catch(e){console.error(e)}
 window.render=render;render();
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
