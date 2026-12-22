/* Phase 2 activities for Course 1. Same contract as labs.js and exercises.js: (el, done).
 Every activity works with tap, mouse or keyboard: no drag-only interactions. */

Object.assign(LABS,{
'sort-al'(el,done){
 const I=[['Savings account balance',1200,'a'],['Credit card balance',600,'l'],['Car, worth',6000,'a'],['Car loan still owed',4500,'l'],['Shares in a fund',900,'a'],['Phone contract still to pay',300,'l'],
  ['Student loan',8000,'l'],['Laptop, worth',400,'a'],['Cash in a wallet',60,'a'],['Money borrowed from a friend',100,'l'],['Guitar, worth',250,'a'],['Unpaid medical bill',350,'l']];
 const got={};
 el.innerHTML=`<div class="sorter"><p class="k">Meet Sam, 23. Is each thing something Sam owns (an asset) or owes (a liability)?</p><ul class="srt" id="srt">${I.map((x,i)=>`<li id="sr${i}"><span><b>${x[0]}</b> ${money(x[1])}</span><span class="seg" role="group" aria-label="${x[0]}"><button data-k="a" data-i="${i}">Asset</button><button data-k="l" data-i="${i}">Liability</button></span><small class="fb" aria-live="polite"></small></li>`).join('')}</ul>
  <div class="big"><div><small>Assets</small><b id="srA">$0</b></div><div><small>Liabilities</small><b id="srL">$0</b></div><div><small>Net worth</small><b id="srN">$0</b></div></div><p class="why" id="srW" hidden></p></div>`;
 const sum=k=>I.reduce((a,x,i)=>a+(got[i]&&x[2]===k?x[1]:0),0);
 el.querySelector('#srt').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const i=+b.dataset.i,x=I[i],li=$('#sr'+i),fb=li.querySelector('.fb');if(got[i])return;
  if(b.dataset.k===x[2]){got[i]=1;li.classList.add('ok');li.querySelectorAll('button').forEach(z=>{z.disabled=true;z.setAttribute('aria-pressed',z===b)});fb.textContent=x[2]==='a'?'\u2713 Asset: Sam owns it and it has value.':'\u2713 Liability: Sam owes this money.'}
  else fb.textContent=x[2]==='a'?'Not quite. Sam owns this, and it is worth money.':'Not quite. This is money Sam has to pay back.';
  const A=sum('a'),L=sum('l');$('#srA').textContent=money(A);$('#srL').textContent=money(L);$('#srN').textContent=(A-L<0?'\u2212':'')+money(Math.abs(A-L));
  if(Object.keys(got).length===I.length){const w=$('#srW');w.hidden=false;w.textContent=`All sorted. Sam owns ${money(A)} and owes ${money(L)}, so Sam\u2019s net worth is \u2212${money(L-A)}. A negative net worth is common in your early twenties, mostly because of student loans, and it is not permanent: paying down debt and saving a little each month move it up over time.`;done()}});
},
inflation(el,done){
 const B=[['A school lunch',8],['A cinema ticket',12],['A month of groceries',400],['A year of college fees',11000]];
 el.innerHTML=`<div class="lab"><div><svg class="ch2" id="inf" role="img" aria-label="What $1,000 can buy over time, in cash and in savings"></svg>
  <div class="scroll"><table class="stack"><thead><tr><th>Item</th><th>Price today</th><th id="infH">In 20 years</th></tr></thead><tbody id="infT"></tbody></table></div></div>
  <div class="ctl">${slider('ii','Inflation each year',0,10,.5,3)}${slider('is','Savings interest each year',0,8,.25,1)}${slider('iy','Years',1,40,1,20)}
  <div class="big"><div><small>$1,000 in cash buys</small><b id="iC"></b></div><div><small>$1,000 in savings buys</small><b id="iS"></b></div></div>
  <ul class="checks"><li id="i1">Inflation 3% or more, over 20 years or more</li><li id="i2">Savings keep their buying power</li><li id="i3">Savings rate no more than 1 point above inflation</li></ul>
  <p class="note" id="iN"></p></div></div><p class="note">Illustrative: real inflation and interest rates change from year to year. Values are shown in today\u2019s money.</p>`;
 const svg=$('#inf'),ins=['ii','is','iy'].map(i=>$('#'+i));
 const draw=user=>{if(!svg.isConnected)return;const[inf,sv,n]=ins.map(x=>+x.value),f=1+inf/100,g=1+sv/100;
  $('#iiv').textContent=inf+'%';$('#isv').textContent=sv+'%';$('#iyv').textContent=n;
  const cash=[],save=[];for(let y=0;y<=n;y++){cash.push([y,1000/f**y]);save.push([y,1000*(g/f)**y])}
  const top=axis(Math.max(1000,save[n][1])*1.08),xt=[];for(let y=0;y<=n;y+=n>20?10:n>8?5:1)xt.push(y);
  plot(svg,{x:[0,n],y:[0,top.top],xt,yt:top.t,fx:v=>v,fy:money,xl:'Years from now',yl:'Buying power',
   lines:[{p:cash,c:'red',label:'Cash',dy:18},{p:save,c:'ink',label:'Savings'}],extra:(sx,sy)=>`<line class="grid" x1="${sx(0)}" x2="${sx(n)}" y1="${sy(1000)}" y2="${sy(1000)}" stroke-dasharray="4 4"/>`});
  $('#iC').textContent=money(cash[n][1]);$('#iS').textContent=money(save[n][1]);$('#infH').textContent=`In ${n} year${n>1?'s':''}`;
  $('#infT').innerHTML=B.map(b=>`<tr><td>${b[0]}</td><td>${money(b[1])}</td><td>${money(b[1]*f**n)}</td></tr>`).join('');
  const a=inf>=3&&n>=20,b=save[n][1]>=999.5,c=sv<=inf+1;['i1','i2','i3'].forEach((id,k)=>$('#'+id).className=[a,b,c][k]?'y':'');
  $('#iN').textContent=inf>0?`At ${inf}% inflation, prices double in about ${(72/inf).toFixed(0)} years (rule of 72). Savings only keep up when their interest rate is at least the inflation rate.`:'With no inflation, cash keeps its buying power. That is rare in real life.';
  if(user&&a&&b&&c)done()};
 ins.forEach(x=>x.oninput=()=>draw(true));new ResizeObserver(()=>draw(false)).observe(svg);
},
'candle-parts'(el,done){
 const W=['High','Low','Open','Close','Body','Wick'];
 const S=[{n:1,a:'High',x:130,y:40,why:'the top of the upper wick is the highest price'},{n:2,a:'Close',x:130,y:110,why:'on a bullish candle, price finished at the top of the body'},{n:3,a:'Open',x:130,y:250,why:'on a bullish candle, price started at the bottom of the body'},{n:4,a:'Low',x:130,y:330,why:'the bottom of the lower wick is the lowest price'},
  {n:5,a:'Open',x:500,y:120,why:'on a bearish candle, price started at the top of the body'},{n:6,a:'Close',x:500,y:240,why:'on a bearish candle, price finished at the bottom of the body'},{n:7,a:'Wick',x:500,y:85,why:'the thin line shows prices reached outside the open and close'},{n:8,a:'Body',x:500,y:180,why:'the thick part spans the open to the close'}];
 let pick=null;const put={};
 const lead=s=>s.n<5?`<line x1="${s.x+16}" y1="${s.y}" x2="${s.n===1||s.n===4?222:192}" y2="${s.y}" class="lead"/>`:`<line x1="${s.x-16}" y1="${s.y}" x2="${s.n===7?411:s.n===8?400:438}" y2="${s.y}" class="lead"/>`;
 const svg=`<svg viewBox="0 0 620 370" role="img" aria-label="A hollow bullish candle on the left and a solid red bearish candle on the right, with 8 numbered labels">
  <line x1="222" x2="222" y1="40" y2="330" class="cwk"/><rect x="192" y="110" width="60" height="140" class="cbu"/>
  <line x1="408" x2="408" y1="60" y2="320" class="cwk r"/><rect x="378" y="120" width="60" height="120" class="cbd"/>
  <text x="222" y="360" text-anchor="middle" class="cl">Bullish: closed up</text><text x="408" y="360" text-anchor="middle" class="cl">Bearish: closed down</text>
  ${S.map(s=>`${lead(s)}<circle cx="${s.x}" cy="${s.y}" r="14" class="num"/><text x="${s.x}" y="${s.y+5}" text-anchor="middle" class="numt">${s.n}</text>`).join('')}</svg>`;
 el.innerHTML=`<div class="cp"><div class="cpsvg">${svg}</div><div><p class="k" id="cpk">Step 1: choose a word.</p><div class="bank" role="group" aria-label="Word bank">${W.map(w=>`<button class="tile" data-w="${w}" aria-pressed="false">${w}</button>`).join('')}</div>
  <ol class="cpb">${S.map(s=>`<li><button class="cpbl" data-n="${s.n}" aria-label="Blank ${s.n}"><i>${s.n}</i><span>\u2002</span></button></li>`).join('')}</ol>
  <div class="presets"><button id="cpc">Check my answers</button><button id="cpr">Start over</button></div><p class="why" id="cpw" aria-live="polite"></p></div></div>`;
 const tiles=$$('.cp .tile'),blanks=$$('.cpbl'),k=$('#cpk');
 const show=()=>blanks.forEach(b=>{const n=+b.dataset.n;b.querySelector('span').textContent=put[n]||'\u2002';b.classList.toggle('filled',!!put[n])});
 tiles.forEach(t=>t.onclick=()=>{pick=pick===t.dataset.w?null:t.dataset.w;tiles.forEach(x=>x.setAttribute('aria-pressed',x.dataset.w===pick));k.textContent=pick?`Step 2: choose the blank where \u201c${pick}\u201d belongs.`:'Step 1: choose a word.'});
 blanks.forEach(b=>b.onclick=()=>{const n=+b.dataset.n;if(b.classList.contains('ok'))return;if(pick){put[n]=pick}else if(put[n]){delete put[n]}show()});
 $('#cpc').onclick=()=>{let ok=0;const miss=[];S.forEach(s=>{const b=blanks[s.n-1];if(put[s.n]===s.a){ok++;b.classList.add('ok');b.disabled=true}else{if(put[s.n])miss.push(s);delete put[s.n]}});show();
  const w=$('#cpw');if(ok===S.length){w.textContent='8/8. Every part labelled. Notice that Open and Close swap places between the two candles: that is the whole difference between bullish and bearish.';done()}
  else w.textContent=`${ok}/8 correct.${miss.length?` Wrong words went back to the bank. Hint for blank ${miss[0].n}: ${miss[0].why}.`:' Fill the remaining blanks.'}`};
 $('#cpr').onclick=()=>{for(const n in put)delete put[n];blanks.forEach(b=>{b.classList.remove('ok');b.disabled=false});show();$('#cpw').textContent=''};
},
'candle-build'(el,done){
 const R=[{s:'Shares opened at $50. Buyers pushed them up to $56, they dipped to $48, and they closed at $54.',v:[50,56,48,54],k:'bullish'},
  {s:'Shares opened at $62 and briefly rose to $64. Then sellers took over, pushing them down to $55. They closed at $57.',v:[62,64,55,57],k:'bearish'},
  {s:'Shares opened at $40, swung up to $44 and down to $37, and closed exactly where they opened, at $40.',v:[40,44,37,40],k:'a doji'}];
 let r=0;const N=['Open','High','Low','Close'];
 el.innerHTML=`<div class="lab"><div><svg class="ch2" id="cb" role="img" aria-label="The candle you are building"></svg></div><div class="ctl"><p class="k" id="cbr"></p><p id="cbs"></p>
  ${N.map((n,i)=>slider('cb'+i,n,30,70,1,50)).join('')}<p class="note" id="cbx" aria-live="polite"></p><div class="presets"><button id="cbc">Check my candle</button></div><p class="why" id="cbw" aria-live="polite"></p></div></div>`;
 const svg=$('#cb'),ins=N.map((_,i)=>$('#cb'+i));
 const setRound=()=>{$('#cbr').textContent=`Candle ${r+1} of ${R.length}`;$('#cbs').textContent=R[r].s;ins.forEach(x=>x.value=50);draw()};
 function draw(){if(!svg.isConnected)return;const[o,h,l,c]=ins.map(x=>+x.value);ins.forEach((x,i)=>$('#cb'+i+'v').textContent='$'+x.value);
  const bad=h<Math.max(o,c)?'The high cannot be below the open or the close.':l>Math.min(o,c)?'The low cannot be above the open or the close.':'';$('#cbx').textContent=bad||(c>o?'Hollow body: this candle closed up (bullish).':c<o?'Solid red body: this candle closed down (bearish).':'Open equals close: a doji, with almost no body.');
  plot(svg,{x:[0,4],y:[30,70],xt:[],yt:[30,40,50,60,70],fx:v=>v,fy:v=>'$'+v,xl:'One trading day',yl:'Price',lines:[],after:(sx,sy)=>{const x=sx(2),w=Math.min(70,(sx(4)-sx(0))/5),top=sy(Math.max(o,c)),bot=sy(Math.min(o,c)),up=c>=o;
   return `<line x1="${x}" x2="${x}" y1="${sy(Math.max(h,o,c))}" y2="${sy(Math.min(l,o,c))}" class="${up?'wu':'wd'}" stroke-width="3"/><rect x="${x-w/2}" y="${top}" width="${w}" height="${Math.max(3,bot-top)}" class="${up?'cu':'cd'}" stroke-width="3"/>
    ${[[o,'Open'],[c,'Close'],[h,'High'],[l,'Low']].map(([v,t],i)=>`<text class="tk" x="${i<2?x+w/2+8:x+10}" y="${sy(v)+(i===2?-6:i===3?16:4)}">${t} $${v}</text>`).join('')}`}})}
 ins.forEach(x=>x.oninput=draw);new ResizeObserver(draw).observe(svg);
 $('#cbc').onclick=()=>{const v=ins.map(x=>+x.value),t=R[r].v,wrong=N.filter((_,i)=>v[i]!==t[i]),w=$('#cbw');
  if(wrong.length){w.textContent=`Not yet. Check the ${wrong.join(' and ').toLowerCase()}: reread the story and find each number.`;return}
  w.textContent=`Correct: a ${R[r].k==='a doji'?'doji':R[r].k+' candle'}.${R[r].k==='bullish'?' The close is above the open, so the body is hollow.':R[r].k==='bearish'?' The close is below the open, so the body is solid red.':' Buyers and sellers ended the day level.'}`;
  r++;if(r<R.length)setTimeout(setRound,1400);else{w.textContent+=' All three candles built.';done()}};
 setRound();
}
});

