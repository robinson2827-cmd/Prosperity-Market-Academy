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

/* ---------- round 3: Course 1 modules 2 and 5 ---------- */
Object.assign(LABS,{
participants(el,done){
 const R=['Buys and sells for themselves, often in small amounts','Manages a huge pool of other people\u2019s money','Always offers to buy and sell, and earns the spread','Carries your orders to the market and holds your account','Sells new shares to raise money for the business','Writes and enforces rules so markets stay fair'];
 const P=[['Retail investor',0],['Pension fund',1],['Market maker',2],['Broker',3],['Company holding an IPO',4],['Regulator, such as the SEC',5]];
 const opts=k=>{const o=[k,(k+1)%6,(k+3)%6,(k+4)%6].sort((a,b)=>(a*7+k)%5-(b*7+k)%5);return{o:o.map(x=>R[x]),a:o.indexOf(k)}};
 picks(el,P.map(([w,k])=>{const x=opts(k);return{who:w,q:'What role does it play?',o:x.o,a:x.a,why:R[k]+'.'}}),done,'All six matched. A single trade can involve a retail investor, a broker, a market maker and an institution, all under rules set by a regulator.');
},
marketplace(el,done){
 const B0=[[49.95,200],[49.90,300],[49.80,400],[49.60,500]],A0=[[50.05,200],[50.10,300],[50.20,400],[50.35,500]];
 let bids,asks,mine,sh,cash,side='buy',type='market';const T={};
 const reset=()=>{bids=B0.map(x=>[...x,0]);asks=A0.map(x=>[...x,0]);mine=0;sh=600;cash=50000;draw();$('#mkw').textContent='Book reset.'};
 const c2=v=>'$'+v.toFixed(2);
 el.innerHTML=`<div class="lab"><div><div class="book"><div><small>Bids: buyers waiting</small><ol id="mkB"></ol></div><div><small>Asks: sellers waiting</small><ol id="mkA"></ol></div></div>
  <p class="note" id="mkS"></p><p class="why" id="mkw" aria-live="polite"></p></div>
  <div class="ctl"><div><div class="seg" role="group" aria-label="Side"><button data-side="buy">Buy</button><button data-side="sell">Sell</button></div><div class="seg" role="group" aria-label="Order type"><button data-type="market">Market</button><button data-type="limit">Limit</button></div></div>
  <label for="mkq">Shares<input id="mkq" type="number" min="1" step="100" value="100" class="num"></label><label for="mkp" id="mkpl">Limit price ($)<input id="mkp" type="number" min="1" step="0.05" value="49.85" class="num"></label>
  <div class="presets"><button id="mkgo">Place order</button><button id="mkr">Reset book</button></div>
  <ul class="checks"><li id="mt0">Buy shares right away with a market order</li><li id="mt1">Place a limit buy that waits in the book</li><li id="mt2">Sell 500 or more shares at market and see the average price</li></ul></div></div>
  <p class="note">A made-up company and a made-up book, for practice only. Real order books change many times a second.</p>`;
 function draw(){const row=(x,cls)=>`<li class="${x[2]?'me':''}"><b>${c2(x[0])}</b> \u00d7 ${x[1]}${x[2]?' <small>(your order)</small>':''}</li>`;
  $('#mkB').innerHTML=bids.map(x=>row(x)).join('')||'<li>No buyers left</li>';$('#mkA').innerHTML=asks.map(x=>row(x)).join('')||'<li>No sellers left</li>';
  $('#mkS').textContent=`You hold ${sh} shares and ${money(cash)} of practice cash.${bids[0]&&asks[0]?` Spread: ${c2(asks[0][0]-bids[0][0])}.`:''}`;
  $$('[data-side]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.side===side));$$('[data-type]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.type===type));$('#mkpl').hidden=type!=='limit'}
 /* your own resting orders are skipped: a trader cannot trade with themselves */
 const fill=(book,q,lim,buy)=>{let got=0,cost=0,k=0;while(q>0&&k<book.length){const x=book[k];if(x[2]){k++;continue}if(lim!=null&&(buy?x[0]>lim:x[0]<lim))break;const t=Math.min(q,x[1]);got+=t;cost+=t*x[0];q-=t;x[1]-=t;if(!x[1])book.splice(k,1)}return{got,cost,left:q}};
 el.querySelector('.ctl').addEventListener('click',e=>{const b=e.target.closest('[data-side],[data-type]');if(!b)return;if(b.dataset.side)side=b.dataset.side;if(b.dataset.type)type=b.dataset.type;draw()});
 $('#mkr').onclick=reset;
 $('#mkgo').onclick=()=>{const q=Math.floor(+$('#mkq').value),p=Math.round(+$('#mkp').value*100)/100,w=$('#mkw');
  if(!(q>0)){w.textContent='Enter a number of shares.';return}if(type==='limit'&&!(p>0)){w.textContent='Enter a limit price.';return}
  if(side==='sell'&&q>sh){w.textContent=`You only hold ${sh} shares. Selling shares you do not own (short selling) is covered later, in Course 2.`;return}
  const bestB=bids.find(x=>!x[2])?.[0],bestA=asks.find(x=>!x[2])?.[0],lim=type==='limit'?p:null;
  if(side==='buy'&&(lim??(bestA||0)*1.02)*q>cash+1e-9){w.textContent=`Not enough practice cash for that order. You have ${money(cash)}.`;return}
  const r=fill(side==='buy'?asks:bids,q,lim,side==='buy');
  if(side==='buy'){sh+=r.got;cash-=r.cost}else{sh-=r.got;cash+=r.cost}
  let msg='';if(r.got){const avg=r.cost/r.got;msg=`${side==='buy'?'Bought':'Sold'} ${r.got} shares at an average of ${c2(avg)}.`;
   if(type==='market'&&side==='buy'){T[0]=1;msg+=` A market order takes the best ask, ${c2(bestA)}, so you paid the spread.`}
   if(type==='market'&&side==='sell'&&r.got>=500&&avg<bestB-1e-9){T[2]=1;msg+=` The best bid was ${c2(bestB)}, but your order was bigger than the buyers waiting there, so it filled at lower and lower prices. That gap is called slippage, and it is worse in quiet, illiquid stocks.`}
   else if(type==='market'&&side==='sell')msg+=r.got<500?' Try a bigger market sell, 500 shares or more, to see what happens.':''}
  if(r.left){if(type==='limit'){const bk=side==='buy'?bids:asks;bk.push([p,r.left,1]);bk.sort((a,b)=>side==='buy'?b[0]-a[0]:a[0]-b[0]);mine++;
    msg+=` ${r.left} shares now wait in the book at ${c2(p)}. A limit order controls the price, but it only fills if someone ${side==='buy'?'sells':'buys'} at that price or better.`;if(side==='buy'&&r.got===0)T[1]=1}
   else msg+=` ${r.left} shares could not fill: the book ran out.`}
  if(side==='buy'&&type==='limit'&&r.got&&!r.left)msg+=` Your limit was at or above the best ask, so it filled straight away, just like a market order.`;
  w.textContent=msg.trim();[0,1,2].forEach(k=>{if(T[k])$('#mt'+k).className='y'});draw();if(T[0]&&T[1]&&T[2])done()};
 reset();$('#mkw').textContent='Choose Buy or Sell, Market or Limit, then place an order.';
},
quote(el,done){
 el.innerHTML=`<article class="stmt qt" aria-label="Sample stock quote page"><header><b>Example Outfitters, Inc.</b><span>EXO \u00b7 New York Stock Exchange \u00b7 Consumer discretionary</span></header>
  <div class="qp"><b>$48.20</b><span>\u25BC \u2212$0.65 (\u22121.33%) today</span></div>
  <div class="scroll"><table class="stack"><thead><tr><th>Measure</th><th>Value</th></tr></thead><tbody>
  <tr><td>Day\u2019s range</td><td>$47.90 to $49.10</td></tr><tr><td>52-week range</td><td>$38.15 to $55.40</td></tr><tr><td>Market cap</td><td>$12.4 billion</td></tr><tr><td>P/E ratio</td><td>18.6</td></tr>
  <tr><td>Dividend (yearly)</td><td>$1.44 (yield 3.0%)</td></tr><tr><td>Volume today</td><td>6.8 million shares</td></tr><tr><td>Average volume</td><td>2.1 million shares</td></tr></tbody></table></div></article>
  <p class="note">A made-up company and made-up numbers, for practice only.</p><div id="qtq"></div>`;
 picks($('#qtq'),[
  {q:'1. What is the ticker symbol?',o:['Example Outfitters','EXO','New York Stock Exchange','$48.20'],a:1,why:'EXO is the short code used to trade it.'},
  {q:'2. What did the share price do today?',o:['Rose $0.65','Fell $0.65','Stayed the same','Fell 48.20%'],a:1,why:'The down arrow and minus sign show a fall of $0.65, or 1.33%.',hint:'Look at the sign and the arrow next to the price.'},
  {q:'3. By market cap, how would most investors size this company?',o:['Small-cap','Large-cap','No way to tell','Mid-cap'],a:1,why:'$12.4 billion is over the common $10 billion line for large-cap.'},
  {q:'4. How does today\u2019s volume compare with normal?',o:['About three times the average, so something may have happened','Lower than normal','Exactly normal','Volume is not shown'],a:0,why:'6.8 million is roughly 3.2 times the 2.1 million average. Look for news before reacting.'},
  {q:'5. What does the 3.0% dividend yield mean?',o:['The yearly dividend is about 3% of the share price','The price will rise 3% this year','The company keeps 3% of profits','You pay a 3% fee'],a:0,why:'$1.44 \u00f7 $48.20 \u2248 3.0%. It is not a promise of future dividends.'}],done,'Quote page read. Ticker, price change, size, volume and dividend: five things worth checking on any investment.');
},
fees(el,done){
 el.innerHTML=`<div class="lab"><div><svg class="ch2" id="fe" role="img" aria-label="Value of the investment in each fund over time"></svg><div class="big"><div><small>Low-fee fund</small><b id="feA"></b></div><div><small>High-fee fund</small><b id="feB"></b></div><div><small>Cost of the higher fee</small><b id="feD"></b></div></div><p class="note" id="feN"></p></div>
  <div class="ctl">${slider('fa','Amount invested',1000,100000,1000,5000)}${slider('fy','Years',1,40,1,10)}${slider('f1','Low fee (expense ratio)',0,2,.05,.05)}${slider('f2','High fee (expense ratio)',0,2,.05,1)}<ul class="checks"><li id="fk">$10,000 for 30 years at 0.05% and 1%</li></ul></div></div><p class="note">Illustrative: 6% growth a year before fees. Real returns vary and can be negative; fees are charged whatever happens.</p>`;
 const svg=$('#fe'),ins=['fa','fy','f1','f2'].map(i=>$('#'+i));
 const draw=user=>{if(!svg.isConnected)return;const[a,n,x,y]=ins.map(i=>+i.value),gA=1.06*(1-x/100),gB=1.06*(1-y/100);
  $('#fav').textContent=money(a);$('#fyv').textContent=n;$('#f1v').textContent=x.toFixed(2)+'%';$('#f2v').textContent=y.toFixed(2)+'%';
  const A=[],B=[];for(let k=0;k<=n;k++){A.push([k,a*gA**k]);B.push([k,a*gB**k])}const t=axis(Math.max(A[n][1],B[n][1])*1.05),xt=[];for(let k=0;k<=n;k+=n>20?10:n>8?5:1)xt.push(k);
  plot(svg,{x:[0,n],y:[0,t.top],xt,yt:t.t,fx:v=>v,fy:kfmt,xl:'Years',yl:'Value',lines:[{p:B,c:'red',label:'High fee',dy:18},{p:A,c:'ink',label:'Low fee'}]});
  $('#feA').textContent=money(A[n][1]);$('#feB').textContent=money(B[n][1]);$('#feD').textContent=money(Math.abs(A[n][1]-B[n][1]));
  $('#feN').textContent=`First-year fee: ${money(a*1.06*x/100)} in the low-fee fund, ${money(a*1.06*y/100)} in the high-fee fund.`;
  const ok=a===10000&&n===30&&Math.abs(x-.05)<1e-9&&Math.abs(y-1)<1e-9;$('#fk').className=ok?'y':'';
  if(ok){$('#feN').textContent+=` Over 30 years the 1% fee costs ${money(A[n][1]-B[n][1])}: about ${Math.round((1-B[n][1]/A[n][1])*100)}% of what you would otherwise have.`;if(user)done()}};
 ins.forEach(i=>i.oninput=()=>draw(true));new ResizeObserver(()=>draw(false)).observe(svg);
},
overlap(el,done){
 const F=[['Fund A: Big Company Index',[['Orbit Software',7],['Helio Chips',6],['Cloudline',5],['Northstar Bank',3],['Greenleaf Foods',3],['Atlas Energy',2],['Brightwave Health',2],['Summit Retail',2]]],
  ['Fund B: Tech Leaders',[['Orbit Software',18],['Helio Chips',15],['Cloudline',12],['Pixel Forge',8],['Datapath',7],['Quanta Devices',6],['Streamly',5],['Netgrid',4]]],
  ['Fund C: International Developed',[['Kestrel Motors (Japan)',3],['Alpenbank (Switzerland)',2],['Maple Rail (Canada)',2],['Nordic Pharma (Denmark)',2],['Thames Energy (UK)',2],['Rhine Chemicals (Germany)',2],['Coral Telecom (Australia)',1.5],['Seine Luxury (France)',1.5]]]];
 const shared=new Set(F[0][1].map(x=>x[0]).filter(n=>F[1][1].some(y=>y[0]===n)));
 el.innerHTML=`<div class="funds">${F.map(f=>`<div><b>${f[0]}</b><small>Top 8 holdings, % of fund</small><ol>${f[1].map(h=>`<li>${shared.has(h[0])?'\u2605 ':''}${h[0]} <span>${h[1]}%</span></li>`).join('')}</ol></div>`).join('')}</div>
  <p class="note">\u2605 = held in the top 8 of both Fund A and Fund B. Made-up funds and companies.</p><div id="ovq"></div>`;
 picks($('#ovq'),[
  {q:'1. Which two funds overlap the most?',o:['A and C','B and C','A and B','None of them overlap'],a:2,why:'Fund A and Fund B share three of their biggest holdings.'},
  {q:'2. How much of Fund B is in the three starred companies?',o:['18%','45%','100%','7%'],a:1,why:'18% + 15% + 12% = 45% of Fund B is in companies Fund A already holds.',hint:'Add up Fund B\u2019s percentages for the starred companies.'},
  {q:'3. You already own Fund A. Which second fund adds the most diversification?',o:['Fund B','Fund C','Another copy of Fund A','None: one fund is always enough'],a:1,why:'Fund C holds different companies in different countries, so it does not repeat what Fund A owns.'}],done,'Overlap spotted. Two funds with different names can still be a bet on the same handful of companies.');
},
'mini-index'(el,done){
 const Co=[['Orbit Software',400],['Northstar Bank',250],['Greenleaf Foods',200],['Atlas Energy',100],['Summit Retail',50]],tot=Co.reduce((a,c)=>a+c[1],0);
 el.innerHTML=`<div class="lab"><div><div class="scroll"><table class="stack"><thead><tr><th>Company</th><th>Market cap</th><th>Your weight</th></tr></thead><tbody>${Co.map((c,i)=>`<tr><td>${c[0]}</td><td>$${c[1]} billion</td><td id="miw${i}"></td></tr>`).join('')}</tbody></table></div>
  <div class="big"><div><small>Total weight</small><b id="miT"></b></div><div><small>All five companies</small><b>$${tot.toLocaleString('en-US')} billion</b></div></div><p class="note">Market-cap weight = a company\u2019s market cap \u00f7 the total of all five.</p><p class="why" id="miW" aria-live="polite"></p></div>
  <div class="ctl">${Co.map((c,i)=>slider('mi'+i,c[0],0,60,1,20)).join('')}<ul class="checks"><li id="mik">Every weight within 1 point, total 100%</li></ul></div></div>`;
 const ins=Co.map((_,i)=>$('#mi'+i));
 const draw=user=>{const w=ins.map(x=>+x.value),s=w.reduce((a,b)=>a+b,0);w.forEach((v,i)=>{$('#mi'+i+'v').textContent=v+'%';$('#miw'+i).textContent=v+'%'});$('#miT').textContent=s+'%';
  const ok=Math.abs(s-100)<=1&&w.every((v,i)=>Math.abs(v-Co[i][1]/tot*100)<=1);$('#mik').className=ok?'y':'';
  $('#miW').textContent=ok?`Cap-weighted. If ${Co[0][0]} fell 20%, your fund would fall about ${(w[0]*.2).toFixed(0)}%; in an equal-weight fund, where each company is 20%, it would fall 4%. The biggest companies move cap-weighted indexes the most.`:s!==100?`Your weights add up to ${s}%. A fund\u2019s weights must total 100%.`:'Totals 100%, but some weights do not match market cap yet.';
  if(ok&&user)done()};
 ins.forEach(x=>x.oninput=()=>draw(true));draw(false);
}
});
Object.assign(EX,{
'inv2-bb'(el,done){
 const S=MD.spx,[i0,i1]=span(S.d,'2007-01-03','2013-06-28'),at=d=>S.d.findIndex(x=>x>=d);
 const W=[['A','2007-10-09','2009-03-09'],['B','2009-03-09','2011-04-29'],['C','2011-04-29','2012-05-31'],['D','2012-06-01','2013-06-28']].map(([n,a,b])=>{const i=at(a),j=at(b),ch=S.c[j]/S.c[i]-1,lo=Math.min(...S.c.slice(i,j+1));return{n,i,j,ch,lo,k:ch>=.2?0:ch<=-.2?1:2}});
 const L=['Bull market','Bear market','Sideways'];
 el.innerHTML=`<div class="xc"></div><div id="bbq"></div>${note(SRC+' Labels use the 20% rule of thumb, measured from the start to the end of each window.')}`;
 pchart(el.querySelector('.xc'),{label:'S&P 500 daily closes, 2007 to mid-2013, with four shaded windows A to D',d:S.d,line:S.c,name:'S&P 500',fmt:idx,i0,i1,shade:W.map(w=>[w.i,w.j,w.n]),hint:'Hover the chart, or focus it and use the arrow keys, to read the index on any day.'});
 picks($('#bbq'),W.map(w=>({who:`Window ${w.n}.`,q:`${fd(S.d[w.i])} to ${fd(S.d[w.j])}`,o:L,a:w.k,why:`${L[w.k]}: from ${idx(S.c[w.i])} to ${idx(S.c[w.j])}, ${pct(w.ch)}.${w.n==='C'?` Inside this window the index fell to ${idx(w.lo)}, about ${pct(w.lo/S.c[w.i]-1)}: a sharp correction, just short of a bear market.`:''}`,hint:'Compare the level at the start and the end of the shaded window. Is the change bigger than 20% either way?'})),done,'All four labelled. Notice that the biggest bull market here started at the moment the news felt worst, in March 2009.');
}
});

