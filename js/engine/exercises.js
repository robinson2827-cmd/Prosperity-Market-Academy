/* Chart exercises. Each takes (el, done). Keyed by exercise id. Uses window.MD from market-data.js. */
const EX={
'markets-0'(el,done){
 const A=MD.aapl,R=[['2015-07-01','2015-09-30'],['2016-06-27','2016-10-07'],['2016-10-03','2016-12-30']];let k=0,score=0;
 const why={Uptrend:'Higher highs and higher lows: each dip was bought at a higher price than the last.',Downtrend:'Lower highs and lower lows: every rally ran out of buyers sooner than the one before.',Sideways:'Price bounced between a floor and a ceiling with no lasting direction, so the dashed fit line is almost flat.'};
 const round=()=>{const[i0,i1]=span(A.d,...R[k]),c=A.c,chg=c[i1]/c[i0]-1,ans=Math.abs(chg)<.05?'Sideways':chg>0?'Uptrend':'Downtrend';
  el.innerHTML=`<p class="k">Round ${k+1} of 3 · Apple (AAPL), ${fd(A.d[i0])} to ${fd(A.d[i1])}</p><div class="xc"></div><div class="choice">${['Uptrend','Downtrend','Sideways'].map(t=>`<button class="opt">${t}</button>`).join('')}</div><p class="why" hidden></p><div class="qres" id="xres"></div>${note(SRC)}`;
  const ch=pchart(el.querySelector('.xc'),{label:'Apple daily candlestick chart',d:A.d,o:A.o,h:A.h,l:A.l,c:A.c,i0,i1,fmt:usd,hint:'Hover to read each candle. Hollow candles closed up; solid red candles closed down.'});
  el.querySelectorAll('.choice .opt').forEach(b=>b.onclick=()=>{const ok=b.textContent===ans;if(ok)score++;el.querySelectorAll('.choice .opt').forEach(x=>{x.disabled=true;if(x.textContent===ans)x.classList.add('right')});if(!ok)b.classList.add('wrong');
   const n=i1-i0+1,xs=[...Array(n).keys()],ys=c.slice(i0,i1+1),mx=(n-1)/2,my=ys.reduce((a,b)=>a+b)/n,sl=xs.reduce((a,x)=>a+(x-mx)*(ys[x]-my),0)/xs.reduce((a,x)=>a+(x-mx)**2,0);
   ch.o.over=[{y:c.map((_,i)=>i<i0||i>i1?null:my+sl*(i-i0-mx)),cls:'fit',label:`${pct(chg)} over the window`,lc:'red'}];ch.draw();
   const w=el.querySelector('.why');w.hidden=false;w.textContent=(ok?'Correct. ':`It was ${({Uptrend:'an uptrend',Downtrend:'a downtrend',Sideways:'sideways'})[ans]}. `)+why[ans];
   $('#xres').innerHTML=k<2?`<b>Score ${score}/${k+1}</b><button class="btn" id="xnext">Next round</button>`:score>=2?`<b>${score}/3 · passed</b>`:`<b>${score}/3 · 2 needed</b><button class="btn" id="xagain">Try again</button>`;
   $('#xnext')?.addEventListener('click',()=>{k++;round()});$('#xagain')?.addEventListener('click',()=>{k=0;score=0;round()});
   if(k===2&&score>=2)done()})};
 round();
},
'markets-1'(el,done){
 const A=MD.aapl,[i0,i1]=span(A.d,'2016-01-04','2016-03-31');let im=i0;for(let i=i0;i<=i1;i++)if(A.v[i]>A.v[im])im=i;
 const avg=A.v.slice(i0,i1+1).reduce((a,b)=>a+b)/(i1-i0+1);
 el.innerHTML=`<div class="xc"></div>${checks(['Find the biggest volume spike'])}<p class="why" id="xwhy" hidden></p>${note(SRC)}`;
 const ch=pchart(el.querySelector('.xc'),{label:'Apple daily candles with volume',d:A.d,o:A.o,h:A.h,l:A.l,c:A.c,v:A.v,i0,i1,fmt:usd,hint:'Click the day you think traded the most shares.',pick(i){
  ch.o.vhl=i;if(i===im){ch.o.marks=[{i,v:A.h[i],label:`${fd(A.d[i])}: ${A.v[i]}M shares`}];tick(0,true);const w=$('#xwhy');w.hidden=false;
   w.textContent=`Correct. About ${A.v[i]} million shares traded, ${(A.v[i]/avg).toFixed(1)} times this window's average of ${avg.toFixed(0)} million, and the price closed ${pct(A.c[i]/A.c[i-1]-1)} on the day. It was the session after Apple's quarterly earnings report. Volume spikes mark the moments when new information arrives and many investors re-price at once.`;done()}
  else ch.rd.textContent=`${fd(A.d[i])}: ${A.v[i]}M shares. Not the biggest; look for the tallest bar under the chart.`;ch.draw()}});
},
'money-0'(el,done){
 const M=MD.spm,[i0,i1]=span(M.d,'1960-01','1985-12'),a=M.d.indexOf('1966-01'),b=M.d.indexOf('1982-12');let real=false;
 let mi=a;for(let i=a;i<=b;i++)if(M.i[i]>M.i[mi])mi=i;
 const Q=[{q:'In the dollars of the time, the S&P 500 from January 1966 to December 1982\u2026',o:['Fell by about half','Rose about 50%','More than tripled'],a:1,w:`It went from ${idx(M.n[a])} to ${idx(M.n[b])}, ${pct(M.n[b]/M.n[a]-1)} over 17 years: barely 2.4% a year.`},
  {q:'In today\u2019s money, after inflation, the same holding\u2026',o:['Rose about 50%','Stayed roughly flat','Fell by about half'],a:2,w:`In December 2026 dollars it went from ${idx(Math.round(M.r[a]))} to ${idx(Math.round(M.r[b]))}, ${pct(M.r[b]/M.r[a]-1)}. Prices roughly tripled, so the nominal gain was a real loss (dividends excluded).`},
  {q:'Over the same years, the 10-year Treasury yield\u2026',o:['Fell from about 15% to 5%','Rose from about 4.6% to a peak above 15%','Stayed near 5%'],a:1,w:`It peaked at ${M.i[mi]}% in ${fd(M.d[mi])}. When safe bonds pay 15%, investors demand much cheaper stocks.`}];
 const got=new Set();
 el.innerHTML=`<div class="seg" role="group" aria-label="Price basis"><button aria-pressed="true" id="xn">Dollars of the time</button><button aria-pressed="false" id="xr">Today\u2019s money</button></div><div class="xc"></div>
  <div id="xq">${Q.map((q,qi)=>`<fieldset><legend>${qi+1}. ${q.q}</legend>${q.o.map((o,oi)=>`<button class="opt" data-q="${qi}" data-o="${oi}">${o}</button>`).join('')}<p class="why" hidden></p></fieldset>`).join('')}</div>${note('S&P 500 monthly average price, prices only. Source: Robert Shiller\u2019s data. '+SRC)}`;
 const opt=()=>({label:'S&P 500 and 10-year yield, 1960 to 1985',d:M.d,line:real?M.r:M.n,name:real?'S&P 500 (today\u2019s money)':'S&P 500',fmt:idx,i0,i1,years:true,shade:[[a,b,'Jan 1966 to Dec 1982']],y2:{y:M.i,name:'10-year yield'},log:false});
 const ch=pchart(el.querySelector('.xc'),opt());
 const set=r=>{real=r;$('#xn').setAttribute('aria-pressed',!r);$('#xr').setAttribute('aria-pressed',r);Object.assign(ch.o,opt());ch.draw()};
 $('#xn').onclick=()=>set(false);$('#xr').onclick=()=>set(true);
 el.querySelectorAll('#xq .opt').forEach(bt=>bt.onclick=()=>{const q=Q[+bt.dataset.q],fs=bt.closest('fieldset'),w=fs.querySelector('.why');
  if(+bt.dataset.o===q.a){fs.querySelectorAll('.opt').forEach(x=>x.disabled=true);bt.classList.add('right');w.hidden=false;w.textContent='Correct. '+q.w;got.add(+bt.dataset.q);if(got.size===3)done()}
  else{bt.disabled=true;bt.classList.add('wrong');w.hidden=false;w.textContent='Not quite. Use the chart, and try the other view.'}});
},
'money-1'(el,done){
 const M=MD.spm,i0=0,i1=M.d.length-1;let real=false,log=true,g1=false,g2=false;
 el.innerHTML=`<div class="seg" role="group" aria-label="Price basis"><button aria-pressed="true" id="xn">Dollars of the time</button><button aria-pressed="false" id="xr">Today\u2019s money</button></div> <div class="seg" role="group" aria-label="Scale"><button aria-pressed="true" id="xl">Log scale</button><button aria-pressed="false" id="xlin">Linear scale</button></div>
  <div class="xc"></div>${checks(['Doubled in 5 years or less (dollars of the time)','Took 20 years or more to double (today\u2019s money)'])}<p class="note" id="xmsg"></p>${note('S&P 500 monthly average price since 1950, prices only (with dividends reinvested, doubling is faster). On a log scale, equal distances mean equal percentage moves. Source: Robert Shiller\u2019s data. '+SRC)}`;
 const base=()=>({label:'S&P 500 since 1950',d:M.d,line:real?M.r:M.n,name:real?'S&P 500 (today\u2019s money)':'S&P 500',fmt:idx,i0,i1,years:true,log,hint:'Click any month to start the clock.',pick});
 const ch=pchart(el.querySelector('.xc'),base());
 function pick(i){const s=real?M.r:M.n;let j=-1;for(let k=i+1;k<s.length;k++)if(s[k]>=2*s[i]){j=k;break}
  const msg=$('#xmsg');ch.o.marks=[{i,v:s[i],label:`Start ${fd(M.d[i])}`,dy:18}];
  if(j<0){ch.o.shade=[];ch.o.hl=[{v:2*s[i],cls:'mut',label:'Double the start'}];msg.textContent=`From ${fd(M.d[i])} the ${real?'inflation-adjusted ':''}index has not doubled yet, as of ${fd(M.d[i1])}.`;if(real&&M.d[i]<='2006-12'){g2=true;tick(1,true)}}
  else{const y=(j-i)/12,cg=2**(1/y)-1;ch.o.hl=[];ch.o.shade=[[i,j,'']];ch.o.marks.push({i:j,v:s[j],label:`Doubled ${fd(M.d[j])}`});
   msg.textContent=`${real?'In today\u2019s money':'In dollars of the time'}, it took ${y.toFixed(1)} years to double, about ${(cg*100).toFixed(1)}% a year. The rule of 72 gives ${(72/(cg*100)).toFixed(1)} years at that rate.`;
   if(!real&&y<=5){g1=true;tick(0,true)}if(real&&y>=20){g2=true;tick(1,true)}}
  ch.draw();if(g1&&g2)done()}
 const set=()=>{['xn','xr'].forEach((id,k)=>$('#'+id).setAttribute('aria-pressed',(k===1)===real));['xl','xlin'].forEach((id,k)=>$('#'+id).setAttribute('aria-pressed',(k===0)===log));Object.assign(ch.o,base(),{marks:[],shade:[],hl:[]});ch.draw()};
 $('#xn').onclick=()=>{real=false;set()};$('#xr').onclick=()=>{real=true;set()};$('#xl').onclick=()=>{log=true;set()};$('#xlin').onclick=()=>{log=false;set()};
},
'reading-0'(el,done){
 const A=MD.aapl,[i0,i1]=span(A.d,'2015-03-02','2015-06-30'),lows=A.l.slice(i0,i1+1).sort((a,b)=>a-b).slice(0,5),highs=A.h.slice(i0,i1+1).sort((a,b)=>b-a).slice(0,5);
 const T={s:lows.reduce((a,b)=>a+b)/5,r:highs.reduce((a,b)=>a+b)/5},lv={},ok={};let mode='s';
 el.innerHTML=`<div class="seg" role="group" aria-label="Line to place"><button aria-pressed="true" id="xs">Place support</button><button aria-pressed="false" id="xrr">Place resistance</button></div><div class="xc"></div>${checks(['Support within 1.5% of the real floor','Resistance within 1.5% of the real ceiling'])}<p class="note" id="xmsg"></p>${note(SRC)}`;
 const ch=pchart(el.querySelector('.xc'),{label:'Apple daily candles, March to June 2015',d:A.d,o:A.o,h:A.h,l:A.l,c:A.c,i0,i1,fmt:usd,cursor:true,hint:'Choose a line, then click the chart at the price where you would draw it.',pick(i,v){
  lv[mode]=v;const t=T[mode],good=Math.abs(v/t-1)<=.015,nm=mode==='s'?'support':'resistance';ok[mode]=ok[mode]||good;tick(mode==='s'?0:1,ok[mode]);
  $('#xmsg').textContent=good?`Good ${nm}: price turned near ${usd(t)} again and again.${mode==='s'&&!ok.r?' Now place resistance.':''}`:`Your ${nm} at ${usd(v)} is ${(Math.abs(v/t-1)*100).toFixed(1)}% away. Look for the price where several candles turned ${mode==='s'?'up':'down'}.`;
  if(good&&mode==='s'&&!ok.r)setMode('r');
  ch.o.hl=['s','r'].filter(k=>lv[k]!=null).map(k=>({v:lv[k],cls:ok[k]?'ink':'red',label:`Your ${k==='s'?'support':'resistance'} ${usd(lv[k])}`}));
  ch.o.band=['s','r'].filter(k=>ok[k]).map(k=>({v0:T[k]*.99,v1:T[k]*1.01}));ch.draw();if(ok.s&&ok.r)done()}});
 function setMode(m){mode=m;$('#xs').setAttribute('aria-pressed',m==='s');$('#xrr').setAttribute('aria-pressed',m==='r')}
 $('#xs').onclick=()=>setMode('s');$('#xrr').onclick=()=>setMode('r');
},
'reading-1'(el,done){
 const S=MD.spx,[i0,i1]=span(S.d,'2007-01-03','2010-12-31'),m50=maOf(S.c,50),m200=maOf(S.c,200),X=[];
 for(let i=200;i<=i1;i++){const a=m50[i]>m200[i],b=m50[i-1]>m200[i-1];if(a!==b)X.push({i,t:a?'golden':'death'})}
 const want={death:X.find(x=>x.t==='death'),golden:X.find(x=>x.t==='golden')},got={};
 el.innerHTML=`<div class="xc"></div>${checks([`Death cross before the crash`,`Golden cross of the 2009 recovery`])}<p class="note" id="xmsg"></p>${note('S&P 500 daily closes. '+SRC)}`;
 const ch=pchart(el.querySelector('.xc'),{label:'S&P 500 with 50-day and 200-day moving averages',d:S.d,line:S.c,name:'S&P 500',fmt:idx,i0,i1,over:[{y:m50,cls:'red',label:'50-day',lc:'red',dy:-12},{y:m200,cls:'mut',label:'200-day',lc:'mut',dy:18}],hint:'Click where the red 50-day line crosses the grey 200-day line.',pick(i){
  const near=X.filter(x=>Math.abs(x.i-i)<=12).sort((a,b)=>Math.abs(a.i-i)-Math.abs(b.i-i))[0],msg=$('#xmsg');
  if(!near){msg.textContent=`No crossover on ${fd(S.d[i])}. Find a spot where the two average lines actually cross.`;return}
  const k=near.t;if(near!==want[k]){msg.textContent=`That is a ${k} cross on ${fd(S.d[near.i])}, but a later one. Look for the first ${k} cross.`;return}
  got[k]=near;tick(k==='death'?0:1,true);ch.o.marks=Object.values(got).map(x=>({i:x.i,v:S.c[x.i],label:`${x.t==='death'?'Death':'Golden'} cross \u00b7 ${fd(S.d[x.i])}`,dy:x.t==='death'?-12:24}));ch.draw();
  const pk=Math.max(...S.c.slice(i0,want.death.i+1)),lowI=S.c.indexOf(Math.min(...S.c.slice(want.death.i,want.golden.i)));
  msg.textContent=got.death&&got.golden?`Both found. The death cross came ${((1-S.c[want.death.i]/pk)*100).toFixed(1)}% below the peak, and the golden cross came ${((S.c[want.golden.i]/S.c[lowI]-1)*100).toFixed(1)}% above the ${fd(S.d[lowI])} low. Crossovers confirm a trend after it starts; they never call the exact top or bottom.`:k==='death'?'Found the death cross. Now the golden cross.':'Found the golden cross. Now the death cross.';
  if(got.death&&got.golden)done()}});
},
'risk-0'(el,done){
 const S=MD.spx,[i0,i1]=span(S.d,'2007-01-03','2013-06-28');let p=null,t=null;
 el.innerHTML=`<div class="xc"></div>${checks(['Drawdown of 53% or more measured'])}<p class="note" id="xmsg">Click the peak first.</p><button class="btn ghost" id="xreset">Start over</button>${note('S&P 500 daily closes. '+SRC)}`;
 const ch=pchart(el.querySelector('.xc'),{label:'S&P 500, 2007 to mid-2013',d:S.d,line:S.c,name:'S&P 500',fmt:idx,i0,i1,hint:'Click the peak, then the lowest point after it.',pick(i){
  const msg=$('#xmsg');if(p==null||t!=null||i<=p){p=i;t=null;ch.o.marks=[{i,v:S.c[i],label:`Peak? ${idx(S.c[i])}`}];ch.o.segs=[];ch.o.hl=[];msg.textContent='Now click the lowest point after it.';ch.draw();return}
  t=i;const dd=1-S.c[t]/S.c[p];ch.o.marks=[{i:p,v:S.c[p],label:`${fd(S.d[p])} \u00b7 ${idx(S.c[p])}`},{i:t,v:S.c[t],label:`${pct(-dd)}`,dy:22}];ch.o.segs=[{a:p,va:S.c[p],b:t,vb:S.c[t],cls:'red'}];
  if(dd>=.53){const r=S.c.findIndex((v,k)=>k>t&&v>=S.c[p]);tick(0,true);ch.o.hl=[{v:S.c[p],cls:'mut',label:'Back to the old peak'}];
   msg.textContent=`A ${(dd*100).toFixed(1)}% drawdown: $100,000 became about ${money(1e5*(1-dd))}. ${r>0?`The index first closed above that peak on ${fd(S.d[r])}, ${((r-p)/252).toFixed(1)} years after it, and that is before inflation.`:''} This is why time horizon matters.`;done()}
  else msg.textContent=`That fall was ${(dd*100).toFixed(1)}%. The real crash was deeper: find the highest close before it and the lowest close after it.`;ch.draw()}});
 $('#xreset').onclick=()=>{p=t=null;Object.assign(ch.o,{marks:[],segs:[],hl:[]});$('#xmsg').textContent='Click the peak first.';ch.draw()};
},
'markets-2'(el,done){
 const W=[{id:'lh',t:'Lower High',bg:'#f7a27b'},{id:'hh',t:'Higher High',bg:'#f8d36a'},{id:'hl',t:'Higher Low',bg:'#a6e08a'},{id:'up',t:'Uptrend',bg:'#b38cf2'},{id:'ll',t:'Lower Low',bg:'#f48fb9'},{id:'dn',t:'Downtrend',bg:'#9d7bf0'}];
 const X=i=>14+i*900/159,Y=v=>12+(1300-v)/180*416;
 const SL=[{n:1,a:'hh',c:'#e83e8c',x:60,y:18,f:[230,38],to:[273,36],why:'the top of the first climb, above every earlier peak'},
  {n:2,a:'hl',c:'#2563eb',x:180,y:300,f:[195,300],to:[167,287],why:'a pullback that stopped above the previous low'},
  {n:3,a:'lh',c:'#7e22ce',x:420,y:60,f:[440,100],to:[413,121],why:'a rally that failed below the higher high, the first warning'},
  {n:4,a:'ll',c:'#e11d48',x:440,y:380,f:[610,400],to:[635,397],why:'the bottom of the fall, below every earlier low'},
  {n:5,a:'dn',c:'#ea580c',x:650,y:140,f:[685,180],to:[568,289],why:'lower highs and lower lows in a row'},
  {n:6,a:'up',c:'#15803d',x:720,y:360,f:[765,360],to:[758,304],why:'price climbing again in a staircase of higher highs and higher lows'}];
 const K=[[0,1142],[18,1214],[26,1190],[48,1286],[58,1228],[69,1244],[84,1196],[94,1206],[112,1138],[124,1182],[131,1172],[159,1280]],pin={26:['l',1186],48:['h',1290],69:['h',1250],112:['l',1134]};
 const r=rng(7),cl=[];for(let i=0;i<160;i++){let j=0;while(K[j+1][0]<i)j++;const[a,va]=K[j],[b,vb]=K[j+1];cl.push(K.some(k=>k[0]===i)?K.find(k=>k[0]===i)[1]:va+(vb-va)*(i-a)/(b-a)+(r()-.5)*6)}
 let g=`<defs>${[...SL.map(s=>s.c),'#16a34a','#dc2626'].map((c,k)=>`<marker id="lcm${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}</defs>
  <rect width="345" height="440" fill="#dcfce7"/><rect x="345" width="295" height="440" fill="#ffe0e3"/><rect x="640" width="285" height="440" fill="#dbeafe"/><line x1="925" x2="925" y1="0" y2="440" stroke="#1a1033" stroke-width="2"/>`;
 for(let v=1120;v<=1300;v+=20)g+=`<line x1="925" x2="933" y1="${Y(v)}" y2="${Y(v)}" stroke="#1a1033" stroke-width="2"/><text x="938" y="${Y(v)+4}">${v.toLocaleString('en-US')}</text>`;
 for(let i=0;i<160;i++){const o=i?cl[i-1]:cl[0]-3,c=cl[i];let h=Math.max(o,c)+r()*3,l=Math.min(o,c)-r()*3;if(pin[i])pin[i][0]==='h'?h=pin[i][1]:l=pin[i][1];const up=c>=o,col=up?'#16a34a':'#dc2626',x=X(i);
  g+=`<line x1="${x}" x2="${x}" y1="${Y(h)}" y2="${Y(l)}" stroke="${col}" stroke-width="1.2"/><rect x="${x-1.8}" y="${Y(Math.max(o,c))}" width="3.6" height="${Math.max(1,Y(Math.min(o,c))-Y(Math.max(o,c)))}" fill="${up?'#fff':col}" stroke="${col}" stroke-width="1"/>`}
 [[14,409,300,152,6],[420,135,625,370,7],[655,392,890,175,6]].forEach(([a,b,c,d,m])=>g+=`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${m===7?'#dc2626':'#16a34a'}" stroke-width="2.5" stroke-dasharray="8 6" marker-end="url(#lcm${m})"/>`);
 [[48,1290,0],[26,1186,1],[69,1250,2],[112,1134,3]].forEach(([i,v,k])=>g+=`<circle cx="${X(i)}" cy="${Y(v)}" r="11" fill="none" stroke="${SL[k].c}" stroke-width="3"/>`);
 SL.forEach((s,k)=>g+=`<line x1="${s.f[0]}" y1="${s.f[1]}" x2="${s.to[0]}" y2="${s.to[1]}" stroke="${s.c}" stroke-width="3" marker-end="url(#lcm${k})"/>`);
 const star='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffe14d" stroke="#1a1033" stroke-width="2.5" stroke-linejoin="round"/></svg>';
 el.innerHTML=`<div class="lc"><div class="ban">${star}<div><b>Label the chart</b><span>Use the words in the word bank to fill in the 6 blanks.</span></div>${star}</div>
  <div class="lcw"><div class="lcb" id="lcb"><svg viewBox="0 0 1000 440" role="img" aria-label="Illustrative candlestick chart: an uptrend, then a downtrend, then a new uptrend, with six numbered blanks">${g}</svg>
  ${SL.map((s,k)=>`<button class="blank" data-k="${k}" style="left:${s.x/10}%;top:${s.y/4.4}%;width:19%;height:${40/4.4}%;border-color:${s.c}"></button>`).join('')}</div></div>
  <div class="bank" role="group" aria-label="Word bank">${W.map(w=>`<div class="bslot" data-slot="${w.id}"></div>`).join('')}</div>
  <p class="tip">Tap a word, then tap its blank. On a computer you can also drag. Tap a filled blank to send its word back.</p></div>
  <div class="qres" style="margin-top:14px"><button class="btn" id="lcchk" disabled>Check my answers</button><button class="btn ghost" id="lcrst">Start over</button><span id="lcmsg"></span></div>
  <p class="why" id="lcwhy" hidden></p>${note('Illustrative chart in the style of a classroom worksheet, not real prices.')}`;
 let place={},ok={},sel=null;const lcb=$('#lcb');
 const paint=()=>{const used=Object.values(place);
  el.querySelectorAll('.bslot').forEach(d=>{const w=W.find(x=>x.id===d.dataset.slot);d.innerHTML=used.includes(w.id)?'':`<button class="tile" draggable="true" data-w="${w.id}" aria-pressed="${sel===w.id}" style="background:${w.bg}">${w.t}</button>`});
  el.querySelectorAll('.blank').forEach(b=>{const k=+b.dataset.k,s=SL[k],w=W.find(x=>x.id===place[k]);b.innerHTML=`<i style="background:${s.c}">${s.n}</i><span>${w?w.t:''}</span>`;b.style.background=w?w.bg:'#fff';b.classList.toggle('ok',!!ok[k]);b.disabled=!!ok[k];b.setAttribute('aria-label',`Blank ${s.n}: ${w?w.t:'empty'}`)});
  lcb.classList.toggle('pick',!!sel);$('#lcchk').disabled=Object.keys(place).length<6||Object.keys(ok).length===6};
 const put=(k,id)=>{if(ok[k]||!id)return;for(const j in place)if(place[j]===id)delete place[j];place[k]=id;sel=null;paint()};
 el.addEventListener('click',e=>{const t=e.target.closest('.tile'),b=e.target.closest('.blank');
  if(t){sel=sel===t.dataset.w?null:t.dataset.w;paint()}
  else if(b){const k=+b.dataset.k;if(ok[k])return;if(sel)put(k,sel);else if(place[k]){delete place[k];paint()}}});
 el.addEventListener('dragstart',e=>{const t=e.target.closest('.tile');if(t){sel=t.dataset.w;e.dataTransfer.setData('text/plain',sel);lcb.classList.add('pick')}});
 el.addEventListener('dragover',e=>{if(e.target.closest('.blank'))e.preventDefault()});
 el.addEventListener('drop',e=>{const b=e.target.closest('.blank');if(b){e.preventDefault();put(+b.dataset.k,e.dataTransfer.getData('text/plain')||sel)}});
 el.addEventListener('dragend',()=>{sel=null;paint()});
 $('#lcchk').onclick=()=>{let n=0;SL.forEach((s,k)=>{if(place[k]===s.a){ok[k]=true;n++}else delete place[k]});paint();const w=$('#lcwhy');
  if(n===6){$('#lcmsg').innerHTML='<b>6/6 · chart labelled</b>';w.hidden=false;w.textContent='Correct. '+SL.map(s=>`${s.n} ${W.find(x=>x.id===s.a).t}: ${s.why}.`).join(' ')+' A trend holds until its staircase breaks: the first lower high warns, the first lower low confirms.';done()}
  else{$('#lcmsg').innerHTML=`<b>${n}/6 correct</b>`;w.hidden=false;w.textContent='Correct labels stay locked in; the others went back to the word bank. Hint: highs sit at the tops of turns, lows at the bottoms, and trends describe the whole move.'}};
 $('#lcrst').onclick=()=>{if(Object.keys(ok).length===6)return;place={};ok={};sel=null;$('#lcmsg').textContent='';$('#lcwhy').hidden=true;paint()};
 paint();
},
'risk-1'(el,done){
 const A=MD.aapl,[i0,i1]=span(A.d,'2016-06-27','2017-02-16');let a=null;
 el.innerHTML=`<div class="xc"></div>${checks(['Rising line under at least 20 trading days','No more than 3 lows break more than 1.5% below it','Price touches it at least 4 times (within 1.5%)'])}<p class="note" id="xmsg">Click a first swing low.</p><button class="btn ghost" id="xreset">Start over</button>${note(SRC)}`;
 const ch=pchart(el.querySelector('.xc'),{label:'Apple daily candles, June 2016 to February 2017',d:A.d,o:A.o,h:A.h,l:A.l,c:A.c,i0,i1,fmt:usd,hint:'Click two swing lows. Each click snaps to that day\u2019s low.',pick(i){
  const msg=$('#xmsg');if(a==null){a=i;ch.o.marks=[{i,v:A.l[i],label:`Low ${usd(A.l[i])}`,dy:20}];ch.o.over=[];ch.o.hl=[];msg.textContent='Now click a second, later swing low.';ch.draw();return}
  let b=i;if(b<a)[a,b]=[b,a];const sl=(A.l[b]-A.l[a])/(b-a),Ln=k=>A.l[a]+sl*(k-a);let br=0,tc=0;for(let k=a;k<=i1;k++){if(A.l[k]<Ln(k)*.985)br++;else if(A.l[k]<=Ln(k)*1.015)tc++}
  const c1=b-a>=20&&sl>0,c2=br<=3,c3=tc>=4;tick(0,c1);tick(1,c2);tick(2,c3);
  ch.o.over=[{y:A.l.map((_,k)=>k<a?null:Ln(k)),cls:c1&&c2&&c3?'fit':'red',label:'Your trendline',lc:'red',dy:20}];ch.o.marks=[{i:a,v:A.l[a]},{i:b,v:A.l[b]}];
  if(c1&&c2&&c3){const stop=Ln(i1)*.98;ch.o.hl=[{v:stop,cls:'red',label:`Stop ${usd(stop)}`}];msg.textContent=`Trendline holds: price stayed above it. A close below it would break the pattern of higher lows, so a stop 2% under the line sits at ${usd(stop)}, ${pct(stop/A.c[i1]-1)} from the last close. The stop caps the loss you accept before you are proven wrong; as price runs further above the line, that risk grows, so traders move the stop up as the trend makes new higher lows.`;done()}
  else msg.textContent=!c1?'The line must rise and span at least 20 trading days. Pick two lows further apart, the second higher than the first.':!c2?`${br} days broke well below your line, so price did not respect it. Try lower swing lows.`:`Price touched your line only ${tc} times, so it is floating too far below the action. Connect lows that price kept coming back to.`;
  a=null;ch.draw()}});
 $('#xreset').onclick=()=>{a=null;Object.assign(ch.o,{marks:[],over:[],hl:[]});$('#xmsg').textContent='Click a first swing low.';ch.draw()};
}};