Object.assign(EX,{
'inv7-tf'(el,done){
 const A=MD.aapl,[i0,i1]=span(A.d,'2015-03-02','2016-12-30');
 const agg=key=>{const o={d:[],o:[],h:[],l:[],c:[]};let g=null;for(let i=i0;i<=i1;i++){const k=key(A.d[i]);if(k!==g){g=k;o.d.push(k);o.o.push(A.o[i]);o.h.push(A.h[i]);o.l.push(A.l[i]);o.c.push(A.c[i])}else{const j=o.d.length-1;o.h[j]=Math.max(o.h[j],A.h[i]);o.l[j]=Math.min(o.l[j],A.l[i]);o.c[j]=A.c[i]}}return o};
 const wk=d=>{const t=new Date(d+'T12:00:00Z'),m=new Date(t);m.setUTCDate(t.getUTCDate()-((t.getUTCDay()+6)%7));return m.toISOString().slice(0,10)};
 const T={daily:{d:A.d.slice(i0,i1+1),o:A.o.slice(i0,i1+1),h:A.h.slice(i0,i1+1),l:A.l.slice(i0,i1+1),c:A.c.slice(i0,i1+1)},weekly:agg(wk),monthly:agg(d=>d.slice(0,7))};
 const arg=(a,f)=>a.reduce((b,_,i)=>f(i)>f(b)?i:b,0);
 const Q=[{tf:'weekly',q:'On the weekly chart, click the week with the biggest fall from open to close.',ans:arg(T.weekly.c,i=>T.weekly.o[i]-T.weekly.c[i]),why:i=>`Week of ${fd(T.weekly.d[i])}: opened ${usd(T.weekly.o[i])}, closed ${usd(T.weekly.c[i])}, ${pct(T.weekly.c[i]/T.weekly.o[i]-1)}. A tall solid red body.`},
  {tf:'monthly',q:'On the monthly chart, click the month that reached the highest price.',ans:arg(T.monthly.h,i=>T.monthly.h[i]),why:i=>`${fd(T.monthly.d[i])}: the top of its upper wick, ${usd(T.monthly.h[i])}, is the highest price in the whole two years.`},
  {tf:'monthly',q:'On the monthly chart, click the month that reached the lowest price.',ans:arg(T.monthly.l,i=>-T.monthly.l[i]),why:i=>`${fd(T.monthly.d[i])}: the bottom of its lower wick, ${usd(T.monthly.l[i])}, is the lowest price in the two years.`}];
 let tf='daily',q=0;
 el.innerHTML=`<div class="seg" role="group" aria-label="Timeframe">${Object.keys(T).map(k=>`<button data-tf="${k}" aria-pressed="${k===tf}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div><span class="note" id="tfn"></span>
  <p class="k" id="tfq"></p><div class="xc"></div>${checks(Q.map(x=>x.q))}<p class="why" id="tfw" aria-live="polite"></p>${note(SRC+' Weekly and monthly candles are built from the daily prices.')}`;
 let ch;
 const show=()=>{const t=T[tf];$$('[data-tf]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tf===tf));$('#tfn').textContent=`${t.d.length} ${tf==='daily'?'day':tf==='weekly'?'week':'month'} candles`;
  $('#tfq').textContent=q<Q.length?`Question ${q+1}: ${Q[q].q}`:'All three answered.';
  ch=pchart(el.querySelector('.xc'),{label:`Apple ${tf} candlestick chart, 2015 to 2016`,d:t.d,o:t.o,h:t.h,l:t.l,c:t.c,i0:0,i1:t.d.length-1,fmt:usd,hint:'Hover or tap to read each candle. Hollow candles closed up; solid red candles closed down.',pick(i){
   if(q>=Q.length)return;const x=Q[q],w=$('#tfw');if(tf!==x.tf){w.textContent=`Switch to the ${x.tf} chart first.`;return}
   if(i===x.ans){w.textContent='Correct. '+x.why(i);tick(q,true);q++;$('#tfq').textContent=q<Q.length?`Question ${q+1}: ${Q[q].q}`:'All three answered. Compare the daily chart: the same story, in far more candles.';if(q===Q.length)done()}
   else w.textContent=`Not that one: ${fd(t.d[i])} has open ${usd(t.o[i])}, high ${usd(t.h[i])}, low ${usd(t.l[i])}, close ${usd(t.c[i])}. Try another candle.`}})};
 el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-tf]');if(b){tf=b.dataset.tf;show()}});
 show();
}
});

/* ---------- round 2: Course 1 modules 3 and 4 ---------- */
/* picks(): cards that each ask one question with a few choices. Right answers lock; wrong ones explain and allow a retry. */
function picks(host,items,done,end){
 const ok={};
 host.innerHTML=`<ul class="picks">${items.map((x,i)=>`<li id="pk${i}">${x.who?`<b>${x.who}</b> `:''}<span>${x.q}</span><div class="choice" role="group" aria-label="${(x.who||'Question '+(i+1)).replace(/"/g,'')}">${x.o.map((o,k)=>`<button class="opt" data-i="${i}" data-k="${k}">${o}</button>`).join('')}</div><small class="fb" aria-live="polite"></small></li>`).join('')}</ul><p class="why" id="pkw" hidden></p>`;
 host.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const i=+b.dataset.i,x=items[i],li=host.querySelector('#pk'+i),fb=li.querySelector('.fb');if(ok[i])return;
  const k=+b.dataset.k;if(k===x.a){ok[i]=1;li.classList.add('ok');li.querySelectorAll('.opt').forEach((z,j)=>{z.disabled=true;if(j===k)z.classList.add('right')});fb.textContent='\u2713 '+x.why}
  else{b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),900);fb.textContent='Not the best fit. '+(x.hint||'Think about what this person needs most.')}
  if(Object.keys(ok).length===items.length){const w=host.querySelector('#pkw');w.hidden=false;w.textContent=end;done()}});
}
const INST=[
 ['Savings and cash equivalents','A deposit, or a very short loan to a bank or government','Interest',1,'Yes, usually the same day','No'],
 ['Government bonds','A loan to a government','Interest (coupons)',2,'Yes','No'],
 ['Corporate bonds','A loan to a company','Interest (coupons)',2,'Yes','No'],
 ['Index fund','Small slices of many companies','Price growth and dividends',3,'Yes','No'],
 ['REIT','A slice of a property company','Rent paid out, and price changes',3,'Yes','No'],
 ['Single company stock','Part of one company','Price growth and dividends',4,'Yes, in market hours','No'],
 ['Commodities','Raw materials, usually through a fund','Price changes only',4,'Yes, through a fund','Only with borrowing'],
 ['Foreign exchange','One currency against another','Price changes only',4,'Yes','Yes, with leverage'],
 ['Cryptocurrency','A digital asset on a blockchain','Price changes only',5,'Usually, all day every day; platforms can fail','Only with borrowing'],
 ['Futures','A contract on an underlying asset','Price changes, magnified by leverage',5,'Yes, in trading sessions','Yes'],
 ['Options','A right to buy or sell at a set price','Price changes; many expire worthless',5,'Yes, in market hours','Buyers can lose 100%; some sellers can lose more']];
const SW=['','Very low','Low','Medium','High','Very high'];
Object.assign(LABS,{
compare(el,done){
 let sk=null;
 el.innerHTML=`<div class="scroll"><table class="stack cmp"><thead><tr><th>Instrument</th><th>What you own</th><th>How it can earn</th><th><button class="sortb" data-s="3" aria-label="Sort by typical swings">Typical swings \u2195</button></th><th>Easy to sell?</th><th>Can you lose more than you put in?</th></tr></thead><tbody id="cmpT"></tbody></table></div>
  <p class="note">Typical swings describe how much prices usually move, from very low to very high, shown with filled dots so colour is not needed. Real results vary, and any investment can lose money.</p><h3>Match the description</h3><div id="cmpQ"></div>`;
 const rows=()=>{const r=INST.map((x,i)=>[x,i]);if(sk)r.sort((a,b)=>sk*(a[0][3]-b[0][3])||a[1]-b[1]);$('#cmpT').innerHTML=r.map(([x])=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td><td>${x[2]}</td><td><span class="dots" aria-label="${SW[x[3]]}">${'\u25CF'.repeat(x[3])}${'\u25CB'.repeat(5-x[3])}</span> ${SW[x[3]]}</td><td>${x[4]}</td><td>${x[5]}</td></tr>`).join('')};
 el.querySelector('.sortb').onclick=()=>{sk=sk===1?-1:1;rows()};rows();
 picks($('#cmpQ'),[
  {q:'A loan to a government that pays regular interest.',o:['Single company stock','Government bonds','Futures','Cryptocurrency'],a:1,why:'Government bonds: you lend, they pay coupons.',hint:'Look for "a loan to a government" in the table.'},
  {q:'Tiny slices of many companies, aiming to match an index at low cost.',o:['Index fund','Single company stock','REIT','Options'],a:0,why:'Index fund: a basket that copies an index.'},
  {q:'Pays out most of its rental income to shareholders.',o:['Commodities','Savings and cash equivalents','REIT','Foreign exchange'],a:2,why:'REIT: it owns property and passes on the rent.'},
  {q:'Earns nothing while you hold it, trades all day every day, and can swing very sharply.',o:['Corporate bonds','Cryptocurrency','Index fund','Savings and cash equivalents'],a:1,why:'Cryptocurrency: price changes are its only return, and they can be large.'},
  {q:'A small deposit controls a large contract, so losses can be bigger than the deposit.',o:['REIT','Government bonds','Futures','Index fund'],a:2,why:'Futures: leverage magnifies every move.'},
  {q:'Steadiest day to day and easiest to reach, but can fall behind inflation.',o:['Savings and cash equivalents','Options','Single company stock','Commodities'],a:0,why:'Cash equivalents: very low swings, low growth.'}],done,'All six matched. Notice the pattern: the more an investment can swing, the more it can grow and the more it can lose.');
},
'sort-risk'(el,done){
 const C=[['Savings account',0,'Steady in dollars and easy to reach.'],['Government bond fund',1,'A basket of loans to a government: small, slower swings.'],['Broad index fund',2,'Hundreds of companies: it swings, but no single company can sink it.'],['Single company stock',3,'Everything rides on one business.'],['Cryptocurrency',4,'Price is its only return, and it can halve in weeks.'],['Options',4,'Many options expire worthless.']];
 let ord=[3,0,5,2,4,1];
 const draw=()=>{$('#srk').innerHTML=ord.map((c,p)=>`<li><span class="mn">${p+1}</span><b>${C[c][0]}</b><span class="mv"><button data-p="${p}" data-d="-1" aria-label="Move ${C[c][0]} up"${p?'':' disabled'}>\u2191</button><button data-p="${p}" data-d="1" aria-label="Move ${C[c][0]} down"${p<ord.length-1?'':' disabled'}>\u2193</button></span></li>`).join('')};
 el.innerHTML=`<p class="k">Least risky at the top, most risky at the bottom.</p><ol class="srk" id="srk"></ol><div class="presets"><button id="srkc">Check my order</button></div><p class="why" id="srkw" aria-live="polite"></p>`;draw();
 $('#srk').addEventListener('click',e=>{const b=e.target.closest('button[data-p]');if(!b)return;const p=+b.dataset.p,q=p+ +b.dataset.d;[ord[p],ord[q]]=[ord[q],ord[p]];draw();$('#srk').querySelectorAll('button')[q*2+(+b.dataset.d>0?1:0)]?.focus();$('#srkw').textContent=''});
 $('#srkc').onclick=()=>{const w=$('#srkw'),bad=ord.findIndex((c,p)=>C[c][1]!==Math.min(p,4));
  if(bad<0){w.textContent='A sensible order. '+ord.map(c=>`${C[c][0]}: ${C[c][2]}`).join(' ')+' Crypto and options are both very high risk, so either can come last.';done()}
  else w.textContent=`Not yet. Look again at position ${bad+1}: is ${C[ord[bad]][0].toLowerCase()} really ${bad<3?'that safe':'that risky'} compared with the cards around it?`};
},
goals3(el,done){
 picks(el,[
  {who:'Ana, 19.',q:'Building a $2,000 emergency fund she might need any week.',o:['Single company stock','Savings account','Cryptocurrency','Futures'],a:1,why:'Money needed at short notice belongs somewhere steady and easy to reach.',hint:'She may need it any week. What will not drop right before she needs it?'},
  {who:'Ben, 25.',q:'Saving for retirement in 40 years. Wants low costs and lots of diversification.',o:['Options','Gold','Broad index fund','One company\u2019s stock'],a:2,why:'A low-cost index fund spreads money across many companies, and 40 years gives time to ride out falls.'},
  {who:'Chloe, 58.',q:'Retiring in 5 years. Wants steadier value and regular interest.',o:['Government bond fund','Cryptocurrency','Futures','Single company stock'],a:0,why:'Bonds usually swing less than stocks and pay interest.',hint:'She has only 5 years and wants interest. Which one is a loan that pays coupons?'},
  {who:'Dev, 30.',q:'Wants some exposure to property and rental income without buying a building.',o:['Foreign exchange','REIT','Savings account','Options'],a:1,why:'A REIT owns property and pays out most of its rent.'}],done,'Four good fits. The same investment can be right for one goal and wrong for another: time horizon and purpose come first.');
},
'acct-match'(el,done){
 picks(el,[
  {who:'Maya, 16.',q:'Wants to invest her birthday money, with her mom\u2019s help.',o:['401(k)','Custodial account','HSA','Futures account'],a:1,why:'A custodial account lets an adult manage investments for a minor.',hint:'She is under 18. Who has to open the account?'},
  {who:'Jordan, 28.',q:'Works at a company that offers a retirement plan with an employer match.',o:['Checking account','HSA','401(k) at work','Custodial account'],a:2,why:'The workplace 401(k) comes with free matching money.'},
  {who:'Priya, 24.',q:'Part-time job, low tax rate now, expects to earn much more later. Wants her own retirement account.',o:['Roth IRA','Traditional IRA','Custodial account','Taxable brokerage account'],a:0,why:'Paying tax now at a low rate and withdrawing tax-free later tends to suit someone who expects higher income.',hint:'Her tax rate is low now and will be higher later. When would she rather pay the tax?'},
  {who:'Luis, 33.',q:'Has a high-deductible health plan and wants to save for medical costs with tax benefits.',o:['HSA','401(k)','Custodial account','Roth IRA'],a:0,why:'An HSA is built for exactly this.'},
  {who:'Tasha, 35.',q:'Already saves enough for retirement. Wants to invest for a house deposit in 6 years and be able to withdraw any time.',o:['Traditional IRA','HSA','Taxable brokerage account','401(k)'],a:2,why:'A taxable account has no withdrawal rules, which suits a non-retirement goal.',hint:'Retirement accounts have withdrawal rules. Which account has none?'}],done,'All five matched. The right account depends on age, job, health plan, tax rate and when the money is needed.');
},
'match-calc'(el,done){
 const F={a:{n:'50% of what you put in, up to 6% of pay',full:6,m:p=>.5*Math.min(p,6)},b:{n:'100% up to 3% of pay, then 50% of the next 2%',full:5,m:p=>Math.min(p,3)+.5*Math.max(0,Math.min(p,5)-3)}};
 let f='a';const seen={};
 el.innerHTML=`<div class="lab"><div><div class="seg" role="group" aria-label="Match formula"><button data-f="a" aria-pressed="true">Formula A</button><button data-f="b" aria-pressed="false">Formula B</button></div><p id="mcF" class="k"></p>
  <div class="big"><div><small>You put in each year</small><b id="mcY"></b></div><div><small>Employer adds</small><b id="mcE"></b></div><div><small>Match left unclaimed</small><b id="mcU"></b></div><div><small>After 30 years at 6%</small><b id="mcG"></b></div></div>
  <div class="mbar" aria-hidden="true"><i id="mcb1"></i><i id="mcb2"></i></div><p class="note" id="mcN"></p></div>
  <div class="ctl">${slider('ms','Salary',20000,120000,1000,40000)}${slider('mp','Your contribution',0,15,1,2)}<ul class="checks"><li id="mk0">Formula A: full match at the lowest rate</li><li id="mk1">Formula B: full match at the lowest rate</li></ul></div></div><p class="note">Illustrative: real plans vary, contributions have yearly limits, and growth is never guaranteed.</p>`;
 const ins=[$('#ms'),$('#mp')];
 const draw=user=>{const s=+ins[0].value,p=+ins[1].value,x=F[f],e=s*x.m(p)/100,y=s*p/100,full=s*x.m(15)/100,fv=v=>v*((1.06**30-1)/.06);
  $('#msv').textContent=money(s);$('#mpv').textContent=p+'%';$('#mcF').textContent=x.n;$$('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
  $('#mcY').textContent=money(y);$('#mcE').textContent=money(e);$('#mcU').textContent=money(full-e);$('#mcG').textContent=kfmt(fv(y+e));
  const tot=Math.max(1,y+full);$('#mcb1').style.width=y/tot*100+'%';$('#mcb2').style.width=e/tot*100+'%';
  $('#mcN').textContent=full-e>0?`Raise your rate to ${x.full}% to collect the full ${money(full)} match. Unclaimed match is part of your pay you never receive.`:p>x.full?`Full match collected. Anything above ${x.full}% is your own extra saving, which still helps, but earns no more match.`:`Full match collected at ${x.full}%.`;
  if(user&&p===x.full){seen[f]=1;$('#mk'+(f==='a'?0:1)).className='y'}if(user&&seen.a&&seen.b)done()};
 ins.forEach(i=>i.oninput=()=>draw(true));
 el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){f=b.dataset.f;draw(true)}});draw(false);
},
'roth-trad'(el,done){
 const G=1.06**30;const seen={};
 el.innerHTML=`<div class="lab"><div><div class="rt"><div><small>Traditional</small><div class="rtb"><i id="rtT"></i></div><b id="rtTv"></b><span id="rtTs"></span></div><div><small>Roth</small><div class="rtb"><i id="rtR"></i></div><b id="rtRv"></b><span id="rtRs"></span></div></div><p class="why" id="rtW" aria-live="polite"></p></div>
  <div class="ctl">${slider('rn','Your tax rate today',0,40,1,12)}${slider('rl','Your tax rate in retirement',0,40,1,22)}<ul class="checks"><li id="rk0">A setting where Roth is ahead</li><li id="rk1">A setting where traditional is ahead</li></ul></div></div>
  <p class="note">Simplified: ignores contribution limits, state taxes and the rules on deductions. It shows the core idea only.</p>`;
 const ins=[$('#rn'),$('#rl')];
 const draw=user=>{const n=+ins[0].value/100,l=+ins[1].value/100,T=1000*G*(1-l),R=1000*(1-n)*G,mx=1000*G;
  $('#rnv').textContent=Math.round(n*100)+'%';$('#rlv').textContent=Math.round(l*100)+'%';
  $('#rtT').style.width=T/mx*100+'%';$('#rtR').style.width=R/mx*100+'%';$('#rtTv').textContent=money(T)+' to spend';$('#rtRv').textContent=money(R)+' to spend';
  $('#rtTs').textContent=`$1,000 goes in untaxed, grows to ${money(mx)}, then ${Math.round(l*100)}% tax is paid on the way out.`;
  $('#rtRs').textContent=`${Math.round(n*100)}% tax is paid first, so ${money(1000*(1-n))} goes in and grows tax-free.`;
  $('#rtW').textContent=Math.abs(R-T)<.5?'Equal tax rates give exactly the same result. The only question is when you pay.':R>T?`Roth is ahead by ${money(R-T)}: paying ${Math.round(n*100)}% now beats paying ${Math.round(l*100)}% later.`:`Traditional is ahead by ${money(T-R)}: paying ${Math.round(l*100)}% later beats paying ${Math.round(n*100)}% now.`;
  if(user){if(R-T>=.5){seen.r=1;$('#rk0').className='y'}if(T-R>=.5){seen.t=1;$('#rk1').className='y'}if(seen.r&&seen.t)done()}};
 ins.forEach(i=>i.oninput=()=>draw(true));draw(false);
},
statement(el,done){
 el.innerHTML=`<article class="stmt" aria-label="Sample retirement statement"><header><b>Sample Retirement Plan</b><span>Quarterly statement \u00b7 October 1 to December 31</span><span>Prepared for: Alex (fictional worker)</span></header>
  <div class="scroll"><table class="stack"><thead><tr><th>Account summary</th><th>Amount</th></tr></thead><tbody><tr><td>Beginning balance</td><td>$18,400</td></tr><tr><td>Your contributions</td><td>$1,500</td></tr><tr><td>Employer contributions</td><td>$750</td></tr><tr><td>Investment gain or loss</td><td>+$520</td></tr><tr><td><b>Ending balance</b></td><td><b>$21,170</b></td></tr></tbody></table></div>
  <div class="scroll"><table class="stack"><thead><tr><th>Your investments</th><th>Value</th><th>Share</th><th>Yearly fee</th></tr></thead><tbody><tr><td>Target-date 2060 fund</td><td>$9,870</td><td>47%</td><td>0.12%</td></tr><tr><td>S&amp;P 500 index fund</td><td>$7,100</td><td>34%</td><td>0.04%</td></tr><tr><td>Cash settlement fund (not invested)</td><td>$4,200</td><td>20%</td><td>none</td></tr></tbody></table></div>
  <div class="scroll"><table class="stack"><thead><tr><th>Vesting</th><th>Balance</th><th>Vested</th></tr></thead><tbody><tr><td>Your money</td><td>$15,170</td><td>100%</td></tr><tr><td>Employer money</td><td>$6,000</td><td>60%</td></tr></tbody></table></div></article>
  <p class="note">A made-up statement for practice. It does not belong to any real plan or person.</p><div id="stq"></div>`;
 picks($('#stq'),[
  {q:'1. How much money is sitting uninvested?',o:['$21,170','$4,200','$750','$0'],a:1,why:'$4,200 is in the cash settlement fund. Alex should choose investments for it.',hint:'Look in the investments table for money marked "not invested".'},
  {q:'2. If Alex left this job today, how much of the $6,000 employer money would Alex keep?',o:['$6,000','$0','$3,600','$2,400'],a:2,why:'60% vested: 0.6 \u00d7 $6,000 = $3,600.',hint:'Multiply the employer balance by the vested percentage.'},
  {q:'3. What added the most to the balance this quarter?',o:['Alex\u2019s own contributions','Employer contributions','Investment gains','Fees'],a:0,why:'$1,500 from Alex, compared with $750 from the employer and $520 of gains. Early on, saving matters more than returns.'},
  {q:'4. Which statement is correct?',o:['The S&P 500 index fund is the account','The retirement plan is the account; the index fund is an investment inside it','The cash fund is the employer\u2019s money','The statement shows guaranteed returns'],a:1,why:'The plan is the container; the funds are what is inside it.'}],done,'Statement read. Three habits: check for uninvested cash, know your vesting, and look at the fees.');
}
});