/* ---------- round 4: Course 1 modules 6, 8 and 9 ---------- */
const PH=['Expansion','Peak','Contraction','Trough'];
Object.assign(LABS,{
'income-build'(el,done){
 const L=[['Gross profit','Revenue minus cost of goods sold',1080000],['Operating profit','Gross profit minus operating expenses',440000],['Profit before tax','Operating profit minus interest',400000],['Net profit','Profit before tax minus taxes',300000]];
 el.innerHTML=`<article class="stmt"><header><b>Crumb &amp; Co. bakeries (made up)</b><span>Last year</span></header><div class="scroll"><table class="stack"><thead><tr><th>Item</th><th>Amount</th></tr></thead><tbody>
  <tr><td>Revenue (all sales)</td><td>$2,400,000</td></tr><tr><td>Cost of goods sold (flour, butter, bakers\u2019 wages)</td><td>$1,320,000</td></tr><tr><td>Operating expenses (rent, marketing, managers)</td><td>$640,000</td></tr><tr><td>Interest on loans</td><td>$40,000</td></tr><tr><td>Taxes</td><td>$100,000</td></tr></tbody></table></div></article>
  <h3>Your income statement</h3><div class="ibl">${L.map((l,i)=>`<label for="ib${i}"><b>${l[0]}</b><small>${l[1]}</small><input id="ib${i}" class="num" inputmode="numeric" placeholder="$"></label><small class="fb" id="ibf${i}" aria-live="polite"></small>`).join('')}</div>
  <div class="presets"><button id="ibc">Check my statement</button></div><p class="why" id="ibw" aria-live="polite"></p>`;
 $('#ibc').onclick=()=>{let ok=0;L.forEach((l,i)=>{const v=+($('#ib'+i).value||'').replace(/[$,\s]/g,''),f=$('#ibf'+i);if(v===l[2]){ok++;f.textContent='\u2713 '+money(l[2])}else f.textContent=$('#ib'+i).value?`Not yet. ${l[1]}.`:''});
  const w=$('#ibw');if(ok===L.length){w.textContent='All four lines correct. Margins: gross 45%, operating 18.3%, net 12.5%. So of every $1 of bread sold, Crumb & Co. keeps 12.5 cents as profit.';done()}else w.textContent=`${ok} of 4 correct. Work down the statement: each line starts from the one above it.`};
},
'compare-co'(el,done){
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Measure</th><th>Peak Gear</th><th>Trailhead Supply</th></tr></thead><tbody>
  <tr><td>Revenue</td><td>$800 million</td><td>$500 million</td></tr><tr><td>Revenue growth last year</td><td>4%</td><td>18%</td></tr><tr><td>Operating profit</td><td>$120 million</td><td>$30 million</td></tr><tr><td>Operating margin</td><td>15%</td><td>6%</td></tr>
  <tr><td>Debt</td><td>$200 million</td><td>$450 million</td></tr><tr><td>Yearly interest</td><td>$10 million</td><td>$25 million</td></tr><tr><td>P/E ratio</td><td>14</td><td>40</td></tr></tbody></table></div><p class="note">Two made-up outdoor-gear companies.</p><div id="ccq"></div>`;
 const SWQ=['Strength','Weakness','Could be either'];
 picks($('#ccq'),[
  {q:'1. Which company keeps more profit from each dollar of sales?',o:['Peak Gear','Trailhead Supply','They are the same'],a:0,why:'Peak Gear\u2019s 15% operating margin beats Trailhead\u2019s 6%.'},
  {q:'2. Which company is growing faster?',o:['Peak Gear','Trailhead Supply','They are the same'],a:1,why:'Trailhead grew revenue 18%, against 4%.'},
  {q:'3. Which company\u2019s debt looks riskier?',o:['Peak Gear','Trailhead Supply','Neither'],a:1,why:'Trailhead\u2019s $30 million of profit covers its $25 million of interest only 1.2 times; Peak Gear covers its interest 12 times.',hint:'Divide each company\u2019s operating profit by its yearly interest.'},
  {who:'Strength or weakness?',q:'Trailhead\u2019s interest is covered only 1.2 times.',o:SWQ,a:1,why:'A small fall in profit could leave it unable to pay its interest.'},
  {who:'Strength or weakness?',q:'Peak Gear\u2019s operating margin is 15%.',o:SWQ,a:0,why:'Healthy margins give a cushion in hard times.'},
  {who:'Strength or weakness?',q:'Trailhead\u2019s P/E of 40 shows investors expect a lot of growth.',o:SWQ,a:2,why:'High expectations show confidence, but if growth slows the price has further to fall.'}],done,'Comparison done. The faster-growing company is not automatically the better investment: it is also the more fragile one here.');
},
report(el,done){
 const F=[['Company, ticker and how it makes money','Who pays this company, for what, and how often?'],['Competitive advantage','Brand, network effect, switching costs, cost advantage, patents, or none?'],['Financial health','Is revenue growing? Are margins healthy? How much debt does it have?'],['Valuation','What is its P/E, and how does that compare with similar companies?'],['Main risks','What could go wrong for this business?'],['Conclusion and open questions','What do you think, and what would you want to find out before deciding anything?']];
 S.reports=S.reports||{};const R=S.reports;
 el.innerHTML=`<p class="note">Tip: company websites publish annual reports, and many free finance sites show revenue, margins, debt and P/E. Use only public information.</p>${F.map((f,i)=>`<label class="k" for="rp${i}">${i+1}. ${f[0]}</label><small>${f[1]}</small><textarea id="rp${i}" rows="3">${esc(R[i]||'')}</textarea>`).join('')}
  <ul class="checks"><li id="rpk">All 6 sections written (a sentence or two each)</li></ul><div class="presets"><button id="rpd">Download my report</button></div><p class="note" id="rps" aria-live="polite"></p>`;
 const full=()=>F.every((_,i)=>(R[i]||'').trim().length>=20);let tm;
 F.forEach((_,i)=>$('#rp'+i).addEventListener('input',e=>{R[i]=e.target.value;clearTimeout(tm);tm=setTimeout(()=>{save();$('#rps').textContent='Saved in this browser.';$('#rpk').className=full()?'y':'';if(full())done()},400)}));
 $('#rpk').className=full()?'y':'';
 $('#rpd').onclick=()=>{const t='Company research report\n\n'+F.map((f,i)=>`${i+1}. ${f[0]}\n${(R[i]||'').trim()||'(not written yet)'}\n`).join('\n')+'\nWritten in Ticker Academy for practice. Not financial advice.\n';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download='research-report.txt';document.body.appendChild(a);a.click();a.remove();$('#rps').textContent='Downloaded as research-report.txt.'};
},
cycle(el,done){
 const I=[['Jobs and spending grow steadily.','Low but starting to rise.','Consumer discretionary (cars, travel, gadgets), industrials and technology often do well.'],['Growth is strong; hiring is hard because few people are looking for work.','Inflation is rising, and the central bank raises rates to cool things down.','Energy and materials often do well; investors start to get cautious.'],['Spending slows, companies cut jobs, unemployment rises.','Inflation eases; the central bank may start cutting rates.','Consumer staples, health care and utilities often hold up better.'],['Things stop getting worse. The first new hiring appears.','Rates are low to encourage borrowing.','Shares often start recovering before the economy feels better.']];
 const X=[140,260,410,560],Y=[150,60,150,240];let p=0,tm=null;
 el.innerHTML=`<div class="cyc"><svg viewBox="0 0 680 300" role="img" aria-label="An economic cycle drawn as a wave, with a marker at the current phase">
  <path d="M20 240 C 130 240, 150 60, 260 60 C 370 60, 450 240, 560 240 C 610 240, 640 200, 670 160" class="cw"/>${PH.map((n,i)=>`<text x="${X[i]+(i===0?-20:i===2?20:0)}" y="${Y[i]+(i===1?-18:i===3?34:5)}" text-anchor="${i===0?'end':i===2?'start':'middle'}" class="cl">${n}</text>`).join('')}<g id="cyd"><circle r="12" class="cdot"/></g></svg>
  <div><div class="seg" role="group" aria-label="Phase">${PH.map((n,i)=>`<button data-ph="${i}">${n}</button>`).join('')}</div><button class="btn ghost sm" id="cyp">Play the cycle</button><dl class="cyi" id="cyi" aria-live="polite"></dl></div></div><div id="cyq"></div>`;
 const show=()=>{$('#cyd').setAttribute('style',`transform:translate(${X[p]}px,${Y[p]}px)`);$$('[data-ph]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ph===p));
  $('#cyi').innerHTML=`<dt>${PH[p]}</dt><dd><b>Jobs and spending:</b> ${I[p][0]}</dd><dd><b>Inflation and rates:</b> ${I[p][1]}</dd><dd><b>Sectors:</b> ${I[p][2]}</dd>`};
 el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-ph]');if(b){clearInterval(tm);p=+b.dataset.ph;show()}});
 $('#cyp').onclick=()=>{clearInterval(tm);p=0;show();let k=0;tm=setInterval(()=>{if(!el.isConnected||++k>3){clearInterval(tm);return}p=k;show()},RM?1200:2200)};show();
 picks($('#cyq'),[
  {q:'Companies are hiring as fast as they can, inflation is climbing, and the central bank is raising rates.',o:PH,a:1,why:'Peak: strong growth that is starting to overheat.'},
  {q:'Factories cut shifts, unemployment rises and shoppers cut back.',o:PH,a:2,why:'Contraction: the economy is shrinking.'},
  {q:'Things have stopped getting worse. Rates are low and the first new jobs appear.',o:PH,a:3,why:'Trough: the low point, before recovery.'},
  {q:'Steady growth, more hiring, and people start buying cars and holidays again.',o:PH,a:0,why:'Expansion: the economy is growing.'}],done,'All four phases identified. Real cycles are messier: phases can be short or long, and they are only clear afterwards.');
},
headlines(el,done){
 picks(el,[
  {who:'Headline:',q:'\u201cCentral bank raises interest rates by half a point\u201d',o:['Borrowing gets more expensive, and existing bond prices tend to fall','Airlines face higher fuel costs','Every share price must rise','Shops will sell more'],a:0,why:'Higher rates raise the cost of loans and make older, lower-paying bonds less attractive.'},
  {who:'Headline:',q:'\u201cOil prices jump 30% after a supply cut\u201d',o:['Savings accounts pay less','Airlines and delivery companies face higher fuel costs','Interest rates must fall','Nothing changes for any business'],a:1,why:'Fuel is one of the biggest costs for airlines and delivery firms.'},
  {who:'Headline:',q:'\u201cUnemployment falls to its lowest level in decades\u201d',o:['Every company goes bankrupt','More people earning means more spending, though rising wages may add to inflation','Bond prices always double','Shares must crash'],a:1,why:'A strong jobs market supports spending, but can also push up prices.'},
  {who:'Headline:',q:'\u201cRetail sales fall for a third month in a row\u201d',o:['Shops and consumer discretionary companies may sell less','Oil prices must rise','The central bank must raise rates','Utilities go out of business'],a:0,why:'Weak spending hits companies that sell things people can put off buying.'},
  {who:'Headline:',q:'\u201cRegulators approve a new drug after successful trials\u201d',o:['All health companies fall','The drug maker\u2019s shares may rise, if approval was not already expected','Interest rates rise','The S&P 500 doubles'],a:1,why:'Good news moves a price most when it is a surprise.'},
  {who:'Headline:',q:'\u201cGovernment announces large spending on roads and bridges\u201d',o:['Construction and materials companies may get more orders','Tech companies must fall','Savings rates go to zero','Nothing happens to any company'],a:0,why:'New projects mean orders for builders and suppliers.'}],done,'All six matched. Notice the careful words: "may" and "tend to". Headlines suggest possible effects; they never guarantee them.');
},
calendar(el,done){
 el.innerHTML=`<article class="stmt" aria-label="Practice economic calendar"><header><b>Economic calendar: practice week (made up)</b><span>Times are US Eastern Time</span></header><div class="scroll"><table class="stack"><thead><tr><th>Day</th><th>Release</th><th>Previous</th><th>Forecast</th><th>Actual</th></tr></thead><tbody>
  <tr><td>Tue 8:30 a.m.</td><td>Consumer Price Index, yearly change</td><td>3.0%</td><td>3.1%</td><td>3.2%</td></tr><tr><td>Wed 2:00 p.m.</td><td>Central bank interest rate decision</td><td>4.50%</td><td>4.50%</td><td>4.50%</td></tr>
  <tr><td>Thu 8:30 a.m.</td><td>Weekly jobless claims</td><td>220,000</td><td>225,000</td><td>224,000</td></tr><tr><td>Fri 8:30 a.m.</td><td>Jobs report: new jobs added</td><td>180,000</td><td>170,000</td><td>95,000</td></tr><tr><td>Fri 8:30 a.m.</td><td>Unemployment rate</td><td>4.0%</td><td>4.0%</td><td>4.3%</td></tr></tbody></table></div></article><div id="caq"></div>`;
 picks($('#caq'),[
  {q:'1. Which release was the biggest surprise compared with its forecast?',o:['Consumer Price Index','Interest rate decision','Weekly jobless claims','Jobs report'],a:3,why:'95,000 new jobs against a forecast of 170,000: far weaker than expected.',hint:'Compare each actual figure with its forecast, not with the previous one.'},
  {q:'2. The rate decision matched the forecast exactly. What is the usual effect?',o:['A small reaction, because it was already expected','A huge rally','A crash','Markets close for the day'],a:0,why:'When news matches expectations, it is often already reflected in prices.'},
  {q:'3. After the weak jobs report, shares rose. What is a sensible explanation?',o:['Investors expected the central bank to cut rates sooner','Weak jobs are always good for shares','The report was ignored','Someone made a mistake'],a:0,why:'Lower rates can help share prices, so weak data can sometimes lift them.'},
  {q:'4. Which statement about reactions to Friday\u2019s jobs report is most accurate?',o:['Stocks must fall','Stocks, bonds and the dollar can react differently, and the first move may reverse','Nothing will change','Every market falls by the same amount'],a:1,why:'One event can move different markets in different directions, and early reactions are often unreliable.'}],done,'Calendar read. Forecast versus actual is what moves markets, and the first reaction is not always the lasting one.');
}
});
Object.assign(EX,{
'inv8-zoom'(el,done){
 const M=MD.spx,[i0,i1]=span(M.d,'2007-01-03','2013-06-28');
 const agg=key=>{const o={d:[],o:[],h:[],l:[],c:[]};let g=null;for(let i=i0;i<=i1;i++){const k=key(M.d[i]),v=M.c[i];if(k!==g){g=k;o.d.push(k);o.o.push(i>i0?M.c[i-1]:v);o.h.push(v);o.l.push(v);o.c.push(v)}else{const j=o.d.length-1;o.h[j]=Math.max(o.h[j],v);o.l[j]=Math.min(o.l[j],v);o.c[j]=v}}return o};
 const wk=d=>{const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()-((t.getUTCDay()+6)%7));return t.toISOString().slice(0,10)};
 const T={daily:null,weekly:agg(wk),monthly:agg(d=>d.slice(0,7))};let tf='daily';
 const HL=[{v:1365,cls:'mut',label:'1,340 to 1,365'},{v:1340,cls:'mut'}];
 el.innerHTML=`<div class="seg" role="group" aria-label="Timeframe">${Object.keys(T).map(k=>`<button data-tf="${k}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div><div class="xc"></div><div id="zq"></div>${note(SRC+' Weekly and monthly candles are built from daily closing prices, so their highs and lows use closes. The dotted lines mark 1,340 and 1,365.')}`;
 const show=()=>{$$('[data-tf]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tf===tf));const t=T[tf];
  pchart(el.querySelector('.xc'),tf==='daily'?{label:'S&P 500 daily closes, 2007 to mid-2013',d:M.d,line:M.c,name:'S&P 500',fmt:idx,i0,i1,hl:HL,hint:'Daily closes. Hover, or focus the chart and use the arrow keys.'}:{label:`S&P 500 ${tf} candles, 2007 to mid-2013`,d:t.d,o:t.o,h:t.h,l:t.l,c:t.c,i0:0,i1:t.d.length-1,fmt:idx,hl:HL,hint:`${t.d.length} ${tf} candles. Hollow candles closed up; solid red closed down.`})};
 el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-tf]');if(b){tf=b.dataset.tf;show()}});show();
 picks($('#zq'),[
  {q:'1. On the monthly chart, how would you describe March 2009 to mid-2013?',o:['An uptrend of higher highs and higher lows','A downtrend of lower highs and lower lows','A sideways range','Impossible to describe'],a:0,why:'From about 677 in March 2009 to over 1,600 in 2013, with each dip stopping higher.',hint:'Switch to Monthly and follow the highs and lows after the 2009 bottom.'},
  {q:'2. The August 2011 fall looks dramatic on the daily chart. On the monthly chart, it looks like\u2026',o:['The start of a new crash','A sharp dip inside a longer uptrend','Nothing at all','A bull market'],a:1,why:'The monthly chart shows it as a dip that recovered within months.'},
  {q:'3. In 2011 the index turned down between 1,340 and 1,365 three times. Which description avoids predicting?',o:['The index will never get above 1,365','It is an area of interest: price turned down there before, so it is worth watching','It is a guaranteed place to sell','It proves a crash is coming'],a:1,why:'An area of interest describes the past. In early 2012 the index pushed straight through it.'},
  {q:'4. To describe the long-term trend, which chart should you check first?',o:['A one-minute chart','The monthly or weekly chart','The daily chart only','Any chart, they all look the same'],a:1,why:'Longer timeframes show the big picture first; then zoom in for detail.'}],done,'Described without predicting. Start wide, then zoom in, and keep every level as a question, not a promise.');
}
});
