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
 $('#rpd').onclick=()=>{const t='Company research report\n\n'+F.map((f,i)=>`${i+1}. ${f[0]}\n${(R[i]||'').trim()||'(not written yet)'}\n`).join('\n')+'\nWritten in Prosperity Market Academy for practice. Not financial advice.\n';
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

/* ---------- round 5: Course 1 modules 10 and 11 ---------- */
function donut(parts){let a=-Math.PI/2,g='';const R=80,r=48,tot=parts.reduce((s,p)=>s+p.v,0)||1;
 parts.forEach(p=>{if(!p.v)return;const b=a+p.v/tot*Math.PI*2,big=b-a>Math.PI?1:0,pt=(rr,t)=>`${100+rr*Math.cos(t)} ${100+rr*Math.sin(t)}`;
  g+=b-a>=Math.PI*2-1e-6?`<circle cx="100" cy="100" r="${(R+r)/2}" fill="none" stroke="${p.c}" stroke-width="${R-r}"/>`:`<path d="M${pt(R,a)} A${R} ${R} 0 ${big} 1 ${pt(R,b)} L${pt(r,b)} A${r} ${r} 0 ${big} 0 ${pt(r,a)}Z" fill="${p.c}" stroke="var(--card)" stroke-width="2"/>`;a=b});
 return `<svg viewBox="0 0 200 200" class="dn" role="img" aria-label="Allocation chart: ${parts.filter(p=>p.v).map(p=>p.n+' '+p.v+'%').join(', ')||'empty'}">${g||'<circle cx="100" cy="100" r="64" fill="none" stroke="var(--line)" stroke-width="32"/>'}</svg>`}
const DC=['#101010','#005c45','#d4af37','#5b6670','#8fc2ae','#8a6d12','#c9d0d6'];
Object.assign(LABS,{
builder(el,done){
 const H=[['us','US total market index fund',1,0],['intl','International index fund',1,1],['bond','US bond index fund',0,0],['cash','Cash and savings',0,0],['td','Target-date 2060 fund (about 90% stocks, a third of them international)',.9,.3],['single','Orbit Software shares (one company)',1,0],['crypto','Cryptocurrency',0,0]];
 const w={};
 el.innerHTML=`<div class="pb"><div><h3>Investments</h3><ul class="tray" id="pbT"></ul></div><div><h3>Jamie\u2019s portfolio</h3><div class="drop" id="pbD" aria-label="Portfolio: drop investments here"><p class="note" id="pbE">Drag an investment here, or use its Add button.</p><ul id="pbL"></ul></div>
  <div class="pbc"><div id="pbC"></div><ul class="checks" id="pbK"></ul></div></div></div><p class="why" id="pbW" aria-live="polite"></p><p class="note">Practice for a made-up person. Not a recommendation for anyone\u2019s real money.</p>`;
 const rules=()=>{const t=Object.values(w).reduce((a,b)=>a+b,0),st=H.reduce((a,h)=>a+(w[h[0]]||0)*h[2],0),intl=H.reduce((a,h)=>a+(w[h[0]]||0)*h[3],0),spec=(w.single||0)+(w.crypto||0),n=Object.values(w).filter(v=>v>0).length;
  return[[t===100,`Weights add up to 100% (now ${t}%)`],[st>=60&&st<=90,`Stocks between 60% and 90% (now ${Math.round(st)}%)`],[intl>=15,`At least 15% outside the US (now ${Math.round(intl)}%)`],[spec<=10,`No more than 10% in one company and crypto combined (now ${spec}%)`],[n>=3||(w.td||0)>=50,'Well diversified: at least 3 holdings, or a target-date fund as the core']]};
 const draw=user=>{$('#pbT').innerHTML=H.filter(h=>!(h[0] in w)).map(h=>`<li draggable="true" data-h="${h[0]}"><span>${h[1]}</span><button class="btn ghost sm" data-add="${h[0]}" aria-label="Add ${h[1]}">Add</button></li>`).join('')||'<li class="note">All investments added.</li>';
  $('#pbE').hidden=Object.keys(w).length>0;
  $('#pbL').innerHTML=H.filter(h=>h[0] in w).map(h=>`<li><label for="pw_${h[0]}"><span class="sw" style="background:${DC[H.indexOf(h)]}"></span>${h[1]} <b>${w[h[0]]}%</b></label><input type="range" id="pw_${h[0]}" data-w="${h[0]}" min="0" max="100" step="5" value="${w[h[0]]}"><button class="btn ghost sm" data-rm="${h[0]}" aria-label="Remove ${h[1]}">Remove</button></li>`).join('');
  drawC(user)};
 const drawC=user=>{$('#pbC').innerHTML=donut(H.filter(h=>h[0] in w).map(h=>({n:h[1].split(' (')[0],v:w[h[0]],c:DC[H.indexOf(h)]})));const R=rules();
  $('#pbK').innerHTML=R.map(r=>`<li class="${r[0]?'y':''}">${r[1]}</li>`).join('');
  if(R.every(r=>r[0])){$('#pbW').textContent='All five rules met. There is more than one right answer: a single target-date fund, or a mix of US, international and bond index funds, can both fit Jamie.';if(user)done()}else $('#pbW').textContent=''};
 const add=id=>{if(!(id in w)){w[id]=0;draw(true);$('#pw_'+id)?.focus()}};
 el.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),r=e.target.closest('[data-rm]');if(a)add(a.dataset.add);if(r){delete w[r.dataset.rm];draw(true)}});
 el.addEventListener('input',e=>{const s=e.target.closest('[data-w]');if(!s)return;w[s.dataset.w]=+s.value;s.previousElementSibling.querySelector('b').textContent=s.value+'%';drawC(true)});
 el.addEventListener('dragstart',e=>{const li=e.target.closest('[data-h]');if(li)e.dataTransfer.setData('text/plain',li.dataset.h)});
 const D=$('#pbD');D.addEventListener('dragover',e=>{e.preventDefault();D.classList.add('over')});D.addEventListener('dragleave',()=>D.classList.remove('over'));
 D.addEventListener('drop',e=>{e.preventDefault();D.classList.remove('over');const id=e.dataTransfer.getData('text/plain');if(H.some(h=>h[0]===id))add(id)});
 draw(false);
},
'risk-levels'(el,done){
 const M=[['Conservative',30,'roughly 5% to 6%','roughly \u221210% to \u221215%',15],['Moderate',60,'roughly 7% to 8%','roughly \u221220% to \u221230%',30],['Aggressive',90,'roughly 8% to 10%','roughly \u221235% to \u221245%',45]];
 el.innerHTML=`<div class="rl">${M.map(m=>`<div><b>${m[0]}</b><small>${m[1]}% stocks, ${100-m[1]}% bonds</small><div class="mbar" aria-hidden="true"><i style="width:${m[1]}%"></i><i style="width:${100-m[1]}%"></i></div><dl><dt>Long-run yearly average</dt><dd>${m[2]}</dd><dt>A bad year</dt><dd>${m[3]}</dd></dl><div class="wy" aria-hidden="true"><i style="width:${m[4]/45*100}%"></i></div></div>`).join('')}</div>
  <p class="note">Illustrative ranges based on long periods of US history. Exact figures depend on the years and data used, and are not forecasts. The bar under each mix shows how deep a bad year can go.</p><div id="rlq"></div>`;
 const O=M.map(m=>m[0]);
 picks($('#rlq'),[
  {who:'Leah, 62.',q:'Retiring in 3 years. A big fall now would upset her plans, and she wants steadier value.',o:O,a:0,why:'A short time horizon and low tolerance point to a conservative mix.'},
  {who:'Marcus, 45.',q:'Investing for 20 years. Can sit through some falls, but a very deep one would worry him.',o:O,a:1,why:'A long horizon with medium tolerance fits a moderate mix.'},
  {who:'Tia, 24.',q:'Investing for 40 years, has an emergency fund, and plans to keep investing through falls.',o:O,a:2,why:'Decades of time and high tolerance can support an aggressive mix.'}],done,'All three matched. The right mix depends on time and on how much of a fall you can live through without selling.');
},
concentrate(el,done){
 const P=[['Portfolio 1',[['Helio Chips shares (the owner\u2019s employer)',70],['S&P 500 index fund',20],['Cash',10]]],['Portfolio 2',[['S&P 500 index fund',40],['US large-company growth fund',30],['US technology fund',30]]],['Portfolio 3',[['US total market index fund',50],['International index fund',25],['US bond index fund',25]]]];
 el.innerHTML=`<div class="funds">${P.map(p=>`<div><b>${p[0]}</b><ol>${p[1].map(h=>`<li>${h[0]} <span>${h[1]}%</span></li>`).join('')}</ol></div>`).join('')}</div><p class="note">Made-up portfolios.</p><div id="coq"></div>`;
 const O=P.map(p=>p[0]);
 picks($('#coq'),[
  {q:'1. Which portfolio has the biggest concentration risk?',o:O,a:0,why:'70% in one company, and the same company pays the owner\u2019s wages.'},
  {q:'2. Which portfolio looks spread out but has a lot of hidden overlap?',o:O,a:1,why:'All three funds are full of the same large US companies, especially technology.',hint:'Think about which companies each of the three funds would hold.'},
  {q:'3. Which portfolio is the best diversified?',o:O,a:2,why:'US and international shares plus bonds: different companies, countries and kinds of investment.'}],done,'Concentration and overlap spotted. Count what you really own, not how many fund names you have.');
},
returns(el,done){
 const L=[['Price return','Change in value \u00f7 starting value',6],['Total return','(Change in value + dividends) \u00f7 starting value',8],['Compared with the benchmark','Your total return minus the benchmark\u2019s return, in percentage points',-1]];
 el.innerHTML=`<article class="stmt"><header><b>A year for a made-up portfolio</b><span>No money was added or taken out during the year</span></header><div class="scroll"><table class="stack"><thead><tr><th>Item</th><th>Amount</th></tr></thead><tbody>
  <tr><td>Value at the start of the year</td><td>$20,000</td></tr><tr><td>Value at the end of the year</td><td>$21,200</td></tr><tr><td>Dividends received in cash</td><td>$400</td></tr><tr><td>Benchmark return for the year</td><td>9%</td></tr></tbody></table></div></article>
  <div class="ibl">${L.map((l,i)=>`<label for="rt${i}"><b>${l[0]} (%)</b><small>${l[1]}</small><input id="rt${i}" class="num" inputmode="decimal" placeholder="%"></label><small class="fb" id="rtf${i}" aria-live="polite"></small>`).join('')}</div>
  <div class="presets"><button id="rtc">Check my answers</button></div><p class="why" id="rtw" aria-live="polite"></p>`;
 $('#rtc').onclick=()=>{let ok=0;L.forEach((l,i)=>{const raw=($('#rt'+i).value||'').replace(/[%\s+]/g,'').replace('\u2212','-'),v=parseFloat(raw),f=$('#rtf'+i);if(raw!==''&&Math.abs(v-l[2])<.05){ok++;f.textContent='\u2713 '+(l[2]>0?'':'')+l[2]+(i===2?' points':'%')}else f.textContent=raw?`Not yet. ${l[1]}.`:''});
  const w=$('#rtw');if(ok===3){w.textContent='All three right. The portfolio made 8% in total, but trailed its 9% benchmark by 1 point. Making money and doing well against a fair yardstick are different questions.';done()}else w.textContent=`${ok} of 3 correct.${ok<3?' For the benchmark comparison, a result below the benchmark is a negative number.':''}`};
},
rebalance(el,done){
 el.innerHTML=`<div class="lab"><div><div class="rb"><div><small>Stocks</small><div class="rtb"><i id="rbS"></i></div><b id="rbSv"></b></div><div><small>Bonds</small><div class="rtb"><i id="rbB"></i></div><b id="rbBv"></b></div></div><p class="why" id="rbW" aria-live="polite"></p></div>
  <div class="ctl">${slider('rbm','Move from stocks to bonds',0,20000,500,0)}<ul class="checks"><li id="rbk">Exactly 60% stocks and 40% bonds</li></ul><p class="note">Target: 60/40. Total value: $120,000.</p></div></div>
  <p class="note">In a taxable account, selling can create a tax bill. Another way to rebalance is to send new contributions to whatever is below target until the mix is back.</p>`;
 const m=$('#rbm');const draw=user=>{const x=+m.value,s=78000-x,b=42000+x;$('#rbmv').textContent=money(x);
  $('#rbS').style.width=s/1200+'%';$('#rbB').style.width=b/1200+'%';$('#rbSv').textContent=`${money(s)} \u00b7 ${(s/1200).toFixed(1)}%`;$('#rbBv').textContent=`${money(b)} \u00b7 ${(b/1200).toFixed(1)}%`;
  const ok=s===72000;$('#rbk').className=ok?'y':'';$('#rbW').textContent=ok?'Back to 60/40: $6,000 moved from stocks to bonds. You sold some of what had grown most, which also means selling high and buying what is relatively cheaper.':x===0?'Stocks had a strong year, so the mix has drifted to 65/35: more risk than planned.':s>72000?'Still too much in stocks. Keep going.':'Too far: now there is too much in bonds.';
  if(ok&&user)done()};m.oninput=()=>draw(true);draw(false);
},
downturn(el,done){
 const P=[100,97,90,88,82,76,70,66,68,72,75,78,80,83,86,88,91,93,96,98,100,102,104,105,107];
 const DP={2:'Month 2. Headlines: \u201cStocks slide as recession fears grow.\u201d Your portfolio is down about 10%.',6:'Month 6. Headlines: \u201cWorst six months in years. Experts warn of more pain.\u201d You are down about 30%.',9:'Month 9. Headlines: \u201cA shaky rally, but is it real?\u201d Prices have started to recover.',13:'Month 13. Headlines: \u201cMarkets claw back losses as the economy steadies.\u201d',18:'Month 18. Headlines: \u201cStocks near their old highs.\u201d'};
 let m=0,sh=500,cash=0,inv=true,con=true;const mine=[[0,50000]],plan=[[0,50000]];let psh=500;const log=[];
 el.innerHTML=`<svg class="ch2" id="dtc" role="img" aria-label="Your portfolio value and the stay-the-course value over the simulated months"></svg><div class="dtp"><p id="dtn" aria-live="polite"></p><div class="choice" id="dto"></div></div><p class="why" id="dtw" aria-live="polite"></p><p class="note">A synthetic price path for practice. It is shaped like real downturns but is not real data, and real recoveries can take much longer.</p>`;
 const val=()=>sh*P[m]+cash,pv=()=>psh*P[m];
 const chart=()=>{const svg=el.querySelector('#dtc');if(!svg||!svg.isConnected)return;const mx=Math.max(...mine.map(p=>p[1]),...plan.map(p=>p[1])),t=axis(mx*1.08);plot(svg,{x:[0,24],y:[0,t.top],xt:[0,6,12,18,24],yt:t.t,fx:v=>v,fy:kfmt,xl:'Month',yl:'Value',lines:[{p:plan,c:'mut',label:'Stay the course',dy:18},{p:mine,c:'red',label:'You'}]})};
 const step=()=>{while(m<24){m++;if(con){if(inv)sh+=500/P[m];else cash+=500}psh+=500/P[m];mine.push([m,val()]);plan.push([m,pv()]);if(DP[m])break}chart();
  if(m>=24){const y=val(),p=pv();$('#dtn').textContent=`Month 24. The simulation is over.`;$('#dto').innerHTML='';
   $('#dtw').textContent=`You finished with ${money(y)}. Staying the course with every contribution would have reached ${money(p)}.${Math.abs(y-p)<1?' You kept to the plan through the scary months: that is the hardest part of investing.':y>p?' This time your timing worked: you got out early and back in lower. Be careful drawing a lesson from that. In real markets almost nobody manages both steps reliably, and getting either one wrong usually costs more than staying put.':y<p?` The gap, ${money(p-y)}, came from ${log.includes('sell')?'selling when prices were low and missing part of the recovery':'pausing contributions while prices were low, when each $500 bought the most'}.`:''} Recoveries are not guaranteed, but selling in a panic turns a temporary fall into a permanent loss.`;done();return}
  $('#dtn').textContent=DP[m];
  $('#dto').innerHTML=(inv?[['stay','Keep to my plan'],['pause','Keep my investments, but stop adding money'],['sell','Sell everything to stop the pain']]:[['buy','Buy back in and restart my contributions'],['wait','Stay in cash for now']]).map(o=>`<button class="opt" data-d="${o[0]}">${o[1]}</button>`).join('')};
 $('#dto').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const d=b.dataset.d;log.push(d);
  if(d==='stay')con=true;if(d==='pause')con=false;if(d==='sell'){cash+=sh*P[m];sh=0;inv=false}if(d==='buy'){sh+=cash/P[m];cash=0;inv=true;con=true}
  $('#dtw').textContent={stay:'You kept investing. Each $500 now buys more shares than before.',pause:'Your money stays invested, but new $500 payments sit in savings.',sell:`You sold at ${P[m]}% of the starting price and now hold ${money(cash)} in cash.`,buy:`You bought back in at ${P[m]}% of the starting price.`,wait:'You stay in cash. Your contributions are not invested.'}[d];step()});
 new ResizeObserver(chart).observe(el.querySelector('#dtc'));step();
},
emotions(el,done){
 const O=['Plan-based','Emotional'];
 picks(el,[
  {q:'\u201cEveryone online is buying this coin. I have to get in today.\u201d',o:O,a:1,why:'Fear of missing out, driven by the crowd.'},
  {q:'\u201cEvery January I rebalance back to 70% stocks and 30% bonds.\u201d',o:O,a:0,why:'A rule decided in advance, followed on a schedule.'},
  {q:'\u201cThe market is down 15%. I\u2019m selling everything before it gets worse.\u201d',o:O,a:1,why:'Panic selling, a reaction to fear rather than to a change in goals.'},
  {q:'\u201cMy goal is three years away, so I\u2019m moving that money into bonds and cash as planned.\u201d',o:O,a:0,why:'A change driven by the time horizon, written into the plan.'},
  {q:'\u201cI lost money on this stock, so I\u2019ll put in more to win it back fast.\u201d',o:O,a:1,why:'Trying to win back a loss quickly often makes it bigger.'},
  {q:'\u201cMy fund raised its fees, so I\u2019m comparing cheaper alternatives.\u201d',o:O,a:0,why:'A reasoned review triggered by a real change to the investment.'}],done,'All six sorted. A useful test: would you have made the same decision if you had not seen today\u2019s news or prices?');
},
checklist(el,done){
 const G=['Check my goals and their dates','Compare my mix with my target, and rebalance if it is more than 5 points off','Check the fees I am paying','Look for money sitting uninvested','Confirm my emergency fund still covers 3 to 6 months of costs','Check my account beneficiaries are up to date','Note any big life changes, such as a new job or a move','Write down any decision I make, and why'];
 const Bd=[['Check prices every hour','Checking constantly makes calm decisions much harder.'],['Sell anything that fell this month','A short-term fall is not a reason on its own.'],['Buy whatever is trending on social media','That is the crowd, not your plan.'],['Move everything to cash after bad news','Headlines are not your goals.']];
 const Fq=[['day','Every day',0],['q','Every 3 months',1],['h','Every 6 months',1],['y','Once a year',1]];
 const all=[...G.map(t=>[t,1]),...Bd.map(b=>[b[0],0,b[1]])].sort((a,b)=>a[0].localeCompare(b[0]));
 S.check=S.check||{items:[],f:''};const C=S.check;
 el.innerHTML=`<fieldset class="ckl"><legend>What goes on your checklist?</legend>${all.map((x,i)=>`<label><input type="checkbox" data-c="${i}"${C.items.includes(x[0])?' checked':''}> ${x[0]}</label>`).join('')}</fieldset>
  <fieldset class="ckl"><legend>How often will you review?</legend><div class="seg" role="group" aria-label="How often">${Fq.map(f=>`<button data-f="${f[0]}" aria-pressed="${C.f===f[0]}">${f[1]}</button>`).join('')}</div></fieldset>
  <ul class="checks"><li id="ck0">At least 5 useful items</li><li id="ck1">No harmful items</li><li id="ck2">A calm, regular schedule</li></ul><p class="why" id="ckw" aria-live="polite"></p><div class="presets"><button id="ckd">Download my checklist</button></div>`;
 const chk=user=>{const sel=all.filter(x=>C.items.includes(x[0])),g=sel.filter(x=>x[1]).length,bad=sel.filter(x=>!x[1]),f=Fq.find(x=>x[0]===C.f),r=[g>=5,!bad.length,!!(f&&f[2])];
  r.forEach((v,i)=>$('#ck'+i).className=v?'y':'');$('#ckw').textContent=bad.length?`Think again about \u201c${bad[0][0]}\u201d: ${bad[0][2]}`:C.f==='day'?'Daily reviews tend to turn into daily worrying. Try a longer gap.':r.every(Boolean)?'A calm, useful checklist. Saved in this browser.':'';
  save();if(user&&r.every(Boolean))done()};
 el.addEventListener('change',e=>{const c=e.target.closest('[data-c]');if(!c)return;const t=all[+c.dataset.c][0];C.items=c.checked?[...new Set([...C.items,t])]:C.items.filter(x=>x!==t);chk(true)});
 el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;C.f=b.dataset.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));chk(true)});
 $('#ckd').onclick=()=>{const f=Fq.find(x=>x[0]===C.f);const t=`My portfolio review checklist\nHow often: ${f?f[1]:'not chosen yet'}\n\n${C.items.filter(i=>G.includes(i)).map(i=>'[ ] '+i).join('\n')||'(no items chosen yet)'}\n\nThen decide: is any action needed? Often the answer is no.\nMade in Prosperity Market Academy. Not financial advice.\n`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain'}));a.download='review-checklist.txt';document.body.appendChild(a);a.click();a.remove()};
 chk(false);
}
});

/* ---------- round 6: Course 1 module 12 (capstone) ---------- */
const PLV=[['Conservative',20,45],['Moderate',45,75],['Aggressive',75,95]];
const ACC=['Workplace plan, such as a 401(k), with an employer match','Roth IRA','Traditional IRA','Health savings account (HSA)','Taxable brokerage account','Custodial account (for someone under 18)','High-yield savings account'];
function planLevel(P){const y=+P.years||0,tol=+P.tol,cap=y<3||P.ef!=='y'?0:y<10||P.inc!=='y'?1:2;return{cap,lvl:Math.min(isNaN(tol)?2:tol,cap)}}
Object.assign(LABS,{
plan(el,done){
 S.plan=S.plan||{us:50,intl:20,bond:25,cash:5};const P=S.plan;
 const seg=(k,opts)=>`<div class="seg" role="group">${opts.map(o=>`<button type="button" data-seg="${k}" data-v="${o[0]}" aria-pressed="${P[k]===o[0]}">${o[1]}</button>`).join('')}</div>`;
 const txt=(k,label,ph,rows)=>`<label class="pf" for="pl_${k}"><b>${label}</b>${rows?`<textarea id="pl_${k}" data-k="${k}" rows="${rows}" placeholder="${ph}">${esc(P[k]||'')}</textarea>`:`<input id="pl_${k}" data-k="${k}" placeholder="${ph}" value="${esc(P[k]||'')}">`}</label>`;
 const num=(k,label,ph)=>`<label class="pf" for="pl_${k}"><b>${label}</b><input id="pl_${k}" class="num" data-k="${k}" inputmode="decimal" placeholder="${ph}" value="${esc(P[k]||'')}"></label>`;
 const sec=(i,t,body)=>`<section class="pls" id="ps${i}"><h3><span class="pnum" aria-hidden="true">${i}</span>${t} <small class="pst" id="pst${i}"></small></h3>${body}</section>`;
 el.innerHTML=`<p class="note">Hypothetical practice. Use a real goal or a made-up one; there is no right plan, and nothing here is financial advice. Do not enter account numbers or passwords.</p>
 ${sec(1,'Goal and time horizon',txt('goal','What is the money for?','For example: a deposit for a first home')+`<div class="pf2">${num('amount','How much do you need? ($)','40000')}${num('years','In how many years?','8')}</div>`)}
 ${sec(2,'Risk tolerance and capacity',`<p class="k">If your investments fell 25% in a year, what would you most likely do?</p>${seg('tol',[['0','Sell to stop the loss'],['1','Feel uneasy, but wait'],['2','Stay calm, or buy more']])}
  <p class="k">Do you have an emergency fund of 3 to 6 months of costs?</p>${seg('ef',[['y','Yes'],['n','Not yet']])}<p class="k">Is your income (or the income supporting you) fairly steady?</p>${seg('inc',[['y','Yes'],['n','Not really']])}<p class="why" id="plr" aria-live="polite"></p>`)}
 ${sec(3,'Account',`<label class="pf" for="pl_acct"><b>Which account will hold this money?</b><select id="pl_acct" data-k="acct"><option value="">Choose an account</option>${ACC.map(a=>`<option${P.acct===a?' selected':''}>${a}</option>`).join('')}</select></label>${txt('acctWhy','Why this account? (one sentence)','For example: it has a match, which is free money',2)}`)}
 ${sec(4,'Asset allocation',`<div class="lab"><div>${[['us','US stock index fund'],['intl','International stock index fund'],['bond','Bond index fund'],['cash','Cash and savings']].map(h=>slider('pa_'+h[0],h[1]+' (%)',0,100,5,P[h[0]])).join('')}</div><div><div id="plc"></div><ul class="checks"><li id="pk4a">Adds up to 100%</li><li id="pk4b"></li></ul></div></div>
  ${txt('allocWhy','Why this mix? Use at least one idea from the course.','For example: my goal is 30 years away, so I can hold mostly stocks, and some international spreads country risk',3)}`)}
 ${sec(5,'Contributions and rebalancing',`<div class="pf2">${num('start','Amount to start with ($)','500')}${num('contrib','Amount you will add ($)','100')}</div>${seg('freq',[['week','Each week'],['2wk','Every 2 weeks'],['month','Each month']])}
  <label class="pc"><input type="checkbox" data-k="auto"${P.auto?' checked':''}> I will make contributions automatic</label><p class="k">When will you rebalance?</p>${seg('reb',[['year','Once a year'],['drift','When any part drifts 5 points'],['both','Once a year, or sooner on a 5-point drift']])}`)}
 ${sec(6,'Downturn plan and review',`<p class="k">If my portfolio fell 30%, I would\u2026</p>${seg('down',[['keep','Keep to my plan and keep contributing'],['reb','Rebalance back to my target'],['sell','Sell to stop the loss']])}
  ${txt('remind','What will you remind yourself on that day?','For example: I planned for this, and my goal is years away',2)}<p class="k">How often will you review the plan?</p>${seg('rev',[['6m','Every 6 months'],['y','Once a year']])}${txt('change','What would make you change the plan?','For example: a new job, a new goal, or the goal date getting close',2)}`)}
 <div class="plend"><ul class="checks" id="plk"></ul><div class="presets"><button id="pld">Download my plan and workbook</button></div><p class="why" id="plw" aria-live="polite"></p></div>`;
 const L=()=>planLevel(P),f=v=>(v||'').trim();
 const status=()=>{const{lvl}=L(),st=(+P.us||0)+(+P.intl||0),tot=st+(+P.bond||0)+(+P.cash||0),[nm,lo,hi]=PLV[lvl];
  return[f(P.goal).length>=3&&+P.amount>0&&+P.years>0, P.tol!=null&&!!P.ef&&!!P.inc, !!P.acct&&f(P.acctWhy).length>=15, tot===100&&st>=lo&&st<=hi&&f(P.allocWhy).length>=40, +P.contrib>0&&!!P.freq&&!!P.reb, !!P.down&&P.down!=='sell'&&f(P.remind).length>=10&&!!P.rev&&f(P.change).length>=10]};
 const draw=user=>{const{cap,lvl}=L(),st=(+P.us||0)+(+P.intl||0),tot=st+(+P.bond||0)+(+P.cash||0),[nm,lo,hi]=PLV[lvl];
  $('#plr').textContent=P.tol==null||!P.ef||!P.inc?'':`Your risk tolerance: ${PLV[+P.tol][0].toLowerCase()}. Your risk capacity: ${PLV[cap][0].toLowerCase()}${cap<2?(+P.years<3?', because the money is needed within 3 years':P.ef!=='y'?', because there is no emergency fund yet':', because the time horizon or income limits it'):''}. Your plan uses the lower one: ${nm.toLowerCase()}, about ${lo}% to ${hi}% in stocks.${cap===0&&+P.years<3?' For money needed this soon, many people simply use savings.':''}`;
  $('#plc').innerHTML=donut([['US stocks','us'],['International stocks','intl'],['Bonds','bond'],['Cash','cash']].map((h,i)=>({n:h[0],v:+P[h[1]]||0,c:DC[[0,1,2,3][i]]})));
  $('#pk4a').className=tot===100?'y':'';$('#pk4a').textContent=`Adds up to 100% (now ${tot}%)`;$('#pk4b').className=st>=lo&&st<=hi?'y':'';$('#pk4b').textContent=`Stocks fit your ${nm.toLowerCase()} risk level: ${lo}% to ${hi}% (now ${st}%)`;
  const s=status();s.forEach((v,i)=>{$('#pst'+(i+1)).textContent=v?'\u2713 Complete':'';$('#ps'+(i+1)).classList.toggle('ok',v)});
  $('#plk').innerHTML=s.map((v,i)=>`<li class="${v?'y':''}">Section ${i+1}</li>`).join('');
  $('#plw').textContent=P.down==='sell'?'Selling after a 30% fall usually turns a temporary loss into a permanent one. Choose a response you could stick to, and write down why.':s.every(Boolean)?'Your plan is complete and saved in this browser. Download it to keep a copy, and read it again before any big decision.':`${s.filter(Boolean).length} of 6 sections complete.`;
  save();if(user&&s.every(Boolean))done()};
 el.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){P[t.dataset.k]=t.type==='checkbox'?t.checked:t.value;draw(true)}else if(t.id?.startsWith('pa_')){P[t.id.slice(3)]=+t.value;$('#'+t.id+'v').textContent=t.value;draw(true)}});
 el.addEventListener('change',e=>{if(e.target.dataset.k){P[e.target.dataset.k]=e.target.type==='checkbox'?e.target.checked:e.target.value;draw(true)}});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-seg]');if(!b)return;P[b.dataset.seg]=b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(true)});
 $('#pld').onclick=()=>{const{lvl}=L(),e=v=>esc(String(v??'')).replace(/\n/g,'<br>')||'<i>Not filled in yet</i>',lab=(k,o)=>(o.find(x=>x[0]===P[k])||[,'Not chosen yet'])[1],start=+P.start||0;
  const H=[['US stock index fund','us'],['International stock index fund','intl'],['Bond index fund','bond'],['Cash and savings','cash']];
  const fq={week:'each week','2wk':'every 2 weeks',month:'each month'}[P.freq]||'';
  const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>My Personal Investment Plan</title><style>body{font:15px/1.55 system-ui,sans-serif;max-width:760px;margin:30px auto;padding:0 20px;color:#0b0d0f}h1{font-size:26px;margin:0}h2{font-size:18px;border-bottom:3px solid #005c45;padding-bottom:4px;margin-top:28px}table{border-collapse:collapse;width:100%;margin:8px 0}td,th{border:1px solid #9aa5ae;padding:6px 8px;text-align:left}th{background:#eef1f3}.n{color:#5b6670;font-size:13px}.blank td{height:26px}@media print{h2{break-after:avoid}table{break-inside:avoid}}</style></head><body>
<h1>My Personal Investment Plan</h1><p class="n">Made in Prosperity Market Academy on ${new Date().toLocaleDateString()}. A hypothetical practice plan for learning. Not financial advice.</p>
<h2>1. Goal and time horizon</h2><p><b>What it is for:</b> ${e(P.goal)}<br><b>Amount:</b> ${P.amount?money(+P.amount):e('')}<br><b>When:</b> ${P.years?`in ${e(P.years)} years`:e('')}</p>
<h2>2. Risk</h2><p><b>If my investments fell 25%:</b> ${e(lab('tol',[['0','I would want to sell'],['1','I would feel uneasy, but wait'],['2','I would stay calm, or buy more']]))}<br><b>Emergency fund:</b> ${e(lab('ef',[['y','Yes'],['n','Not yet']]))}<br><b>Steady income:</b> ${e(lab('inc',[['y','Yes'],['n','Not really']]))}<br><b>Risk level used:</b> ${PLV[lvl][0]} (${PLV[lvl][1]}% to ${PLV[lvl][2]}% in stocks)</p>
<h2>3. Account</h2><p><b>Account:</b> ${e(P.acct)}<br><b>Why:</b> ${e(P.acctWhy)}</p>
<h2>4. Asset allocation</h2><table><tr><th>Holding</th><th>Target</th><th>Starting amount</th></tr>${H.map(h=>`<tr><td>${h[0]}</td><td>${+P[h[1]]||0}%</td><td>${money(start*(+P[h[1]]||0)/100)}</td></tr>`).join('')}</table><p><b>Why this mix:</b> ${e(P.allocWhy)}</p>
<h2>5. Contributions and rebalancing</h2><p><b>Start with:</b> ${money(start)}<br><b>Add:</b> ${P.contrib?money(+P.contrib)+' '+fq:e('')}${P.auto?' (automatic)':''}<br><b>Rebalance:</b> ${e(lab('reb',[['year','Once a year'],['drift','When any part drifts 5 percentage points'],['both','Once a year, or sooner on a 5-point drift']]))}</p>
<h2>6. Downturn plan and review</h2><p><b>If my portfolio fell 30%, I would:</b> ${e(lab('down',[['keep','Keep to my plan and keep contributing'],['reb','Rebalance back to my target'],['sell','Sell to stop the loss']]))}<br><b>I will remind myself:</b> ${e(P.remind)}<br><b>Review:</b> ${e(lab('rev',[['6m','Every 6 months'],['y','Once a year']]))}<br><b>I would change the plan if:</b> ${e(P.change)}</p>
<h2>Portfolio workbook</h2><p class="n">Fill in a row at each review. Actual % = value of each part \u00f7 total value. If any part is more than 5 points from target, note what you did.</p>
<table><tr><th>Date</th><th>Total value</th><th>US %</th><th>Intl %</th><th>Bonds %</th><th>Cash %</th><th>Action taken</th></tr><tr><td><i>Target</i></td><td></td>${H.map(h=>`<td>${+P[h[1]]||0}%</td>`).join('')}<td></td></tr>${'<tr class="blank">'+'<td></td>'.repeat(7)+'</tr>'.repeat(1)}${('<tr class="blank">'+'<td></td>'.repeat(7)+'</tr>').repeat(7)}</table>
<h2>Review checklist</h2><p>[ ] Goals and dates still right &nbsp; [ ] Mix within 5 points of target &nbsp; [ ] Fees checked &nbsp; [ ] No cash sitting uninvested by accident &nbsp; [ ] Emergency fund still covers 3 to 6 months &nbsp; [ ] Beneficiaries up to date &nbsp; [ ] Decision written down, with the reason</p>
<p class="n">Investing involves risk, including the loss of money. Past results do not guarantee future results.</p></body></html>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='personal-investment-plan.html';document.body.appendChild(a);a.click();a.remove()};
 draw(false);
},
final(el,done){
 const C=COURSES[0],ids=C.mods.filter(m=>m.n<12).flatMap(m=>m.built.lessons);
 const pool=ids.flatMap(id=>LESSONS[id].quiz.map((q,i)=>({...q,lid:id,mod:C.mods.find(m=>m.built.lessons.includes(id)).n,key:id+i})));
 S.final=S.final||{best:null,tries:0};const F=S.final;
 const start=()=>{const seed='f'+F.tries+Date.now();const byMod={};order(pool.length,seed).forEach(i=>{const q=pool[i];(byMod[q.mod]=byMod[q.mod]||[]).push(q)});
  const qs=[];let r=0;while(qs.length<20&&Object.values(byMod).some(a=>a.length>r)){Object.keys(byMod).forEach(k=>{if(qs.length<20&&byMod[k][r])qs.push(byMod[k][r])});r++}
  const ans={};
  el.innerHTML=`<p class="k">${qs.length} questions from Modules 1 to 11${F.best!=null?` \u00b7 best so far ${F.best}%`:''}. Pass with 16 or more (80%).</p><div class="fq">${qs.map((q,qi)=>`<fieldset id="fq${qi}"><legend>${qi+1}. ${q.q} <small class="k">Module ${q.mod}</small></legend>${order(q.o.length,seed+qi).map(oi=>`<button class="opt" data-fq="${qi}" data-o="${oi}">${q.o[oi]}</button>`).join('')}<p class="why" hidden></p></fieldset>`).join('')}</div><div id="fres" aria-live="polite"></div>`;
  el.querySelector('.fq').addEventListener('click',e=>{const b=e.target.closest('[data-fq]');if(!b)return;const qi=+b.dataset.fq,q=qs[qi];if(qi in ans)return;const o=+b.dataset.o,fs=b.closest('fieldset');ans[qi]=o===q.a;
   fs.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.o===q.a)x.classList.add('right')});if(o!==q.a)b.classList.add('wrong');
   const w=fs.querySelector('.why');w.hidden=false;w.textContent=(o===q.a?'Correct. ':`The answer is \u201c${q.o[q.a]}\u201d. `)+q.w+(o===q.a?'':` Review: ${LESSONS[q.lid].t} (Module ${q.mod}).`);
   if(Object.keys(ans).length<qs.length)return;
   const sc=Object.values(ans).filter(Boolean).length,pc=Math.round(sc/qs.length*100),pass=pc>=80;F.tries++;F.best=Math.max(F.best??0,pc);save();
   const miss=[...new Set(qs.filter((q,i)=>!ans[i]).map(q=>q.mod))].sort((a,b)=>a-b);
   $('#fres').innerHTML=`<div class="fres ${pass?'ok':''}"><b>${sc} of ${qs.length} (${pc}%)</b><p>${pass?'You passed the Course 1 final assessment.':'Not yet. You need 16 or more to pass.'}${miss.length?` Modules worth reviewing: ${miss.join(', ')}.`:''}</p>
    ${pass?`<label class="pf" for="fnm"><b>Name for your certificate (optional)</b><input id="fnm" value="${esc(S.certName||'')}" placeholder="Your first name" maxlength="40"></label><div class="presets"><button id="fct">Download certificate</button><button id="fre" class="btn ghost">Try a new set</button></div>`:'<div class="presets"><button id="fre">Try a new set of questions</button></div>'}</div>`;
   $('#fre').onclick=start;
   if(pass){$('#fct').onclick=()=>{S.certName=$('#fnm').value.trim().slice(0,40);save();const nm=esc(S.certName||'Prosperity Market Academy learner');
     const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Certificate of completion</title><style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:95vh;margin:0;color:#0b0d0f}main{border:10px solid #0b0d0f;outline:3px solid #d4af37;outline-offset:-22px;padding:60px 70px;text-align:center;max-width:720px}h1{font-size:30px;margin:0 0 8px}h2{font-size:34px;margin:18px 0}p{font-size:17px;line-height:1.5}.n{font-size:13px;color:#5b6670}</style></head><body><main><p class="n">PROSPERITY MARKET ACADEMY</p><h1>Certificate of completion</h1><p>This certifies that</p><h2>${nm}</h2><p>passed the final assessment of<br><b>Course 1: The Independent Investor</b><br>with a score of ${F.best}%</p><p class="n">${new Date().toLocaleDateString()}<br>A practice learning certificate. It is not an accredited qualification or a licence to give financial advice.</p></main></body></html>`;
     const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='ticker-academy-certificate.html';document.body.appendChild(a);a.click();a.remove()};done()}});
 };
 start();
}
});

/* ---------- Course 2 round 1: The Strategic Trader, modules 1 and 2 ---------- */
const CS={MES:['Micro E-mini S&P 500',.25,1.25,5,'S&P 500'],ES:['E-mini S&P 500',.25,12.5,50,'S&P 500'],MNQ:['Micro E-mini Nasdaq-100',.25,.5,2,'Nasdaq-100'],NQ:['E-mini Nasdaq-100',.25,5,20,'Nasdaq-100'],MGC:['Micro Gold',.1,1,10,'Gold'],GC:['Gold',.1,10,100,'Gold']};
const usd2=v=>(v<0?'\u2212':'')+'$'+Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const pnum=s=>{const r=String(s||'').replace(/[$,\s]/g,'').replace(/\u2212/g,'-');return r===''?NaN:+r};
/* number-answer helper: rows [label, hint, answer]; done() when all right */
function numQs(host,rows,done,end,unit){
 host.innerHTML=`<div class="ibl">${rows.map((r,i)=>`<label for="nq${i}"><b>${r[0]}</b><small>${r[1]}</small><input id="nq${i}" class="num" inputmode="decimal" placeholder="${unit||'$'}"></label><small class="fb" id="nqf${i}" aria-live="polite"></small>`).join('')}</div><div class="presets"><button id="nqc">Check my answers</button></div><p class="why" id="nqw" aria-live="polite"></p>`;
 host.querySelector('#nqc').onclick=()=>{let ok=0;rows.forEach((r,i)=>{const v=pnum(host.querySelector('#nq'+i).value),f=host.querySelector('#nqf'+i);if(Math.abs(v-r[2])<(r[4]||.005)){ok++;f.textContent='\u2713 '+(!unit||unit==='$'?usd2(r[2]):unit==='ticks'||unit==='contracts'?r[2]:fp(r[2]))}else f.textContent=isNaN(v)?'':`Not yet. ${r[3]||'Check the direction: a loss is a negative number.'}`});
  const w=host.querySelector('#nqw');if(ok===rows.length){w.textContent=end;done()}else w.textContent=`${ok} of ${rows.length} correct.`};
}
function seeded(seed){let h=seed>>>0||1;return()=>((h=Math.imul(h^h>>>15,2246822507)^Math.imul(h^h>>>13,3266489909),h^=h>>>16)>>>0)/4294967296}
function synthCandles(n,seed,start){const r=seeded(seed);let p=start||50,out=[],drift=0;for(let i=0;i<n;i++){if(i%12===0)drift=(r()-.5)*.5;const o=p,c=Math.max(1,o+drift+(r()-.5)*1.2),h=Math.max(o,c)+r()*.5,l=Math.min(o,c)-r()*.5;out.push({o,h,l,c});p=c}return out}
function candleSVG(sx,sy,cs,from){return cs.map((k,i)=>{const x=sx(i+(from||0)),w=Math.max(3,(sx(1)-sx(0))*.6),up=k.c>=k.o,y1=sy(Math.max(k.o,k.c)),y2=sy(Math.min(k.o,k.c));return `<line x1="${x}" x2="${x}" y1="${sy(k.h)}" y2="${sy(k.l)}" stroke="var(--ink)" stroke-width="1"/><rect class="${up?'cu':'cd'}" x="${x-w/2}" y="${y1}" width="${w}" height="${Math.max(1,y2-y1)}"/>`}).join('')}
Object.assign(LABS,{
'tr-sort'(el,done){
 const O=['Long-term investing','Swing trading','Day trading','Scalping'];
 picks(el,[
  {who:'Dev',q:'buys an S&P 500 index fund every month and plans to hold it until retirement.',o:O,a:0,why:'Holding for decades and owning the whole market is investing.'},
  {who:'Rosa',q:'buys a stock on Monday, expecting a rise over the next two weeks, then sells.',o:O,a:1,why:'Days to weeks, aiming for one swing.'},
  {who:'Kenji',q:'opens and closes a few futures trades between 9:45 a.m. and noon, and holds nothing overnight.',o:O,a:2,why:'All positions closed the same day.'},
  {who:'Ana',q:'makes 60 trades a day, each lasting under two minutes, aiming for a few ticks each.',o:O,a:3,why:'Seconds to minutes, for very small moves.'},
  {who:'Omar',q:'buys shares in companies he has researched and expects to hold them for 5 to 10 years.',o:O,a:0,why:'Long-term ownership of businesses.'},
  {who:'Lee',q:'buys gold futures on Tuesday and closes them on Friday after a planned move.',o:O,a:1,why:'Several days: a swing trade.'}],done,'All six sorted. The holding period is the clearest clue to the style.');
},
'tr-pnl'(el,done){
 el.innerHTML=`<article class="stmt"><header><b>Four simulated trades</b><span>Made-up prices. Costs are the total for the trade.</span></header><div class="scroll"><table class="stack"><thead><tr><th>#</th><th>Side</th><th>Shares</th><th>Entry</th><th>Exit</th><th>Costs</th></tr></thead><tbody>
 <tr><td>1</td><td>Long</td><td>50</td><td>$20.00</td><td>$21.20</td><td>$1.00</td></tr><tr><td>2</td><td>Short</td><td>30</td><td>$45.00</td><td>$46.50</td><td>$1.00</td></tr><tr><td>3</td><td>Long</td><td>100</td><td>$12.40</td><td>$12.10</td><td>$0.00</td></tr><tr><td>4</td><td>Short</td><td>10</td><td>$210.00</td><td>$201.50</td><td>$2.00</td></tr></tbody></table></div></article><div id="pnq"></div>`;
 numQs($('#pnq'),[['Trade 1 P&L ($)','Long: (exit \u2212 entry) \u00d7 shares \u2212 costs',59],['Trade 2 P&L ($)','Short: (entry \u2212 exit) \u00d7 shares \u2212 costs',-46],['Trade 3 P&L ($)','Long, and the price fell',-30],['Trade 4 P&L ($)','Short, and the price fell',83]],done,'All four right. Notice trade 4: a short profits when the price falls. And costs come off every trade, winning or losing.');
},
'tr-ls'(el,done){
 let seed=7,cs=synthCandles(60,seed,50),i=12,pos=null;const did={long:0,short:0},log=[];const Q=10;
 el.innerHTML=`<svg class="ch2" id="lsc" role="img" aria-label="Synthetic candlestick chart"></svg><p class="rd" id="lsr" aria-live="polite"></p>
  <div class="presets"><button id="lsL">Go long (buy 10)</button><button id="lsS">Go short (sell 10)</button><button id="lsN" class="btn ghost">Next candle</button><button id="ls5" class="btn ghost">Next 5 candles</button><button id="lsX">Close position</button></div>
  <ul class="checks"><li id="lsk0">Close a long trade</li><li id="lsk1">Close a short trade</li></ul><ol class="lslog" id="lsg"></ol><p class="note">Synthetic prices for a made-up stock. Hollow candles closed up; solid red candles closed down.</p>`;
 const draw=()=>{const svg=el.querySelector('#lsc');if(!svg||!svg.isConnected)return;const v=cs.slice(0,i),lo=Math.min(...v.map(k=>k.l)),hi=Math.max(...v.map(k=>k.h)),pad=(hi-lo)*.1+.2;
  plot(svg,{x:[-.5,Math.max(30,i)+.5],y:[lo-pad,hi+pad],xt:[],yt:[lo,(lo+hi)/2,hi].map(x=>+x.toFixed(2)),fx:x=>x,fy:y=>'$'+y.toFixed(2),xl:'Candles',yl:'Price',lines:[],
   extra:(sx,sy)=>candleSVG(sx,sy,v)+(pos?`<line x1="${sx(pos.i)}" x2="${sx(i)}" y1="${sy(pos.e)}" y2="${sy(pos.e)}" stroke="var(--ink)" stroke-dasharray="5 4" stroke-width="2"/><text class="ll" x="${sx(pos.i)}" y="${sy(pos.e)-8}">${pos.s==='long'?'Long':'Short'} entry $${pos.e.toFixed(2)}</text>`:'')});
  const px=cs[i-1].c,pl=pos?(pos.s==='long'?px-pos.e:pos.e-px)*Q:0;
  $('#lsr').textContent=`Last price $${px.toFixed(2)}.`+(pos?` Open ${pos.s} of ${Q} shares from $${pos.e.toFixed(2)}: ${pl>=0?'up':'down'} ${usd2(Math.abs(pl))}.`:' No open position.');
  $('#lsL').disabled=$('#lsS').disabled=!!pos;$('#lsX').disabled=!pos;$('#lsN').disabled=$('#ls5').disabled=i>=cs.length;
  $('#lsk0').className=did.long?'y':'';$('#lsk1').className=did.short?'y':'';$('#lsg').innerHTML=log.map(x=>`<li>${x}</li>`).join('')};
 const open=s=>{pos={s,e:cs[i-1].c,i:i-1};draw()};
 const adv=n=>{i=Math.min(cs.length,i+n);if(i>=cs.length&&!pos){seed++;cs=synthCandles(60,seed,cs[cs.length-1].c);i=12}draw()};
 $('#lsL').onclick=()=>open('long');$('#lsS').onclick=()=>open('short');$('#lsN').onclick=()=>adv(1);$('#ls5').onclick=()=>adv(5);
 $('#lsX').onclick=()=>{const px=cs[i-1].c,pl=(pos.s==='long'?px-pos.e:pos.e-px)*Q;did[pos.s]=1;
  log.push(`${pos.s==='long'?'Long':'Short'} ${Q} at $${pos.e.toFixed(2)}, closed at $${px.toFixed(2)}: ${usd2(pl)}. ${pos.s==='long'?(px>pos.e?'Price rose, so the long made money.':'Price fell, so the long lost money.'):(px<pos.e?'Price fell, so the short made money.':'Price rose, so the short lost money.')}`);
  pos=null;draw();if(did.long&&did.short)done()};
 new ResizeObserver(draw).observe(el.querySelector('#lsc'));draw();
},
'tr-clock'(el,done){
 const SS=[['Asia (Tokyo)',19,4],['London',3,12],['New York',8,17],['US stock market (regular hours)',9.5,16]];
 const open=(s,t)=>s[1]<s[2]?t>=s[1]&&t<s[2]:t>=s[1]||t<s[2];
 const hl=t=>{const h=Math.floor(t),m=t%1?'30':'00',ap=h<12?'a.m.':'p.m.',h12=h%12||12;return h===12&&m==='00'?'noon':h===0&&m==='00'?'midnight':`${h12}:${m} ${ap}`};
 el.innerHTML=`<div class="clk"><svg viewBox="0 0 720 200" class="clks" role="img" aria-label="Sessions across a 24-hour day in New York time">${SS.map((s,j)=>{const y=14+j*36,seg=s[1]<s[2]?[[s[1],s[2]]]:[[s[1],24],[0,s[2]]];return seg.map(g=>`<rect x="${g[0]*30}" y="${y}" width="${(g[1]-g[0])*30}" height="26" rx="5" class="cb${j}"/>`).join('')+`<text x="${(s[1]<s[2]?s[1]:0)*30+6}" y="${y+18}" class="cbt">${s[0]}</text>`}).join('')}
   <rect x="510" y="158" width="30" height="10" fill="var(--line)"/><text x="504" y="167" class="tk" text-anchor="end">Futures daily break, 5 to 6 p.m.</text>${[0,3,6,9,12,15,18,21].map(h=>`<text x="${h*30}" y="${192}" class="tk">${hl(h).replace(':00','')}</text>`).join('')}<line id="clkm" x1="0" x2="0" y1="6" y2="160" stroke="var(--red)" stroke-width="3"/></svg>
  <div class="ctl">${slider('clt','Time in New York (ET)',0,23.5,.5,9.5)}</div><div id="clkr" aria-live="polite"></div></div>
  <p class="note">Approximate session hours in New York time. Exact hours shift with daylight saving time and holidays. Many futures, including ES and NQ, trade from Sunday 6 p.m. to Friday 5 p.m. ET with a one-hour break each day.</p><div id="clq"></div>`;
 const t=$('#clt');const draw=()=>{const v=+t.value,o=SS.filter(s=>open(s,v)),brk=v>=17&&v<18,n=o.length;$('#cltv').textContent=hl(v);$('#clkm').setAttribute('x1',v*30);$('#clkm').setAttribute('x2',v*30);
  const act=brk?'Futures are on their daily break.':v>=9.5&&v<10.5?'Tends to be very busy: the New York open.':v>=8&&v<12?'Tends to be busy: London and New York overlap.':n>=2?'Tends to be fairly active.':n===1?'Tends to be quieter.':'Tends to be quiet.';
  $('#clkr').innerHTML=`<p><b>Open now:</b> ${o.length?o.map(s=>s[0]).join(', '):'none of the main sessions'}${brk?'':'; futures are trading'}.</p><p><b>Activity:</b> ${act}</p>`};
 t.oninput=draw;draw();
 picks($('#clq'),[
  {q:'1. When do the London and New York sessions overlap?',o:['8 a.m. to noon ET','7 p.m. to 4 a.m. ET','4 p.m. to 6 p.m. ET','They never overlap'],a:0,why:'Both are open from about 8 a.m. until London closes around noon ET.',hint:'Move the slider to the morning and look at which bars are lit.'},
  {q:'2. When do ES and NQ futures take their daily break?',o:['5 to 6 p.m. ET','9:30 to 10:30 a.m. ET','Noon to 1 p.m. ET','They never stop'],a:0,why:'A one-hour pause each weekday evening.'},
  {q:'3. The opening range this course studies starts when the US stock market opens. When is that?',o:['9:30 a.m. ET','8:00 a.m. ET','3:00 a.m. ET','7:00 p.m. ET'],a:0,why:'Regular US trading opens at 9:30 a.m. New York time.'}],done,'All three right. Knowing the clock helps you decide when you will and will not trade.');
},
'tr-instr'(el,done){
 const O=['Stock','Forex','Futures'];
 picks(el,[
  {q:'Part-ownership of one company.',o:O,a:0,why:'A share is a slice of a business.'},
  {q:'Traded in pairs, such as EUR/USD.',o:O,a:1,why:'Currencies are always priced against another currency.'},
  {q:'A standard contract with an expiry date.',o:O,a:2,why:'Futures expire, and traders roll to the next month.'},
  {q:'Can pay you a dividend.',o:O,a:0,why:'Companies can share profits with shareholders.'},
  {q:'Has a tick value set by the exchange, such as $12.50 for ES.',o:O,a:2,why:'Each futures contract has fixed specifications.'},
  {q:'Trades mostly between banks and brokers around the clock on weekdays, rather than on one central exchange.',o:O,a:1,why:'The currency market is spread across dealers worldwide.'}],done,'All six matched.');
},
'tr-tick'(el,done){
 el.innerHTML=`<div class="lab"><div><label class="pf" for="tkc"><b>Contract</b><select id="tkc">${Object.entries(CS).map(([k,v])=>`<option value="${k}">${k}: ${v[0]}</option>`).join('')}</select></label><div class="ctl">${slider('tkm','Price move in ticks',-80,80,1,8)}${slider('tkn','Contracts',1,10,1,1)}</div></div>
  <div><dl class="tkd" id="tkd" aria-live="polite"></dl></div></div><h3>Challenges</h3><div id="tkq"></div>`;
 const draw=()=>{const c=CS[$('#tkc').value],t=+$('#tkm').value,n=+$('#tkn').value,pts=t*c[1];$('#tkmv').textContent=t;$('#tknv').textContent=n;
  $('#tkd').innerHTML=`<dt>Tick size</dt><dd>${c[1]} points</dd><dt>Tick value</dt><dd>${usd2(c[2])} per contract</dd><dt>Point value</dt><dd>${usd2(c[3])} per contract</dd><dt>This move</dt><dd>${t} ticks = ${(+pts.toFixed(2))} points</dd><dt>For ${n} contract${n>1?'s':''}</dt><dd><b>${usd2(t*c[2]*n)}</b></dd>`};
 ['tkc','tkm','tkn'].forEach(id=>$('#'+id).addEventListener('input',draw));draw();
 numQs($('#tkq'),[['1. MES moves from 5,000.00 to 5,006.25. What is that worth on 1 contract?','Points \u00d7 $5',31.25,'Count the points: 6.25. Then multiply by $5.'],['2. NQ moves 12 ticks. What is that worth on 2 contracts?','Ticks \u00d7 $5 \u00d7 contracts',120,'Each NQ tick is $5.'],['3. MGC moves from 2,400.0 to 2,397.5. How much is that on 3 contracts (ignore the sign)?','Points \u00d7 $10 \u00d7 contracts',75,'2.5 points \u00d7 $10 \u00d7 3.']],done,'All three solved. Always check the contract specs before working out risk.');
},
'tr-micro'(el,done){
 const PR=[['MES','ES'],['MNQ','NQ'],['MGC','GC']];
 el.innerHTML=`<div class="ctl">${slider('mcp','Points moved',1,50,1,10)}</div><div class="scroll"><table class="stack"><thead><tr><th>Market</th><th>Micro</th><th>Mini or standard</th></tr></thead><tbody id="mct"></tbody></table></div><p class="note">The percentage move is the same; only the size of each contract differs.</p><div id="mcq"></div>`;
 const draw=()=>{const p=+$('#mcp').value;$('#mcpv').textContent=p;$('#mct').innerHTML=PR.map(r=>`<tr><td>${CS[r[0]][4]}</td><td>${r[0]}: <b>${usd2(p*CS[r[0]][3])}</b></td><td>${r[1]}: <b>${usd2(p*CS[r[1]][3])}</b></td></tr>`).join('')};
 $('#mcp').oninput=draw;draw();
 picks($('#mcq'),[
  {q:'1. One ES contract moves the same dollar amount as how many MES contracts?',o:['10','2','5','100'],a:0,why:'MES is one tenth of ES.'},
  {q:'2. A simulated trader can risk $100, with a stop 12 points away on the S&P 500. Which position fits?',o:['1 MES ($60 at risk)','1 ES ($600 at risk)','3 MES ($180 at risk)','2 ES ($1,200 at risk)'],a:0,why:'12 \u00d7 $5 = $60, within the $100 limit.'}],done,'Both right. Micros let small accounts size trades within a sensible risk limit.');
},
'tr-fpnl'(el,done){
 el.innerHTML=`<article class="stmt"><header><b>Three simulated futures trades</b><span>Fees are per contract, each way (once to enter and once to exit).</span></header><div class="scroll"><table class="stack"><thead><tr><th>#</th><th>Side</th><th>Contracts</th><th>Entry</th><th>Exit</th><th>Fee per side</th></tr></thead><tbody>
 <tr><td>1</td><td>Long</td><td>2 MES</td><td>5,120.00</td><td>5,128.50</td><td>$0.75</td></tr><tr><td>2</td><td>Short</td><td>1 MNQ</td><td>18,240.00</td><td>18,262.25</td><td>$0.75</td></tr><tr><td>3</td><td>Long</td><td>1 MGC</td><td>2,350.0</td><td>2,357.4</td><td>$1.00</td></tr></tbody></table></div></article><div id="fpq"></div>`;
 numQs($('#fpq'),[['Trade 1 P&L ($)','8.5 points \u00d7 $5 \u00d7 2, minus fees for 2 contracts both ways',82,'Gross is $85. Fees: $0.75 \u00d7 2 contracts \u00d7 2 sides = $3.'],['Trade 2 P&L ($)','A short, and the price rose',-46,'22.25 points \u00d7 $2 = $44.50 lost, plus $1.50 in fees.'],['Trade 3 P&L ($)','7.4 points \u00d7 $10, minus fees',72,'Gross is $74. Fees are $1 each way.']],done,'All three right. Fees are small on one trade but add up over hundreds of trades.');
},
'tr-limit'(el,done){
 el.innerHTML=`<p class="k">A simulated trader\u2019s rule: risk no more than <b>$150</b> on any one trade. Risk per contract = stop distance in points \u00d7 point value.</p><div id="lmq"></div>`;
 picks($('#lmq'),[
  {q:'Setup A: S&P 500, stop 6 points away. Which contracts fit with one contract?',o:['MES only ($30)','ES only ($300)','Both','Neither: skip the trade'],a:0,why:'MES risks $30; ES would risk $300.',hint:'Work out 6 \u00d7 $5 and 6 \u00d7 $50.'},
  {q:'Setup A again: what is the most MES contracts the trader could use?',o:['5','1','3','10'],a:0,why:'$150 \u00f7 $30 = 5 contracts.'},
  {q:'Setup B: Nasdaq-100, stop 40 points away. Which fit?',o:['MNQ only ($80)','NQ only ($800)','Both','Neither: skip the trade'],a:0,why:'40 \u00d7 $2 = $80 fits; 40 \u00d7 $20 = $800 does not.'},
  {q:'Setup C: Nasdaq-100, stop 90 points away. Which fit?',o:['MNQ only','NQ only','Both','Neither: skip the trade'],a:3,why:'Even one MNQ risks $180, over the limit. The disciplined choice is no trade.',hint:'Work out 90 \u00d7 $2.'}],done,'All done. If the smallest contract does not fit, the answer is to skip the trade, never to widen the limit or remove the stop.');
}
});

/* ---------- Course 2 round 2: modules 3 and 4 ---------- */
/* small static charts: a zigzag line, or a few candles, with optional marks and levels */
function zz(pts,o={}){const W=o.w||420,H=o.h||190,P=24,lv=(o.levels||[]).map(l=>l.v),all=[...pts,...lv],lo=Math.min(...all),hi=Math.max(...all),sx=i=>P+i/(pts.length-1)*(W-2*P),sy=v=>P+(1-(v-lo)/(hi-lo||1))*(H-2*P);
 let g=(o.levels||[]).map(l=>`<line x1="${P/2}" x2="${W-P/2}" y1="${sy(l.v)}" y2="${sy(l.v)}" stroke="var(--mute)" stroke-dasharray="6 5" stroke-width="2"/>${l.t?`<text class="tk" x="${W-P/2}" y="${sy(l.v)-6}" text-anchor="end">${l.t}</text>`:''}`).join('');
 g+=`<path class="ln" stroke="var(--ink)" d="${pts.map((v,i)=>(i?'L':'M')+sx(i).toFixed(1)+' '+sy(v).toFixed(1)).join('')}"/>`;
 (o.marks||[]).forEach(m=>{const up=m.up??(m.i>0&&m.i<pts.length-1?pts[m.i]>pts[m.i-1]:true),y=sy(pts[m.i]);g+=`<circle cx="${sx(m.i)}" cy="${y}" r="5" fill="var(--red)"/><text class="ll" x="${sx(m.i)}" y="${up?y-11:y+22}" text-anchor="middle">${m.t}</text>`});
 return `<svg viewBox="0 0 ${W} ${H}" class="zz" role="img" aria-label="${esc(o.aria||'Synthetic price chart')}">${g}</svg>`}
function cmini(cs,o={}){const W=o.w||(cs.length*26+40),H=o.h||150,P=18,lv=(o.levels||[]).map(l=>l.v),all=[...cs.flat(),...lv],lo=Math.min(...all),hi=Math.max(...all),sx=i=>P+12+i*26,sy=v=>P+(1-(v-lo)/(hi-lo||1))*(H-2*P);
 let g=(o.levels||[]).map(l=>`<line x1="4" x2="${W-4}" y1="${sy(l.v)}" y2="${sy(l.v)}" stroke="var(--mute)" stroke-dasharray="6 5" stroke-width="2"/>${l.t?`<text class="tk" x="${W-4}" y="${sy(l.v)-5}" text-anchor="end">${l.t}</text>`:''}`).join('');
 cs.forEach(([op,h,l,c],i)=>{const x=sx(i),up=c>=op,y1=sy(Math.max(op,c)),y2=sy(Math.min(op,c)),hl=o.hi===i;g+=`${hl?`<rect x="${x-12}" y="4" width="24" height="${H-8}" rx="5" fill="var(--panel)"/>`:''}<line x1="${x}" x2="${x}" y1="${sy(h)}" y2="${sy(l)}" stroke="var(--ink)" stroke-width="1.5"/><rect class="${up?'cu':'cd'}" x="${x-7}" y="${y1}" width="14" height="${Math.max(1.5,y2-y1)}"/>`});
 return `<svg viewBox="0 0 ${W} ${H}" class="cm" style="max-width:${W}px" role="img" aria-label="${esc(o.aria||'Candlestick chart')}">${g}</svg>`}
const ohlc=c=>`open ${c[0]}, high ${c[1]}, low ${c[2]}, close ${c[3]}`;
Object.assign(LABS,{
'tr-form'(el,done){
 const SH={bull:[100,103,98,102.9],upw:[102,104,100.8,101],doji:[100,101,99,100.1],bear:[103,103.2,98.3,98.5]};
 const opt=k=>`${cmini([SH[k]],{w:70,h:120,aria:'Candle: '+ohlc(SH[k])})}<span class="sro">${ohlc(SH[k])}</span>`;
 const mk=(q,ans,i)=>{const ks=order(4,'trf'+i).map(j=>Object.keys(SH)[j]);return{q,o:ks.map(opt),a:ks.indexOf(ans),why:{bull:'Down first made the lower wick; the close near the high made a tall hollow body.',upw:'The push to $104 left a long upper wick; the close below the open made the body solid.',doji:'Open and close almost equal, with wicks both ways: indecision.',bear:'A steady fall closing near the low: a large solid body with small wicks.'}[ans]}};
 picks(el,[mk('1. Opened at $100, fell to $98, then rallied to close at $102.90, near the high of $103.','bull',1),mk('2. Opened at $102, rose to $104, then sold off to close at $101.','upw',2),mk('3. Opened at $100, wandered between $99 and $101, and closed at $100.10.','doji',3),mk('4. Opened at $103, fell steadily and closed at $98.50, near the low of $98.30.','bear',4)],done,'All four matched. The path inside the 5 minutes decides the wicks; only the open and close decide the body.');
 el.querySelectorAll('.choice').forEach(c=>c.classList.add('cands'));
},
'tr-read'(el,done){
 const O=['Momentum','Rejection','Indecision'],pre=[[100,100.6,99.7,100.4],[100.4,100.8,100.1,100.3],[100.3,100.7,99.9,100.1]];
 const C=[['A large hollow body after a quiet spell, closing at its high.',[100.1,102.4,100,102.35],0,'Big body, tiny wicks: buyers in control for that candle.'],
  ['A long lower wick at the day\u2019s support level, closing near its high.',[100,100.3,98.2,100.2],1,'Sellers pushed down to $98.20 and buyers pushed it all the way back: lower prices rejected.',[98.4]],
  ['Small body with wicks on both sides, in the middle of the range.',[100.1,100.6,99.6,100.15],2,'Neither side won: indecision.'],
  ['A large solid body breaking down, closing at its low.',[100.1,100.2,97.9,98],0,'Sellers in control: bearish momentum.'],
  ['A long upper wick at resistance, closing near its open.',[100.1,102.2,99.9,100],1,'Buyers tried higher and were turned back: higher prices rejected.',[102]],
  ['Open and close almost identical, with short wicks, at lunchtime.',[100.1,100.3,99.95,100.12],2,'A tiny body: balance. At a quiet hour this means very little.']];
 picks(el,C.map((c,i)=>({q:`<span class="cmq">${cmini([...pre,c[1]],{hi:3,levels:c[4]?[{v:c[4][0],t:'level'}]:[],aria:`Three small candles, then the highlighted candle: ${ohlc(c[1])}`})}</span>${i+1}. ${c[0]}`,o:O,a:c[2],why:c[3]})),done,'All six read. Remember: the label is only the start. Where the candle formed decides whether it matters.');
},
'tr-predict'(el,done){
 let r=0,score=0;const N=6,res=[];
 el.innerHTML=`<svg class="ch2" id="pdc" role="img" aria-label="Synthetic candlestick chart for prediction"></svg><p id="pdq" aria-live="polite"></p><div class="presets" id="pdb"></div><p class="why" id="pdw" aria-live="polite"></p><p class="note">Synthetic random prices. Each chart is generated, not real market data.</p>`;
 let cs,show;const draw=()=>{const svg=el.querySelector('#pdc');if(!svg||!svg.isConnected)return;const v=cs.slice(0,show),lo=Math.min(...v.map(k=>k.l)),hi=Math.max(...v.map(k=>k.h)),pad=(hi-lo)*.1+.1;
  plot(svg,{x:[-.5,49.5],y:[lo-pad,hi+pad],xt:[],yt:[lo,hi].map(x=>+x.toFixed(2)),fx:x=>x,fy:y=>'$'+y.toFixed(2),xl:'Candles',yl:'Price',lines:[],extra:(sx,sy)=>candleSVG(sx,sy,v)+(show>40?`<line x1="${sx(39.5)}" x2="${sx(39.5)}" y1="10" y2="${sy(lo-pad)}" stroke="var(--mute)" stroke-dasharray="4 4"/>`:'')})};
 const round=()=>{cs=synthCandles(50,300+r*17,50);show=40;draw();$('#pdq').textContent=`Chart ${r+1} of ${N}. Will the price be higher or lower 10 candles from now?`;
  $('#pdb').innerHTML='<button data-p="up">Higher</button><button data-p="down">Lower</button>';$('#pdw').textContent=''};
 $('#pdb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.p){const up=cs[49].c>cs[39].c,ok=(b.dataset.p==='up')===up;score+=ok;r++;show=50;draw();res.push(ok);
   $('#pdw').textContent=`${ok?'Right':'Not this time'}: it ended ${up?'higher':'lower'}. Score: ${score} of ${r}.`;
   if(r<N)$('#pdb').innerHTML='<button data-n="1">Next chart</button>';
   else{$('#pdb').innerHTML='';$('#pdq').textContent='All six charts done.';$('#pdw').textContent=`You predicted ${score} of ${N} correctly. On random charts like these, guessing is about a coin flip, and real short-term moves are not much easier to call. That is why this course waits for a confirmed close at a planned level instead of predicting the next candles.`;done()}}
  else round()});
 new ResizeObserver(draw).observe(el.querySelector('#pdc'));round();
},
'tr-label'(el,done){
 const P=[100,104,99,106,102,110,105,108,101,104],pts=[3,4,5,6,7,8],ans=['HH','HL','HH','HL','LH','LL'],O=['HH','HL','LH','LL'];
 el.innerHTML=`${zz(P,{w:520,h:230,marks:[{i:1,t:'$104'},{i:2,t:'$99'},...pts.map((p,k)=>({i:p,t:`${k+1}: $${P[p]}`}))],aria:'Zigzag price path with swing points: '+P.slice(1,9).map(v=>'$'+v).join(', ')})}<p class="note">Synthetic price path. The first swing high ($104) and swing low ($99) are given as the starting reference.</p><div id="lbq"></div>`;
 picks($('#lbq'),pts.map((p,k)=>{const prev=P[p-2];return{q:`Point ${k+1} ($${P[p]}). The previous swing ${P[p]>P[p-1]?'high':'low'} was $${prev}.`,o:O,a:O.indexOf(ans[k]),why:`$${P[p]} is ${P[p]>prev?'above':'below'} $${prev}, so it is a ${{HH:'higher high',HL:'higher low',LH:'lower high',LL:'lower low'}[ans[k]]}.`,hint:'Compare it with the previous swing of the same kind: high with high, low with low.'}}),done,'All six labelled. Points 1 to 4 show an uptrend. Point 5 failed to make a new high, and point 6 broke below the last higher low: the structure turned down.');
},
'tr-connect'(el,done){
 const piv=[100,106,102,109,105,112,107,115,110,113],P=[],kind=[];piv.forEach((v,i)=>{P.push(v);kind.push(i===0||i===piv.length-1?'end':i%2?'H':'L');if(i<piv.length-1){P.push(+((v+piv[i+1])/2+(i%3-1)*.4).toFixed(1));kind.push('mid')}});
 const W=560,H=240,Pd=26,lo=99,hi=116,sx=i=>Pd+i/(P.length-1)*(W-2*Pd),sy=v=>Pd+(1-(v-lo)/(hi-lo))*(H-2*Pd);let phase='H';const sel=new Set();
 el.innerHTML=`<p class="k" id="cnp" aria-live="polite"></p><div class="scroll cnsc"><div class="cnw"><svg viewBox="0 0 ${W} ${H}" id="cns" aria-hidden="true"></svg>${P.map((v,i)=>kind[i]==='end'?'':`<button class="cnb" data-i="${i}" style="left:${sx(i)/W*100}%;top:${sy(v)/H*100}%" aria-pressed="false" aria-label="Point at $${v}, ${i+1} of ${P.length} along the chart"></button>`).join('')}</div></div><p class="why" id="cnw" aria-live="polite"></p><p class="note">Synthetic price path.</p>`;
 const draw=()=>{const line=(ks,cls)=>{const ix=[...sel].filter(i=>kind[i]===ks).sort((a,b)=>a-b);return ix.length>1?`<path d="${ix.map((i,j)=>(j?'L':'M')+sx(i)+' '+sy(P[i])).join('')}" fill="none" stroke="${cls}" stroke-width="3" stroke-dasharray="8 5"/>`:''};
  $('#cns').innerHTML=`<path class="ln" stroke="var(--ink)" d="${P.map((v,i)=>(i?'L':'M')+sx(i)+' '+sy(v)).join('')}"/>`+line('H','var(--red)')+line('L','var(--mute)');
  $('#cnp').innerHTML=phase==='H'?'Step 1: select every <b>swing high</b> (a peak with lower prices on both sides).':phase==='L'?'Step 2: now select every <b>swing low</b> (a dip with higher prices on both sides).':'Done.'};
 el.addEventListener('click',e=>{const b=e.target.closest('.cnb');if(!b||phase==='done')return;const i=+b.dataset.i,w=$('#cnw');
  if(sel.has(i))return;if(kind[i]!==phase){w.textContent=kind[i]==='mid'?`$${P[i]} is in the middle of a move: prices on one side are higher and on the other lower, so it is not a swing.`:`That is a swing ${phase==='H'?'low':'high'}. ${phase==='H'?'Find the peaks first.':'Now find the dips.'}`;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),800);return}
  sel.add(i);b.setAttribute('aria-pressed','true');b.classList.add(phase==='H'?'sh':'sl');w.textContent=`$${P[i]}: a swing ${phase==='H'?'high':'low'}.`;
  if([...sel].filter(j=>kind[j]===phase).length===kind.filter(k=>k===phase).length){if(phase==='H'){phase='L';w.textContent='All four swing highs found: $106, $109, $112 and $115. Each is higher than the one before.'}else{phase='done';w.textContent='All swing lows found too: $102, $105, $107 and $110. Rising highs and rising lows, joined by the dashed lines: an uptrend.';done()}}
  draw()});
 draw();
},
'tr-bos'(el,done){
 const P=[100,105,102,108,104,107,101,103],L=['','A','','B','C','D','E',''];
 el.innerHTML=`${zz(P,{w:520,h:230,levels:[{v:105,t:'A: $105'},{v:104,t:'C: $104'}],marks:P.map((v,i)=>L[i]?{i,t:`${L[i]} $${v}`}:null).filter(Boolean),aria:'Synthetic path: $100, A $105, $102, B $108, C $104, D $107, E $101, $103'})}<p class="note">Synthetic price path. Assume each point is where a candle closed.</p><div id="bsq"></div>`;
 const O=['A','B','C','D','E'];
 picks($('#bsq'),[
  {q:'1. Where did price break structure upwards, closing above the previous swing high A?',o:O,a:1,why:'B closed above A\u2019s $105: a break of structure in the uptrend\u2019s direction.'},
  {q:'2. Which swing low must hold for the uptrend to stay intact?',o:O,a:2,why:'C ($104) is the most recent higher low.'},
  {q:'3. Where is the change of character?',o:O,a:4,why:'E closed below C: the first close below the last higher low. D had already failed to make a new high. It is a warning, not a guarantee.',hint:'Look for the first close below the most recent higher low.'}],done,'All three right. BOS continues a trend; CHoCH is the first warning that it may be changing.');
},
'tr-class'(el,done){
 const C=[[100,104,102,106,104,108,106,110],[100,104,100.5,103.8,100.2,104.1,100.4,103.9],[110,106,108,104,106,102,104,100],[100,103,101,104.5,100.5,103,99.8,102.5]],A=[0,2,1,2],O=['Uptrend','Downtrend','Range'];
 picks(el,C.map((c,i)=>({q:`<span class="cmq">${zz(c,{w:300,h:130,aria:'Chart '+(i+1)+': '+c.map(v=>'$'+v).join(', ')})}</span>Chart ${i+1}`,o:O,a:A[i],why:['Higher highs and higher lows.','Highs near $104 and lows near $100: sideways.','Lower highs and lower lows.','Highs and lows overlap with no clear direction: a choppy range, where breakout rules often struggle.'][i]})),done,'All four classified. Decide which kind of market you are in before deciding whether to trade.');
},
'tr-noise'(el,done){
 const O=['Confirmed break','Noise: not confirmed'],lv=[{v:100,t:'$100'}];
 const C=[['Resistance at $100. A candle\u2019s wick reaches $100.60, but it closes at $99.80.',[[99.2,99.7,99,99.5],[99.5,99.9,99.3,99.6],[99.6,100.6,99.5,99.8]],1,'Only the wick crossed. The close stayed below: the level held.'],
  ['Resistance at $100. A large hollow candle closes at $101.20, and the next candle dips to $100.10 and closes higher.',[[99.3,99.8,99.2,99.7],[99.7,101.3,99.6,101.2],[101.2,101.6,100.1,101.5]],0,'A strong close beyond the level, and the level held as support on the retest.'],
  ['Resistance at $100. A candle closes just above at $100.10, and the very next candle closes back at $99.40.',[[99.4,99.9,99.3,99.8],[99.8,100.3,99.7,100.1],[100.1,100.2,99.3,99.4]],1,'The close above was reversed straight away: a failed break.'],
  ['Support at $100. A large solid candle closes at $98.70. Price rises back to $99.90, fails to close above $100, and falls again.',[[100.6,100.8,100.3,100.4],[100.4,100.5,98.6,98.7],[98.7,99.9,98.6,99.2],[99.2,99.3,98.4,98.5]],0,'A strong close below support, and old support then acted as resistance on the retest.']];
 picks(el,C.map((c,i)=>({q:`<span class="cmq">${cmini(c[1],{levels:lv,w:c[1].length*26+80,aria:c[0]})}</span>${i+1}. ${c[0]}`,o:O,a:c[2],why:c[3]})),done,'All four judged. Close beyond the level, then hold on a retest: that is the evidence. Wicks and quick reversals are noise.');
}
});

/* ---------- Course 2 round 3: opening range and ORB entries ---------- */
/* Three synthetic 5-minute New York mornings, 9:30 to 11:00 a.m. ET, shaped like ES prices. Not real data. */
const ORS={
 A:[[5000,5004.5,4998,5003],[5003,5006,5001.5,5002.25],[5002.25,5003.75,4999.5,5001],[5001,5004,5000.25,5003.5],[5003.5,5006.75,5002.75,5005.25],[5005.25,5009.5,5005,5009],[5009,5010.25,5007.5,5008],[5008,5008.5,5006.25,5006.75],[5006.75,5009.75,5006.5,5009.5],[5009.5,5012,5009,5011.5],[5011.5,5013.25,5010.75,5012.75],[5012.75,5014,5011.5,5013.5],[5013.5,5017,5013,5016.25],[5016.25,5016.75,5014.5,5015],[5015,5016,5013.75,5014.25],[5014.25,5015.5,5013.5,5015],[5015,5016.25,5014.25,5015.75],[5015.75,5016.5,5014.75,5015.25],[5015.25,5015.75,5014,5014.5]],
 B:[[5100,5103,5098.5,5101.75],[5101.75,5104,5100.5,5102.5],[5102.5,5103.25,5099,5100],[5100,5102.75,5099.25,5102.25],[5102.25,5106,5101.75,5105.25],[5105.25,5105.75,5102.5,5103],[5103,5104.5,5100.75,5101.25],[5101.25,5102,5097.75,5098.25],[5098.25,5100.25,5097.5,5099.75],[5099.75,5101.5,5099,5100.75],[5100.75,5102.25,5100,5101.5],[5101.5,5103.5,5101,5102],[5102,5102.75,5099.75,5100.25],[5100.25,5101.25,5098.75,5099.5],[5099.5,5100.75,5099,5100.5],[5100.5,5103.75,5100.25,5103.25],[5103.25,5103.75,5101.5,5102],[5102,5102.5,5100.25,5100.75],[5100.75,5101.75,5100,5101.25]],
 C:[[5200,5201.5,5196.75,5197.5],[5197.5,5199.75,5195.5,5199],[5199,5202,5198.25,5198.75],[5198.75,5199.5,5196.25,5196.75],[5196.75,5197,5192.25,5192.75],[5192.75,5195.75,5192.5,5194.75],[5194.75,5195,5191,5191.25],[5191.25,5192,5188.5,5189],[5189,5190.25,5186.75,5187.25],[5187.25,5188,5184.5,5185],[5185,5186.5,5182.75,5183.5],[5183.5,5184,5181.25,5182],[5182,5184.25,5181.5,5183.75],[5183.75,5185,5182.5,5184.5],[5184.5,5185.25,5183,5183.25],[5183.25,5184,5181.75,5182.5],[5182.5,5183.5,5181,5181.75],[5181.75,5183,5181.25,5182.75],[5182.75,5183.25,5181.5,5182.25]]};
const ort=i=>{const m=30+5*i;return `${9+Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};
const orr=cs=>{const f=cs.slice(0,3),h=Math.max(...f.map(c=>c[1])),l=Math.min(...f.map(c=>c[2]));return{h,l,m:(h+l)/2,size:h-l}};
const fp=v=>v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
/* the breakout-and-retest rules as a state machine, judged at the close of candle i */
function orbAt(cs,i){const R=orr(cs);let ph='wait',side=null,rt=null,ent=null;
 for(let j=3;j<=i;j++){const[o,h,l,c]=cs[j],pc=cs[j-1][3];
  if(ph==='valid'){ph='passed';continue}if(ph==='passed')continue;
  if(ph==='wait'||ph==='failed'){if(c>R.h){ph='broke';side='long'}else if(c<R.l){ph='broke';side='short'}else if(ph==='failed')ph='failed';continue}
  const back=side==='long'?c<=R.h:c>=R.l;if(back){ph='failed';side=null;rt=null;continue}
  if(ph==='retest'&&(side==='long'?c>o&&c>pc:c<o&&c<pc)){ph='valid';ent=j;continue}
  if(side==='long'?l<=R.h+1:h>=R.l-1){ph='retest';rt=rt??j}}
 return{ph,side,rt,ent,R}}
function orbTrade(cs){for(let i=3;i<cs.length;i++){const s=orbAt(cs,i);if(s.ph==='valid'){const seg=cs.slice(s.rt,i+1),e=cs[i][3],st=s.side==='long'?Math.min(...seg.map(c=>c[2]))-.25:Math.max(...seg.map(c=>c[1]))+.25,r=Math.abs(e-st),tg=s.side==='long'?e+2*r:e-2*r;
  let out=null,k=i+1;for(;k<cs.length;k++){const[,h,l]=cs[k];if(s.side==='long'?l<=st:h>=st){out=-1;break}if(s.side==='long'?h>=tg:l<=tg){out=2;break}}
  if(out==null){k=cs.length-1;out=+(((s.side==='long'?cs[k][3]-e:e-cs[k][3])/r).toFixed(2))}return{i,side:s.side,e,st,tg,r,out,k}}}return null}
/* draw a session: candles 0..upto, with optional levels, marks, shading and trade lines */
function sess(cs,o={}){const n=19,W=o.w||640,VB=o.vol?62:0,H=(o.h||300)+VB,L=74,Rm=14,T=14,B=34,upto=o.upto??cs.length-1,vis=cs.slice(0,upto+1),R=orr(cs);
 const vals=[...vis.flat(),...(o.lv||[]).map(x=>x[0]),...(o.lines||[]).map(x=>x[0]),...(o.paths||[]).flatMap(x=>x[0].slice(0,upto+1)),...(o.ext||[])],lo=Math.min(...vals)-.5,hi=Math.max(...vals)+.5,sx=i=>L+(i+.5)/n*(W-L-Rm),sy=v=>T+(1-(v-lo)/(hi-lo))*(H-T-B-VB),cw=(W-L-Rm)/n;
 let g='';const yt=axis(hi-lo).t.map(t=>t+lo);
 [lo+(hi-lo)*.15,lo+(hi-lo)*.5,lo+(hi-lo)*.85].forEach(v=>{v=Math.round(v*4)/4;g+=`<line class="grid" x1="${L}" x2="${W-Rm}" y1="${sy(v)}" y2="${sy(v)}"/><text class="tk" x="${L-6}" y="${sy(v)+4}" text-anchor="end">${fp(v)}</text>`});
 [0,3,6,9,12,15,18].forEach(i=>g+=`<text class="tk" x="${sx(i)}" y="${H-12}" text-anchor="middle">${ort(i)}</text>`);
 if(o.shade)g+=`<rect x="${sx(0)-cw/2}" y="${T}" width="${cw*3}" height="${H-T-B-VB}" fill="var(--panel)"/><text class="tk" x="${sx(1)}" y="${T+12}" text-anchor="middle">Opening range</text>`;
 if(o.sel)o.sel.forEach(i=>g+=`<rect x="${sx(i)-cw/2}" y="${T}" width="${cw}" height="${H-T-B}" fill="#f6c4c0" opacity=".6"/>`);
 (o.lv||[]).forEach(([v,t,d])=>g+=`<line x1="${L}" x2="${W-Rm}" y1="${sy(v)}" y2="${sy(v)}" stroke="${d==='r'?'var(--red)':'var(--mute)'}" stroke-dasharray="${d==='s'?'0':'7 5'}" stroke-width="2"/>${t?`<text class="ll" x="${W-Rm-4}" y="${sy(v)-6}" text-anchor="end">${t}</text>`:''}`);
 if(o.vol){const mv=Math.max(...o.vol);o.vol.slice(0,upto+1).forEach((v,i)=>{const bh=v/mv*48;g+=`<rect x="${sx(i)-cw*.3}" y="${H-B-bh}" width="${cw*.6}" height="${bh}" fill="#c9d0d6"/>`});g+=`<text class="tk" x="${L-6}" y="${H-B-20}" text-anchor="end">Volume</text>`}
 (o.paths||[]).forEach(([vals,col,t,dash])=>{const v=vals.slice(0,upto+1);g+=`<path d="${v.map((y,i)=>(i?'L':'M')+sx(i).toFixed(1)+' '+sy(y).toFixed(1)).join('')}" fill="none" stroke="${col}" stroke-width="2.5"${dash?` stroke-dasharray="${dash}"`:''}/><text class="ll" x="${sx(v.length-1)+6}" y="${sy(v[v.length-1])+4}" fill="${col}">${t}</text>`});
 vis.forEach(([op,h,l,c],i)=>{const x=sx(i),w=Math.max(5,cw*.55),up=c>=op,y1=sy(Math.max(op,c)),y2=sy(Math.min(op,c));g+=`<line x1="${x}" x2="${x}" y1="${sy(h)}" y2="${sy(l)}" stroke="var(--ink)" stroke-width="1.5"/><rect class="${up?'cu':'cd'}" x="${x-w/2}" y="${y1}" width="${w}" height="${Math.max(1.5,y2-y1)}"/>`});
 (o.lines||[]).forEach(([v,t,cl])=>g+=`<line x1="${sx(o.from??0)-cw/2}" x2="${W-Rm}" y1="${sy(v)}" y2="${sy(v)}" stroke="${cl}" stroke-width="2.5"/><text class="ll" x="${sx(o.from??0)+cw*1.5}" y="${sy(v)-6}">${t} ${fp(v)}</text>`);
 (o.marks||[]).forEach(([i,t,top])=>{const c=cs[i],y=top===false?sy(c[2])+20:sy(c[1])-10;g+=`<text class="ll" x="${sx(i)}" y="${y}" text-anchor="middle" fill="var(--red)">${t}</text>`});
 return{svg:`<svg viewBox="0 0 ${W} ${H}" class="ses" role="img" aria-label="${esc(o.aria||'Synthetic 5-minute chart of a New York morning')}">${g}</svg>`,sx,sy,W,H,cw,inv:y=>lo+(1-(y-T)/(H-T-B-VB))*(hi-lo)}}
const ohl=(c,i)=>`${ort(i)} candle: open ${fp(c[0])}, high ${fp(c[1])}, low ${fp(c[2])}, close ${fp(c[3])}`;
const SYN='<p class="note">Synthetic prices shaped like S&amp;P 500 futures (ES). Not real market data.</p>';
Object.assign(LABS,{
'or-first'(el,done){
 const cs=ORS.A.slice(0,10),sel=new Set();
 const draw=()=>{const s=sess(ORS.A,{upto:9,sel:[...sel],aria:'Synthetic morning from 9:30 to 10:15 a.m.'});
  el.querySelector('.ofw').innerHTML=s.svg+cs.map((c,i)=>`<button class="ofb" data-i="${i}" style="left:${(s.sx(i)-s.cw/2)/s.W*100}%;width:${s.cw/s.W*100}%" aria-pressed="${sel.has(i)}" aria-label="${ohl(c,i)}"></button>`).join('')};
 el.innerHTML=`<p class="k">Select the candles that make up the 9:30 to 9:45 a.m. opening range. Each candle is labelled by the time it starts.</p><div class="ofw"></div><div class="presets"><button id="ofc">Check</button></div><p class="why" id="ofw" aria-live="polite"></p>${SYN}`;
 el.addEventListener('click',e=>{const b=e.target.closest('.ofb');if(b){const i=+b.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);draw();el.querySelector(`.ofb[data-i="${i}"]`).focus()}});
 $('#ofc').onclick=()=>{const ok=sel.size===3&&[0,1,2].every(i=>sel.has(i)),w=$('#ofw');
  if(ok){w.textContent='Right: the candles starting at 9:30, 9:35 and 9:40. The range is complete when the 9:40 candle closes at 9:45.';done()}
  else w.textContent=[...sel].some(i=>i>2)?'One of your candles starts at 9:45 or later, after the range is complete.':sel.size<3?'Not yet: the first 15 minutes contains three 5-minute candles.':'Check again.'};
 draw();
},
'or-draw'(el,done){
 const cs=ORS.A,R=orr(cs);
 el.innerHTML=`<div id="odc"></div><div class="lab"><div class="ctl">${slider('odh','Opening range high (ORH)',4995,5012,.25,5008)}${slider('odl','Opening range low (ORL)',4995,5012,.25,5001)}</div>
  <div><ul class="checks"><li id="odk0">ORH matches the highest high from 9:30 to 9:45</li><li id="odk1">ORL matches the lowest low from 9:30 to 9:45</li></ul></div></div>
  <div class="scroll"><table class="stack"><thead><tr><th>Candle</th><th>Open</th><th>High</th><th>Low</th><th>Close</th></tr></thead><tbody>${cs.slice(0,3).map((c,i)=>`<tr><td>${ort(i)}</td>${c.map(v=>`<td>${fp(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="why" id="odw" aria-live="polite"></p>${SYN}`;
 const draw=user=>{const h=+$('#odh').value,l=+$('#odl').value;$('#odhv').textContent=fp(h);$('#odlv').textContent=fp(l);
  $('#odc').innerHTML=sess(cs,{upto:5,shade:1,lv:[[h,'Your ORH','r'],[l,'Your ORL','r']]}).svg;
  const a=h===R.h,b=l===R.l;$('#odk0').className=a?'y':'';$('#odk1').className=b?'y':'';
  $('#odw').textContent=a&&b?`Both exact: ORH ${fp(R.h)} (the 9:35 high) and ORL ${fp(R.l)} (the 9:30 low). Wicks count.`:h<l?'Your high line is below your low line.':'';if(a&&b&&user)done()};
 ['odh','odl'].forEach(id=>$('#'+id).oninput=()=>draw(true));draw(false);
},
'or-label'(el,done){
 const cs=ORS.C,R=orr(cs);let n=0;const fin=()=>{if(++n===2)done()};
 el.innerHTML=sess(cs,{upto:8,lv:[[R.h,'A'],[R.m,'B'],[R.l,'C']],aria:`Synthetic morning with three lines: A at ${fp(R.h)}, B at ${fp(R.m)}, C at ${fp(R.l)}`}).svg+`<p class="note">A ${fp(R.h)} \u00b7 B ${fp(R.m)} \u00b7 C ${fp(R.l)}. Synthetic prices.</p><div id="olq"></div><div id="oln"></div>`;
 const O=['A','B','C'];
 picks($('#olq'),[{q:'Which line is the opening range high (ORH)?',o:O,a:0,why:'A is the highest price reached from 9:30 to 9:45.'},{q:'Which line is the opening range low (ORL)?',o:O,a:2,why:'C is the lowest low of the first three candles.'},{q:'Which line is the midpoint?',o:O,a:1,why:'B is halfway between A and C.'}],fin,'All three named.');
 numQs($('#oln'),[['Range size (points)','ORH \u2212 ORL',R.size,'Subtract the low from the high.'],['Midpoint price','(ORH + ORL) \u00f7 2',R.m,'Add them, then halve.']],fin,`Range ${R.size} points, midpoint ${fp(R.m)}.`,'pts');
},
'or-valid'(el,done){
 const O=['Valid breakout close','Invalid: range not complete','Invalid: only the wick broke','Invalid: it then closed back inside'];
 const S=[['A',1,1,'The 9:35 candle is still inside the forming range. Nothing counts before 9:45.'],['A',4,2,'The 9:50 candle reached 5,006.75, above ORH 5,006.00, but closed at 5,005.25, inside.'],['A',5,0,'The 9:55 candle closed at 5,009.00, above ORH 5,006.00: a valid breakout close.'],['B',4,3,'The 9:50 candle closed above ORH, but the 9:55 candle closed back inside: a failed breakout.']];
 picks(el,S.map(([k,i,a,w],j)=>{const cs=ORS[k],R=orr(cs);return{q:`<span class="cmq">${sess(cs,{upto:Math.max(i+1,5),lv:i>2||k==='B'?[[R.h,'ORH '+fp(R.h)],[R.l,'ORL']]:[],marks:[[i,'X']],shade:1,aria:`Synthetic chart. Candle X is the ${ohl(cs[i],i)}. ORH ${fp(R.h)}, ORL ${fp(R.l)}.`}).svg}</span>${j+1}. Is candle X (the ${ort(i)} candle) a valid breakout?`,o:O,a,why:w}}),done,'All four judged. Only a close beyond a completed range counts, and it must not close straight back inside.');
},
'or-wick'(el,done){
 const O=['Closed beyond: breakout','Wick only: no breakout'];
 const C=[['ORH 5,006.00. High 5,007.25, close 5,005.50.',[[5004,5005.5,5003.5,5005],[5005,5007.25,5004.75,5005.5]],5006,1],['ORH 5,006.00. High 5,008.50, close 5,008.00.',[[5004,5005.5,5003.5,5005],[5005,5008.5,5004.75,5008]],5006,0],['ORL 5,195.50. Low 5,194.25, close 5,196.00.',[[5197,5197.5,5196,5196.5],[5196.5,5197,5194.25,5196]],5195.5,1],['ORL 5,195.50. Low 5,192.25, close 5,192.75.',[[5197,5197.5,5196,5196.5],[5196.5,5197,5192.25,5192.75]],5195.5,0],['ORH 5,104.00. High 5,104.75, close exactly 5,104.00.',[[5102,5103.5,5101.75,5103],[5103,5104.75,5102.5,5104]],5104,1]];
 picks(el,C.map((c,i)=>({q:`<span class="cmq">${cmini(c[1],{w:150,levels:[{v:c[2],t:c[2]>5150&&c[2]<5250?'ORL':'ORH'}],aria:c[0]})}</span>${i+1}. ${c[0]}`,o:O,a:c[3],why:[ 'The close is back below ORH.','A clear close above ORH.','The close is back above ORL.','A clear close below ORL.','A close exactly at the level is not beyond it.'][i]})),done,'All five judged. Look only at where the body closed.');
},
'or-days'(el,done){
 const D=[['Monday','5,006.00','4,998.00',8,'Broke up, retested, reached 2R'],['Tuesday','5,104.00','5,098.50',5.5,'Failed breakouts both ways; no valid trade'],['Wednesday','5,202.00','5,195.50',6.5,'Broke down, retested, reached 2R'],['Thursday','5,310.00','5,289.50',20.5,'Wide range after big news; broke up, but the stop needed was large'],['Friday','5,250.25','5,248.50',1.75,'Very narrow; broke up and failed']];
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Day</th><th>ORH</th><th>ORL</th><th>Range (points)</th><th>What happened</th></tr></thead><tbody>${D.map(d=>`<tr><td>${d[0]}</td><td>${d[1]}</td><td>${d[2]}</td><td>${d[3]}</td><td>${d[4]}</td></tr>`).join('')}</tbody></table></div><p class="note">Five synthetic mornings for comparison. Not real data.</p><div id="odq"></div>`;
 const W=['Monday','Tuesday','Wednesday','Thursday','Friday'];
 picks($('#odq'),[
  {q:'1. Which day had the widest opening range?',o:W,a:3,why:'20.5 points, after big news.'},
  {q:'2. Which day had no valid trade at all?',o:W,a:1,why:'Both breakouts failed, so the rules never lined up.'},
  {q:'3. Why might a wide range like Thursday\u2019s be a problem?',o:['Stops can be far away, so even one contract may exceed the risk limit','Wide ranges cannot break out','The market is closed','It means guaranteed profit'],a:0,why:'Wider ranges usually mean wider stops.'},
  {q:'4. Three of the five days produced a winner or a clean move. What does that prove about the ORB?',o:['Nothing reliable: five days is far too small a sample','It works 60% of the time','It never loses','It only works on Mondays'],a:0,why:'Testing needs many days and honest records (Module 11).'}],done,'All four answered. Ranges vary a lot, and small samples prove nothing.');
},
'orb-steps'(el,done){
 const T=['Mark the high and low from 9:30 to 9:45 a.m. ET','Check the range fits your risk limit and no major news is due','Wait for a 5-minute candle to close beyond the high or low','Wait for price to retest the broken level without closing back inside','Wait for a confirmation candle to close away from the level','Enter at the confirmation close, with the stop one tick beyond the retest and the target at 2R'];
 let ord=order(T.length,'orbsteps');if(ord.every((v,i)=>v===i))ord.reverse();
 el.innerHTML=`<ol class="ordl" id="osl"></ol><div class="presets"><button id="osc">Check the order</button></div><p class="why" id="osw" aria-live="polite"></p>`;
 const draw=(chk,f)=>{$('#osl').innerHTML=ord.map((t,i)=>`<li${chk?` class="${t===i?'ok':'no'}"`:''}><span>${T[t]}${chk?` <b class="sro">${t===i?'correct':'not yet'}</b>`:''}</span><span class="ordb"><button class="btn ghost sm" data-u="${i}" aria-label="Move up: ${T[t]}"${i?'':' disabled'}>Up</button><button class="btn ghost sm" data-d="${i}" aria-label="Move down: ${T[t]}"${i<T.length-1?'':' disabled'}>Down</button></span></li>`).join('');if(f)$('#osl').querySelector(f)?.focus()};
 el.addEventListener('click',e=>{const u=e.target.closest('[data-u]'),d=e.target.closest('[data-d]');if(u||d){const i=+(u||d).dataset[u?'u':'d'],j=u?i-1:i+1;[ord[i],ord[j]]=[ord[j],ord[i]];draw(false);const f=$('#osl').querySelector(`[data-${u?'u':'d'}="${j}"]:not([disabled])`)||$('#osl').querySelector(`[data-${u?'d':'u'}="${j}"]`);f?.focus()}});
 $('#osc').onclick=()=>{draw(true);const ok=ord.filter((t,i)=>t===i).length,w=$('#osw');if(ok===T.length){w.textContent='All six in order. Notice that the first four steps are all waiting.';done()}else w.textContent=`${ok} of 6 in the right place. Marked steps with a cross are not in place yet.`};
 draw(false);
},
'orb-pick'(el,done){
 const A=ORS.A,C=ORS.C,B=ORS.B,ra=orr(A),rc=orr(C),rb=orr(B),L4=['A','B','C','D'];
 const ca=sess(A,{upto:12,lv:[[ra.h,'ORH'],[ra.l,'ORL']],marks:[[1,'A'],[5,'B'],[7,'C',false],[8,'D']],aria:'Synthetic long morning with candles A (9:35), B (9:55, first close above ORH), C (10:05, dips back to ORH) and D (10:10, closes higher)'}).svg;
 const cc=sess(C,{upto:12,lv:[[rc.h,'ORH'],[rc.l,'ORL']],marks:[[2,'A'],[4,'B',false],[5,'C'],[6,'D',false]],aria:'Synthetic short morning with candles A (9:40), B (9:50, first close below ORL), C (9:55, rises back to ORL) and D (10:00, closes lower)'}).svg;
 const cb=sess(B,{lv:[[rb.h,'ORH'],[rb.l,'ORL']],aria:'Synthetic choppy morning: a close above ORH at 9:50 then back inside at 9:55; a close below ORL at 10:05 then back inside at 10:10'}).svg;
 picks(el,[
  {q:`<span class="cmq">${ca}</span>1. Using the breakout-and-retest rules, which candle is the long entry?`,o:L4,a:3,why:'D: the confirmation candle after C retested ORH and held.',hint:'You need a close beyond, a retest that holds, then a confirmation close.'},
  {q:'2. On the same morning, which candle would a breakout-only trader enter on?',o:L4,a:1,why:'B: the first close above ORH.'},
  {q:`<span class="cmq">${cc}</span>3. Using the breakout-and-retest rules, which candle is the short entry?`,o:L4,a:3,why:'D: it closed lower after C retested ORL from below and held.'},
  {q:`<span class="cmq">${cb}</span>4. Is there a valid breakout-and-retest entry on this morning before 11:00?`,o:['No: both breakouts closed back inside','Yes: the 9:50 candle','Yes: the 10:05 candle','Yes: at 9:30'],a:0,why:'Each breakout failed before any retest and confirmation. No trade is the right answer.'}],done,'All four right. On some mornings the rules never line up, and doing nothing is the plan working.');
},
'orb-mark'(el,done){
 const A=ORS.A,T=orbTrade(A),R=orr(A);
 const show=lines=>$('#omc').innerHTML=sess(A,{upto:lines?T.k:8,lv:[[R.h,'ORH'],[R.l,'ORL']],marks:[[7,'retest',false],[8,'confirm']],lines:lines?[[T.e,'Entry','var(--ink)'],[T.st,'Stop','var(--red)'],[T.tg,'Target','#5b6670']]:[],from:8,aria:'Synthetic long setup'}).svg;
 el.innerHTML=`<div id="omc"></div><div class="scroll"><table class="stack"><thead><tr><th>Candle</th><th>Open</th><th>High</th><th>Low</th><th>Close</th></tr></thead><tbody>${[7,8].map(i=>`<tr><td>${ort(i)} (${i===7?'retest':'confirmation'})</td>${A[i].map(v=>`<td>${fp(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div id="omq"></div>${SYN}`;
 show(false);
 numQs($('#omq'),[['1. Entry price','The close of the confirmation candle',T.e,'Use the 10:10 close.'],['2. Stop price','One tick (0.25) below the lowest low of the retest',T.st,'The retest low is 5,006.25.'],['3. Risk (points)','Entry \u2212 stop',T.r,'Subtract the stop from the entry.'],['4. 2R target price','Entry + 2 \u00d7 risk',T.tg,'Add twice the risk to the entry.']],()=>{show(true);done()},`Entry ${fp(T.e)}, stop ${fp(T.st)}, risk ${T.r} points, target ${fp(T.tg)}. On this synthetic morning the target was reached at ${ort(T.k)}. On many real mornings the stop is hit instead.`,'price');
},
'orb-early'(el,done){
 const O=['Rules met','Premature or off-plan'];
 picks(el,[
  {q:'9:41 a.m. Price surges above the 9:30 high. The trader buys.',o:O,a:1,why:'The range is not complete until 9:45.'},
  {q:'9:52 a.m. The 9:50 candle is pushing above ORH with 3 minutes left. The trader buys.',o:O,a:1,why:'The candle has not closed.'},
  {q:'9:55 a.m. A candle has just closed above ORH. The trader\u2019s plan uses breakout-and-retest, but they buy now.',o:O,a:1,why:'Their own plan waits for the retest and confirmation.'},
  {q:'10:10 a.m. Price retested ORH without closing inside, and the next candle closed higher. The stop fits the risk limit. The trader buys at the close.',o:O,a:0,why:'Every condition in the plan is met.'},
  {q:'10:25 a.m. The trader missed the 10:00 short signal. Price has fallen 15 points further. They sell now.',o:O,a:1,why:'Chasing: a different entry and stop from the planned trade.'},
  {q:'9:50 a.m. A confirmation candle closes after a retest, but a major inflation report is due at 10:00. The trader skips it.',o:['Following the plan','Premature or off-plan'],a:0,why:'Skipping trades right before major news is part of the plan.'}],done,'All six judged. Most mistakes come from acting before the evidence is in.');
},
'orb-compare'(el,done){
 const A=ORS.A,B=ORS.B,C=ORS.C,ta=orbTrade(A),tc=orbTrade(C);
 const D=[['Monday (long)','Entry 5,009.00 at 9:55, stop at the midpoint 5,002.00. Target not reached; closed at 11:00.','+0.8R',`Entry ${fp(ta.e)}, stop ${fp(ta.st)}. Target reached.`,'+2R'],
  ['Tuesday (choppy)','Entry 5,105.25 at 9:50, stop at the midpoint 5,101.25. Stopped out at 10:00.','\u22121R','Both breakouts failed. No trade.','0R'],
  ['Wednesday (short)','Entry 5,192.75 at 9:50, stop at the midpoint 5,198.75. Target reached.','+2R',`Entry ${fp(tc.e)}, stop ${fp(tc.st)}. Target reached.`,'+2R'],
  ['Thursday (runaway)','Entry at the first close above ORH. Price never came back. Target reached.','+2R','No retest ever came. No trade.','0R']];
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Morning</th><th>Breakout-only</th><th>Result</th><th>Breakout-and-retest</th><th>Result</th></tr></thead><tbody>${D.map(d=>`<tr>${d.map((x,i)=>`<td>${i===2||i===4?`<b>${x}</b>`:x}</td>`).join('')}</tr>`).join('')}<tr><td><b>Total</b></td><td></td><td><b>+3.8R</b></td><td></td><td><b>+4R</b></td></tr></tbody></table></div>
  <p class="note">Four synthetic mornings. R means multiples of the risk on each trade. Fees and slippage are ignored here, which flatters both.</p><div id="ocq"></div>`;
 picks($('#ocq'),[
  {q:'1. What did breakout-and-retest gain on Tuesday?',o:['It avoided a losing trade on a failed breakout','A bigger win','Nothing','It traded twice'],a:0,why:'Waiting filtered out the failed breakout.'},
  {q:'2. What did it cost on Thursday?',o:['A missed winner, because the retest never came','A loss of 1R','Higher fees','Nothing'],a:0,why:'Some breakouts never come back.'},
  {q:'3. The totals are +3.8R and +4R. What does that show?',o:['Nothing reliable yet: four mornings is far too few, and real costs are missing','Retest is always better','Breakout-only is always better','Both are guaranteed to profit'],a:0,why:'Comparing styles properly needs many sessions and costs (Module 11).'}],done,'All three answered. Each style trades one kind of mistake for another. Only testing on many sessions can tell you which suits a plan.');
},
'orb-replay'(el,done){
 const K=['A','B','C'];let d=0,i=0,log=[],brk=0,taken=null,fin=[];
 el.innerHTML=`<p class="k" id="orh"></p><div id="orc"></div><p class="rd" id="orr" aria-live="polite"></p><div class="presets" id="orb"></div><ol class="lslog" id="orl"></ol>${SYN}<div id="ors"></div>`;
 const cs=()=>ORS[K[d]],R=()=>orr(cs());
 const draw=()=>{const c=cs(),r=R(),tr=taken?.t;$('#orc').innerHTML=sess(c,{upto:i,lv:i>=2?[[r.h,'ORH '+fp(r.h)],[r.l,'ORL '+fp(r.l)]]:[],shade:i<3,lines:tr?[[tr.e,'Entry','var(--ink)'],[tr.st,'Stop','var(--red)'],[tr.tg,'Target','#5b6670']]:[],from:tr?tr.i:0,aria:`Replay, ${ohl(c[i],i)}`}).svg;
  $('#orh').textContent=`Morning ${d+1} of 3. The ${ort(i)} candle has just closed.`;$('#orr').textContent=ohl(c[i],i)+'.';
  $('#orl').innerHTML=log.map(x=>`<li>${x}</li>`).join('')};
 const btns=()=>{$('#orb').innerHTML=i>=cs().length-1||taken?'':'<button data-a="wait">Wait (next candle)</button><button data-a="long" class="btn ghost">Enter long</button><button data-a="short" class="btn ghost">Enter short</button>'};
 const why=(s,side)=>{if(i<2)return'the opening range is not complete until 9:45';if(i>17)return'the plan takes no new trades after 11:00';
  if(s.ph==='valid')return`the rules point ${s.side}, not ${side}`;return{wait:'no candle has closed beyond the range yet',failed:'the last breakout closed back inside the range, so it failed',broke:`a candle closed beyond the range, but this plan waits for a retest${s.side!==side?`, and the breakout was ${s.side}`:''}`,retest:'price is retesting the level; wait for a confirmation close',passed:'the entry signal has already passed, so this would be chasing'}[s.ph]};
 const endDay=()=>{const t=orbTrade(cs()),sum=`Morning ${d+1}: ${brk?`${brk} rule break${brk>1?'s':''}. `:'No rule breaks. '}${t?(taken?`You took the valid ${t.side} at ${ort(t.i)}: result ${t.out>0?'+':''}${t.out}R.`:`You missed the valid ${t.side} at ${ort(t.i)}. Missing is fine; chasing would not be.`):'There was no valid entry: waiting all morning was correct.'}`;
  fin.push(sum);log.push('<b>'+sum+'</b>');draw();$('#orb').innerHTML=d<2?'<button data-a="next">Next morning</button>':'';
  if(d===2){$('#ors').innerHTML=`<div class="fres ok"><b>All three mornings replayed</b><p>${fin.join('<br>')}</p><p>You are graded on following the rules. A rule-following loss is a good trade; a rule-breaking win is a bad habit.</p></div>`;done()}};
 const step=()=>{const s=orbAt(cs(),i);if(s.ph==='valid'&&!taken)log.push(`${ort(i)}: that candle completed the setup. Rules were met for a ${s.side} at ${fp(cs()[i][3])}, and you waited. Missing it is fine; entering later would be chasing.`);i++;draw();if(i>=cs().length-1){endDay();return}btns()};
 $('#orb').addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;if(!a)return;
  if(a==='next'){d++;i=0;log=[];brk=0;taken=null;draw();btns();return}
  if(a==='wait'){step();return}
  const s=orbAt(cs(),i);if(i>=2&&i<=17&&s.ph==='valid'&&s.side===a){const t=orbTrade(cs());taken={t};log.push(`${ort(i)}: entered ${a} at ${fp(t.e)}. Stop ${fp(t.st)}, target ${fp(t.tg)}. Rules met.`);i=t.k;draw();log.push(`${ort(t.k)}: ${t.out===2?'target reached, +2R':t.out===-1?'stop hit, \u22121R':`closed at the end of the replay, ${t.out}R`}.`);endDay();return}
  brk++;log.push(`${ort(i)}: you chose ${a}, but ${why(s,a)}. Rule break, so this practice trade is not opened.`);draw()});
 draw();btns();
}
});

/* ---------- Course 2 round 4: confluences and risk ---------- */
const ORV=[5200,3800,3500,2600,2900,5600,3100,2400,3300,2700,2500,2300,3000,2200,2000,1900,2100,1800,1700];
const vwapOf=(cs,v)=>{let pv=0,vv=0;return cs.map((c,i)=>{pv+=(c[1]+c[2]+c[3])/3*v[i];vv+=v[i];return pv/vv})};
const ema200=cs=>{const r=seeded(2024),pre=[];let p=4978;for(let i=0;i<200;i++){p+=(r()-.45)*1.1;pre.push(p)}const k=2/201;let e=pre[0];pre.forEach(x=>e=x*k+e*(1-k));return cs.map(c=>e=c[3]*k+e*(1-k))};
Object.assign(LABS,{
'cf-match'(el,done){
 const O=['Is the bigger trend with me?','Is there room to my target?','Is there real participation?','Is it safe to trade right now?'];
 picks(el,[
  {q:'The 1-hour chart\u2019s structure',o:O,a:0,why:'Higher-timeframe structure shows the bigger trend.'},
  {q:'Previous day\u2019s high and low',o:O,a:1,why:'Major levels can stop price before the target.'},
  {q:'Volume on the breakout candle',o:O,a:2,why:'Volume shows how many contracts took part.'},
  {q:'The economic calendar',o:O,a:3,why:'Major news can make prices jump and stops slip.'},
  {q:'Price above or below the 200 EMA',o:O,a:0,why:'A slow average reflects the longer trend.'},
  {q:'Overnight high and low',o:O,a:1,why:'Another set of levels that can block the path.'}],done,'All six matched. Each confluence answers a different question, which is what makes them useful together.');
},
'cf-toggle'(el,done){
 const cs=ORS.A,R=orr(cs),vw=vwapOf(cs,ORV),em=ema200(cs),on={vwap:1,ema:0,pd:0,vol:0},PDH=5021.5,PDL=4991.25,t=orbTrade(cs);
 el.innerHTML=`<div class="seg" role="group" aria-label="Indicators">${[['vwap','VWAP'],['ema','200 EMA'],['pd','Yesterday\u2019s high and low'],['vol','Volume']].map(x=>`<button data-t="${x[0]}" aria-pressed="${!!on[x[0]]}">${x[1]}</button>`).join('')}</div><div id="ctc"></div><p class="rd" id="ctr"></p>${SYN.replace('Not real','Volume, VWAP and the 200 EMA are synthetic too. Not real')}<div id="ctq"></div>`;
 const draw=()=>{const paths=[];if(on.vwap)paths.push([vw,'#e8251a','VWAP','6 4']);if(on.ema)paths.push([em,'#5b6670','200 EMA']);
  $('#ctc').innerHTML=sess(cs,{upto:12,lv:[[R.h,'ORH'],[R.l,'ORL'],...(on.pd?[[PDH,'PDH '+fp(PDH),'s'],[PDL,'PDL '+fp(PDL),'s']]:[])],paths,vol:on.vol?ORV:null,marks:[[8,'entry']],aria:'Synthetic long morning with the selected indicators'}).svg;
  $('#ctr').textContent=`At the 10:10 entry (${fp(t.e)}): VWAP ${fp(vw[8])}; 200 EMA ${fp(em[8])}; breakout candle volume ${ORV[5].toLocaleString()} against an average of ${Math.round(ORV.slice(1,5).reduce((a,b)=>a+b)/4).toLocaleString()} for the 4 candles before it; yesterday\u2019s high ${fp(PDH)}; 2R target ${fp(t.tg)}.`};
 el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;on[b.dataset.t]^=1;b.setAttribute('aria-pressed',!!on[b.dataset.t]);draw()});draw();
 picks($('#ctq'),[
  {q:'1. At the 10:10 entry, where is price compared with VWAP and the 200 EMA?',o:['Above both','Below both','Above VWAP, below the 200 EMA','Exactly on both'],a:t.e>vw[8]&&t.e>em[8]?0:t.e<vw[8]&&t.e<em[8]?1:2,why:'Both lines are below price, so both lean towards longs.',hint:'Switch on VWAP and the 200 EMA and compare them with the entry candle.'},
  {q:'2. How did volume on the 9:55 breakout candle compare with the four candles before it?',o:['Clearly higher','About the same','Clearly lower'],a:0,why:'5,600 against an average of about 3,200.',hint:'Switch on Volume.'},
  {q:'3. Is yesterday\u2019s high between the entry and the 2R target?',o:['No: it is above the target, so there is room','Yes: the trade is trapped'],a:0,why:`PDH ${fp(PDH)} is above the target ${fp(t.tg)}.`,hint:'Switch on yesterday\u2019s high and low.'}],done,'All three answered. On this synthetic morning the evidence lined up: a clean setup. Clean setups still lose sometimes.');
},
'cf-clean'(el,done){
 const O=['Clean: the evidence agrees','Conflicting'];
 picks(el,[
  {q:'Long breakout. 1-hour uptrend, price above VWAP, high breakout volume, room to PDH, no news due.',o:O,a:0,why:'Every clue points the same way.'},
  {q:'Long breakout. 1-hour downtrend, price below VWAP, low volume.',o:O,a:1,why:'The breakout is the only thing pointing up.'},
  {q:'Short breakout. Price below VWAP and the 200 EMA, but CPI inflation data is released in 2 minutes.',o:O,a:1,why:'The setup is fine but the timing is not: major news is about to hit.'},
  {q:'Short breakout. 1-hour downtrend, below VWAP, above-average volume, PDL well below the 2R target.',o:O,a:0,why:'Trend, VWAP, volume and room all agree.'},
  {q:'Long breakout. Everything agrees, but yesterday\u2019s high sits 1 point above the entry with a 2R target 7 points away.',o:O,a:1,why:'No room: a major level blocks the path to the target.'}],done,'All five judged. When the evidence disagrees, waiting is a decision too.');
},
'cf-build'(el,done){
 const G=['The higher-timeframe trend agrees','Price is on the right side of VWAP','Price is on the right side of the 200 EMA','Breakout volume is above the recent average','There is room to the target before major levels','No major news in the next 15 minutes'];
 const Bd=[['RSI, MACD, stochastic and CCI all agree','Four indicators measuring the same recent price movement: overload, not evidence.'],['A social media post agrees','Other people\u2019s opinions are not part of a tested plan.'],['I have a good feeling about it','Feelings are exactly what a checklist is meant to replace.'],['The last trade lost, so this one is due to win','Each trade is independent. This is the gambler\u2019s fallacy.']];
 const all=[...G.map(t=>[t,1]),...Bd.map(b=>[b[0],0,b[1]])].sort((a,b)=>a[0].localeCompare(b[0]));
 S.confl=S.confl||{items:[],need:''};const C=S.confl;
 el.innerHTML=`<fieldset class="ckl"><legend>Choose 2 to 4 items to check before every ORB trade</legend>${all.map((x,i)=>`<label><input type="checkbox" data-c="${i}"${C.items.includes(x[0])?' checked':''}> ${x[0]}</label>`).join('')}</fieldset>
  <fieldset class="ckl"><legend>How many must agree before you trade?</legend><div class="seg" role="group">${[['all','All of them'],['most','All but one'],['one','Any one']].map(f=>`<button data-n="${f[0]}" aria-pressed="${C.need===f[0]}">${f[1]}</button>`).join('')}</div></fieldset>
  <ul class="checks"><li id="cb0">2 to 4 useful items</li><li id="cb1">No items that are opinions, feelings or overload</li><li id="cb2">A clear rule for how many must agree</li></ul><p class="why" id="cbw" aria-live="polite"></p>`;
 const chk=user=>{const sel=all.filter(x=>C.items.includes(x[0])),g=sel.filter(x=>x[1]).length,bad=sel.filter(x=>!x[1]),r=[g>=2&&g<=4,!bad.length,C.need==='all'||C.need==='most'];
  r.forEach((v,i)=>$('#cb'+i).className=v?'y':'');$('#cbw').textContent=bad.length?`Think again about \u201c${bad[0][0]}\u201d: ${bad[0][2]}`:g>4?'More than 4 items starts to become overload. Keep the ones that answer different questions.':C.need==='one'?'If any single item is enough, the checklist filters almost nothing.':r.every(Boolean)?'A short, clear checklist. Saved in this browser; you will use it in the Module 12 trading plan.':'';
  save();if(user&&r.every(Boolean))done()};
 el.addEventListener('change',e=>{const c=e.target.closest('[data-c]');if(!c)return;const t=all[+c.dataset.c][0];C.items=c.checked?[...new Set([...C.items,t])]:C.items.filter(x=>x!==t);chk(true)});
 el.querySelectorAll('.seg')[0].addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;C.need=b.dataset.n;el.querySelectorAll('[data-n]').forEach(x=>x.setAttribute('aria-pressed',x===b));chk(true)});
 chk(false);
},
'cf-trap'(el,done){
 const cs=ORS.A,t=orbTrade(cs),R=orr(cs),day=pd=>sess(cs,{upto:12,lv:[[R.h,'ORH'],[pd,'PDH '+fp(pd),'s']],lines:[[t.e,'Entry','var(--ink)'],[t.tg,'Target','#5b6670']],from:8,aria:`Long entry ${fp(t.e)}, target ${fp(t.tg)}, yesterday\u2019s high ${fp(pd)}`}).svg;
 picks(el,[
  {q:`<span class="cmq">${day(5011)}</span>Day 1: yesterday\u2019s high is 5,011.00. Entry ${fp(t.e)}, stop ${fp(t.st)}, target ${fp(t.tg)}. Does the trade have room?`,o:['Room: the path to the target is clear','Trapped: yesterday\u2019s high sits between entry and target'],a:1,why:'PDH is only 1.5 points above entry; the target is 7 points away.'},
  {q:`<span class="cmq">${day(5021.5)}</span>Day 2: yesterday\u2019s high is 5,021.50. Does the trade have room?`,o:['Room: the path to the target is clear','Trapped: yesterday\u2019s high sits between entry and target'],a:0,why:'PDH is above the target.'},
  {q:'On Day 1, the plan allows a closer target at yesterday\u2019s high. Is it worth it?',o:['No: 1.5 points of reward against 3.5 points of risk is less than 1:1, so skip','Yes: any profit is good','Yes: remove the stop to improve the ratio','Yes: double the size'],a:0,why:'Reward smaller than risk needs a very high win rate to break even.'}],done,'All three answered. A good setup with no room is not a good trade.');
},
'rk-dollar'(el,done){
 el.innerHTML=`<div class="lab"><div><label class="pf" for="rdc"><b>Contract</b><select id="rdc">${Object.entries(CS).map(([k,v])=>`<option value="${k}">${k}: ${v[0]} (${usd2(v[3])} per point)</option>`).join('')}</select></label><div class="pf2"><label class="pf" for="rde"><b>Entry</b><input id="rde" class="num" inputmode="decimal" value="5009.50"></label><label class="pf" for="rds"><b>Stop</b><input id="rds" class="num" inputmode="decimal" value="5006.00"></label></div><div class="ctl">${slider('rdn','Contracts',1,10,1,1)}</div></div><div><dl class="tkd" id="rdd" aria-live="polite"></dl></div></div><h3>Challenges</h3><div id="rdq"></div>`;
 const draw=()=>{const c=CS[$('#rdc').value],e=pnum($('#rde').value),s=pnum($('#rds').value),n=+$('#rdn').value,d=Math.abs(e-s);$('#rdnv').textContent=n;
  $('#rdd').innerHTML=isNaN(d)?'<dt>Enter prices</dt><dd></dd>':`<dt>Stop distance</dt><dd>${+d.toFixed(2)} points (${Math.round(d/c[1])} ticks)</dd><dt>Risk per contract</dt><dd>${usd2(d*c[3])}</dd><dt>Total risk, ${n} contract${n>1?'s':''}</dt><dd><b>${usd2(d*c[3]*n)}</b></dd>`};
 ['rdc','rde','rds','rdn'].forEach(id=>$('#'+id).addEventListener('input',draw));draw();
 numQs($('#rdq'),[['1. 2 MES. Long at 5,009.50, stop 5,006.00. Total dollar risk?','3.5 points \u00d7 $5 \u00d7 2',35,'3.5 \u00d7 $5 = $17.50 per contract.'],['2. 1 MNQ. Short at 18,250.00, stop 18,268.50. Dollar risk?','18.5 points \u00d7 $2',37,'For a short, the stop is above the entry.'],['3. 3 MGC. Long at 2,350.0, stop 2,346.2. Total dollar risk?','3.8 points \u00d7 $10 \u00d7 3',114,'MGC is $10 per $1 move.']],done,'All three solved. Work this out before every trade, not after.');
},
'rk-qty'(el,done){
 el.innerHTML=`<div class="lab"><div class="ctl">${slider('rqb','Practice account balance',1000,50000,1000,10000)}${slider('rqp','Risk per trade (% of balance)',.25,2,.25,1)}${slider('rqs','Stop distance (points)',1,40,.25,6)}<label class="pf" for="rqc"><b>Contract</b><select id="rqc">${Object.entries(CS).map(([k,v])=>`<option value="${k}">${k} (${usd2(v[3])} per point)</option>`).join('')}</select></label></div><div><dl class="tkd" id="rqd" aria-live="polite"></dl></div></div><h3>Challenges</h3><div id="rqq"></div>`;
 const draw=()=>{const b=+$('#rqb').value,pc=+$('#rqp').value,st=+$('#rqs').value,c=CS[$('#rqc').value],lim=b*pc/100,per=st*c[3],n=Math.floor(lim/per+1e-9);
  $('#rqbv').textContent=money(b);$('#rqpv').textContent=pc+'%';$('#rqsv').textContent=st;
  $('#rqd').innerHTML=`<dt>Risk limit</dt><dd>${usd2(lim)}</dd><dt>Risk per contract</dt><dd>${usd2(per)}</dd><dt>Largest size that fits</dt><dd><b>${n?n+' contract'+(n>1?'s':''):'0: skip this trade'}</b></dd><dt>Risk at that size</dt><dd>${usd2(n*per)}</dd>`};
 ['rqb','rqp','rqs','rqc'].forEach(id=>$('#'+id).addEventListener('input',draw));draw();
 numQs($('#rqq'),[['1. $10,000 balance, 1% risk, MES, 6-point stop. How many contracts?','$100 \u00f7 $30, rounded down',3,'Each contract risks $30.'],['2. $25,000 balance, 0.5% risk, MNQ, 25-point stop. How many contracts?','$125 \u00f7 $50, rounded down',2,'Round down, never up.'],['3. $5,000 balance, 1% risk, MES, 12-point stop. How many contracts?','$50 \u00f7 $60',0,'If it rounds down to zero, the answer is 0.']],done,'All three solved. Zero is a real answer: it means skip the trade.','contracts');
},
'rk-rr'(el,done){
 el.innerHTML=`<div class="lab"><div class="ctl">${slider('rrr','Reward, in R (risk = 1R)',.5,4,.5,2)}${slider('rrw','Win rate (%)',10,90,5,45)}</div><div><dl class="tkd" id="rrd" aria-live="polite"></dl></div></div><p class="note">Before costs. Real costs push the break-even win rate a little higher.</p><div id="rrq"></div>`;
 const draw=()=>{const r=+$('#rrr').value,w=+$('#rrw').value/100,be=1/(1+r),ex=w*r-(1-w);$('#rrrv').textContent=`1:${r}`;$('#rrwv').textContent=Math.round(w*100)+'%';
  $('#rrd').innerHTML=`<dt>Break-even win rate</dt><dd>${(be*100).toFixed(1)}%</dd><dt>Expectancy per trade</dt><dd><b>${ex>=0?'+':'\u2212'}${Math.abs(ex).toFixed(2)}R</b></dd><dt>Over 100 trades</dt><dd>${ex>=0?'+':'\u2212'}${Math.abs(ex*100).toFixed(0)}R</dd><dt>Verdict</dt><dd>${ex>0.001?'Positive expectancy, before costs':ex<-0.001?'Loses over time':'Breaks even'}</dd>`};
 ['rrr','rrw'].forEach(id=>$('#'+id).oninput=draw);draw();
 picks($('#rrq'),[
  {q:'1. A strategy wins 60% of the time but its winners are only 0.5R. What happens over time?',o:['It loses: expectancy is about \u22120.1R per trade','It profits, because it wins most of the time','It breaks even exactly','It cannot be calculated'],a:0,why:'0.6 \u00d7 0.5 \u2212 0.4 \u00d7 1 = \u22120.1R.',hint:'Set the sliders to 1:0.5 and 60%.'},
  {q:'2. A strategy wins only 35% of the time with 1:2 winners. What is its expectancy before costs?',o:['About +0.05R per trade','About \u22120.3R per trade','Exactly 0','About +2R per trade'],a:0,why:'0.35 \u00d7 2 \u2212 0.65 = +0.05R: barely positive, and costs could erase it.'}],done,'Both right. Win rate alone tells you nothing; it only means something next to the size of wins and losses.');
},
'rk-streak'(el,done){
 let runs=0;
 el.innerHTML=`<p class="k">An imaginary strategy for this simulation, with numbers chosen for illustration, not measured from the ORB model.</p><div class="seg" role="group" aria-label="Strategy edge"><button data-e="none" aria-pressed="true">No edge: wins 33% at +2R</button><button data-e="pos" aria-pressed="false">Assumed small edge: wins 45% at +2R</button></div><svg class="ch2" id="rsc" role="img" aria-label="Two practice account balances over 100 simulated trades"></svg><div class="presets"><button id="rsb">Run 100 trades</button></div><div class="scroll"><table class="stack"><thead><tr><th>Risk per trade</th><th>End balance</th><th>Maximum drawdown</th><th>Longest losing streak</th></tr></thead><tbody id="rst"><tr><td colspan="4">Press Run to start.</td></tr></tbody></table></div><p class="why" id="rsw" aria-live="polite"></p><p class="note">Random synthetic trades on a $10,000 practice account. Each run is different.</p>`;
 let last=null;const chart=()=>{const svg=el.querySelector('#rsc');if(!svg||!svg.isConnected||!last)return;const mx=Math.max(...last.flatMap(r=>r.eq)),t=axis(mx*1.05);
  plot(svg,{x:[0,100],y:[0,t.top],xt:[0,25,50,75,100],yt:t.t,fx:v=>v,fy:kfmt,xl:'Trade number',yl:'Balance',lines:[{p:last[0].eq.map((v,i)=>[i,v]),c:'mut',label:'1% risk',dy:18},{p:last[1].eq.map((v,i)=>[i,v]),c:'red',label:'5% risk'}]})};
 let edge='none';el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(!b)return;edge=b.dataset.e;el.querySelectorAll('[data-e]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('#rsb').onclick=()=>{runs++;const r=seeded(Date.now()%100000+runs*977),pw=edge==='pos'?.45:1/3,seq=Array.from({length:100},()=>r()<pw);
  last=[.01,.05].map(f=>{let b=10000,pk=b,dd=0,st=0,mst=0;const eq=[b];seq.forEach(w=>{b+=w?b*f*2:-b*f;st=w?0:st+1;mst=Math.max(mst,st);pk=Math.max(pk,b);dd=Math.max(dd,(pk-b)/pk);eq.push(b)});return{f,eq,b,dd,mst}});
  chart();$('#rst').innerHTML=last.map(x=>`<tr><td>${x.f*100}%</td><td>${money(Math.round(x.b))}</td><td>${(x.dd*100).toFixed(0)}%</td><td>${x.mst} losses</td></tr>`).join('');
  const ten=[.01,.05].map(f=>10000*Math.pow(1-f,10));
  $('#rsw').textContent=`Run ${runs}. Same trades, same streaks; only the risk changed. The 5% account\u2019s drawdown was ${(last[1].dd*100).toFixed(0)}% against ${(last[0].dd*100).toFixed(0)}% at 1%. Ten losses in a row would leave ${money(Math.round(ten[0]))} at 1% but ${money(Math.round(ten[1]))} at 5%.${edge==='pos'?' This run assumes an edge that no real trader can be sure of. Any extra gain at 5% comes only from that assumption, and arrives with much deeper drawdowns. If the edge is smaller than hoped, or disappears, 5% risk is how accounts are wiped out.':' With no edge, bigger risk mostly means losing faster.'}${runs>=3?' Long losing streaks appear in almost every run, edge or not.':''}`;if(runs===3)done()};
 new ResizeObserver(chart).observe(el.querySelector('#rsc'));
},
'rk-over'(el,done){
 const O=['Fits the $100 limit','Oversized'];
 const T=[['2 MES, stop 8 points',80],['1 ES, stop 4 points',200],['5 MNQ, stop 12 points',120],['3 MNQ, stop 15 points',90],['1 MGC, stop $6.00',60],['4 MES, stop 6 points',120]];
 picks(el,T.map(([q,v])=>({q,o:O,a:v>100?1:0,why:`Risk: ${usd2(v)}.${v>100?' Over the limit.':''}`,hint:'Stop points \u00d7 point value \u00d7 contracts.'})),done,'All six judged. Oversized trades usually feel fine until the stop is hit.');
},
'rk-reject'(el,done){
 const O=['0: reject the trade','1 contract','2 contracts','3 contracts'];
 picks(el,[
  {q:'Limit $100. MES, stop 18 points.',o:O,a:1,why:'One MES risks $90. Two would risk $180.'},
  {q:'Limit $100. MES, stop 22 points.',o:O,a:0,why:'Even one MES risks $110. Reject it.'},
  {q:'Limit $60. MNQ, stop 14 points.',o:O,a:2,why:'Each risks $28, so two contracts ($56) fit.'},
  {q:'Limit $50. MNQ, stop 30 points.',o:O,a:0,why:'One MNQ risks $60. MNQ is already the smallest Nasdaq contract, so the trade is rejected.'}],done,'All four right. When the smallest contract is too big, the plan has already decided: no trade.');
}
});

/* ---------- Course 2 round 5: execution and psychology ---------- */
Object.assign(LABS,{
'ex-orders'(el,done){
 const BID=5008.25,ASK=5008.5;
 const T=[['Buy 1 MES right now, whatever the exact price.','buy','mkt',null,`Filled at the ask, ${fp(ASK)}. A market order takes the best available price.`],
  ['Buy 1 MES only if price dips back to 5,006.00.','buy','lmt',5006,'Working: a buy limit below the market fills only if price comes down to it.'],
  ['Buy 1 MES only if price breaks up through 5,012.00.','buy','stp',5012,'Working: a buy stop above the market triggers only if price rises to it.'],
  ['You are long 1 MES from 5,009.50. Protect it with a stop-loss at 5,006.00.','sell','stp',5006,'Working: a sell stop below the market closes the long if price falls to it.'],
  ['Take profit on that long at 5,016.50.','sell','lmt',5016.5,'Working: a sell limit above the market fills at 5,016.50 or better.']];
 let k=0,side='',type='';
 el.innerHTML=`<div class="tkt"><div class="tkq"><small>Simulated market, MES</small><b>Bid ${fp(BID)} \u00b7 Ask ${fp(ASK)}</b></div><p class="k" id="otk" aria-live="polite"></p>
  <div class="pf"><b>Side</b><div class="seg" role="group" aria-label="Side">${[['buy','Buy'],['sell','Sell']].map(x=>`<button data-sd="${x[0]}" aria-pressed="false">${x[1]}</button>`).join('')}</div></div>
  <div class="pf"><b>Order type</b><div class="seg" role="group" aria-label="Order type">${[['mkt','Market'],['lmt','Limit'],['stp','Stop']].map(x=>`<button data-ty="${x[0]}" aria-pressed="false">${x[1]}</button>`).join('')}</div></div>
  <label class="pf" for="otp"><b>Price</b><input id="otp" class="num" inputmode="decimal" placeholder="Not needed for market orders"></label><div class="presets"><button id="ots">Send order (simulated)</button></div><p class="why" id="otw" aria-live="polite"></p></div><ol class="lslog" id="otl"></ol>`;
 const show=()=>{$('#otk').innerHTML=k<T.length?`<b>Task ${k+1} of ${T.length}:</b> ${T[k][0]}`:'All five orders placed.';side='';type='';el.querySelectorAll('[data-sd],[data-ty]').forEach(b=>b.setAttribute('aria-pressed','false'));$('#otp').value='';$('#otp').disabled=false};
 el.addEventListener('click',e=>{const s=e.target.closest('[data-sd]'),t=e.target.closest('[data-ty]');if(s){side=s.dataset.sd;el.querySelectorAll('[data-sd]').forEach(b=>b.setAttribute('aria-pressed',b===s))}if(t){type=t.dataset.ty;el.querySelectorAll('[data-ty]').forEach(b=>b.setAttribute('aria-pressed',b===t));$('#otp').disabled=type==='mkt';if(type==='mkt')$('#otp').value=''}});
 $('#ots').onclick=()=>{if(k>=T.length)return;const[q,sd,ty,px,ok]=T[k],v=pnum($('#otp').value),w=$('#otw');
  if(!side||!type){w.textContent='Choose a side and an order type first.';return}
  if(side!==sd){w.textContent=sd==='buy'?'This task needs a buy.':'To exit or protect a long, you sell.';return}
  if(type!==ty){w.textContent={mkt:'You want to buy now, whatever the price: that is a market order.',lmt:px>ASK?'You want a price at or better than a level above the market when selling: that is a sell limit.':'You want a better price than now, waiting for the market to come to you: that is a limit order.',stp:'You want the order to trigger only when price reaches a level and then fill: that is a stop order.'}[ty]+(type==='lmt'&&ty==='stp'&&sd==='buy'?' A buy limit above the market would fill straight away.':'')+(type==='lmt'&&ty==='stp'&&sd==='sell'?' A sell limit below the market would fill straight away and close your trade now.':'');return}
  if(ty!=='mkt'&&Math.abs(v-px)>.001){w.textContent=isNaN(v)?'Enter the price from the task.':`Check the price: the task says ${fp(px)}.`;return}
  $('#otl').insertAdjacentHTML('beforeend',`<li>${ok}</li>`);w.textContent='Correct. '+ok;k++;show();if(k===T.length)done()};
 show();
},
'ex-drag'(el,done){
 const cs=ORS.A,t=orbTrade(cs),R=orr(cs),L=[['entry','Entry',t.e,5012],['stop','Stop',t.st,5002.5],['target','Target',t.tg,5018.5]];const v={};L.forEach(l=>v[l[0]]=l[3]);
 el.innerHTML=`<p class="k">The plan: long at the 10:10 confirmation close, stop one tick below the retest low (5,006.25), target at 2R.</p><div class="dgw" id="dgw"></div>
  <div class="pf2">${L.map(l=>`<label class="pf" for="dgi_${l[0]}"><b>${l[1]} price</b><input id="dgi_${l[0]}" class="num" data-l="${l[0]}" inputmode="decimal"></label>`).join('')}</div><ul class="checks">${L.map(l=>`<li id="dgk_${l[0]}">${l[1]} line in place</li>`).join('')}</ul><p class="rd" id="dgr" aria-live="polite"></p>${SYN}`;
 let geo,drag=null;
 const draw=(user,skip)=>{const nw=el.clientWidth&&el.clientWidth<520,s=sess(cs,{upto:8,w:nw?420:640,h:nw?460:300,lv:[[R.h,'ORH']],marks:[[7,'retest',false],[8,'entry candle']],ext:[5019,5002],aria:'Synthetic long setup with entry, stop and target lines'});geo=s;
  $('#dgw').innerHTML=s.svg+L.map(l=>`<div class="dgl dg-${l[0]}" style="top:${s.sy(v[l[0]])/s.H*100}%"><button class="dgh" data-l="${l[0]}" role="slider" aria-label="${l[1]} line" aria-valuenow="${v[l[0]]}" aria-valuetext="${fp(v[l[0]])}">${l[1]} ${fp(v[l[0]])}</button></div>`).join('');
  L.forEach(l=>{if(skip!==l[0])$('#dgi_'+l[0]).value=fp(v[l[0]]).replace(/,/g,'');const ok=Math.abs(v[l[0]]-l[2])<.001;$('#dgk_'+l[0]).className=ok?'y':''});
  const r=v.entry-v.stop,rw=v.target-v.entry;$('#dgr').textContent=r>0?`Risk ${+r.toFixed(2)} points, reward ${+rw.toFixed(2)} points: 1:${(rw/r).toFixed(2)}.`:'The stop must be below the entry for a long.';
  if(user&&L.every(l=>Math.abs(v[l[0]]-l[2])<.001)){$('#dgr').textContent+=' All three lines are in place: entry 5,009.50, stop 5,006.00, target 5,016.50.';done()}};
 const set=(k,x,user)=>{v[k]=Math.round(x*4)/4;draw(user)};
 el.addEventListener('keydown',e=>{const h=e.target.closest('.dgh');if(!h)return;const k=h.dataset.l,st=e.shiftKey?1:.25;if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();set(k,v[k]+(e.key==='ArrowUp'?st:-st),true);el.querySelector(`.dgh[data-l="${k}"]`).focus()}});
 el.addEventListener('pointerdown',e=>{const h=e.target.closest('.dgh');if(!h)return;drag=h.dataset.l;h.setPointerCapture(e.pointerId);e.preventDefault()});
 el.addEventListener('pointermove',e=>{if(!drag)return;const r=$('#dgw').getBoundingClientRect(),y=(e.clientY-r.top)/r.height*geo.H;v[drag]=Math.round(geo.inv(y)*4)/4;const d=el.querySelector(`.dg-${drag}`);d.style.top=geo.sy(v[drag])/geo.H*100+'%';d.querySelector('button').textContent=`${L.find(l=>l[0]===drag)[1]} ${fp(v[drag])}`});
 el.addEventListener('pointerup',()=>{if(drag){const k=drag;drag=null;draw(true);el.querySelector(`.dgh[data-l="${k}"]`)?.focus()}});
 el.addEventListener('change',e=>{const i=e.target.closest('[data-l]');if(i&&i.tagName==='INPUT'){const x=pnum(i.value);if(!isNaN(x)){v[i.dataset.l]=Math.round(x*4)/4;draw(true,i.dataset.l)}}});
 draw(false);
},
'ex-bracket'(el,done){
 const cs=ORS.C,t=orbTrade(cs);let side='';
 el.innerHTML=`<p class="k">The plan from Module 6: short at the 10:00 confirmation close (${fp(t.e)}), stop one tick above the retest high, target at 2R. Risk limit $50. Contract: MES ($5 per point).</p>
  <div class="tkt"><div class="pf"><b>Entry side</b><div class="seg" role="group" aria-label="Entry side"><button data-bs="buy" aria-pressed="false">Buy</button><button data-bs="sell" aria-pressed="false">Sell</button></div></div>
  <div class="pf2"><label class="pf" for="brq"><b>Quantity (MES)</b><input id="brq" class="num" inputmode="numeric"></label><label class="pf" for="brs"><b>Stop-loss price</b><input id="brs" class="num" inputmode="decimal"></label><label class="pf" for="brt"><b>Take-profit price</b><input id="brt" class="num" inputmode="decimal"></label></div>
  <div class="presets"><button id="brgo">Send bracket (simulated)</button></div><p class="why" id="brw" aria-live="polite"></p></div><div id="brc"></div>${SYN}`;
 el.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-bs]');if(!b)return;side=b.dataset.bs;el.querySelectorAll('[data-bs]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 $('#brgo').onclick=()=>{const q=pnum($('#brq').value),st=pnum($('#brs').value),tg=pnum($('#brt').value),w=$('#brw');
  const err=side!=='sell'?'A short entry is a sell.':!(q>=1&&Number.isInteger(q))?'Enter a whole number of contracts.':q*(st-t.e)*5>50?`${q} MES with that stop risks ${usd2(q*(st-t.e)*5)}, over the $50 limit.`:Math.abs(st-t.st)>.001?(st<t.e?'For a short, the stop goes above the entry.':`The stop goes one tick above the retest high of ${fp(t.st-.25)}.`):Math.abs(tg-t.tg)>.001?(tg>t.e?'For a short, the target is below the entry.':`2R is twice the risk (${t.r} points) below the entry.`):q!==2?`${q} contract${q>1?'s':''} fits, but 2 is the largest size within $50 (each risks ${usd2(t.r*5)}).`:'';
  if(err){w.textContent=err;return}
  $('#brc').innerHTML=sess(cs,{upto:t.k,lines:[[t.e,'Entry','var(--ink)'],[t.st,'Stop','var(--red)'],[t.tg,'Target','#5b6670']],from:t.i,aria:'Bracket order on the synthetic short morning'}).svg;
  w.textContent=`Bracket sent: sell 2 MES, stop ${fp(t.st)}, target ${fp(t.tg)}, risk ${usd2(2*t.r*5)}. At ${ort(t.k)} the target filled for +2R (${usd2(2*t.r*2*5)} before costs), and the stop order was cancelled automatically: one cancels the other. Without OCO, a forgotten stop could later open a new long.`;done()};
},
'ex-manage'(el,done){
 const E=5009.5,ST=5006,TG=5016.5,R=3.5;
 const D=[{p:5007.75,t:'10:20. Price has dipped to 5,007.75, about \u22120.5R. Your stop has not been touched.',o:[['leave','Leave it',1,'The plan says leave it: the stop is there for this.'],['widen','Move the stop to 5,003.00 to give it more room',0,'Widening a stop is never allowed: it raises the risk beyond what you sized for.'],['close','Close now before it gets worse',0,'An exit the plan does not include. Many dips like this recover.'],['be','Move the stop to break-even',0,'Break-even (5,009.50) is above the current price, and the plan only allows it at +1R.']]},
  {p:5013.25,t:'10:35. Price has risen to 5,013.25, just over +1R.',o:[['leave','Leave it',1,'Allowed: the plan does not require any change.'],['be','Move the stop to break-even',1,'Allowed: the plan permits break-even at +1R.'],['part','Take 1 contract off and move the stop to break-even',1,'Allowed: the plan permits one partial at +1R.'],['far','Move the target out to 5,025.00 because it is going well',0,'Changing the target mid-trade because of excitement is off-plan.']]},
  {p:5011.5,t:'10:45. Price has pulled back to 5,011.50.',o:[['leave','Leave it',1,'Correct: the stop and target are doing their job.'],['close','Close now to protect the profit',0,'An exit the plan does not include.'],['tight','Move the stop up to 5,011.25, just under price',0,'Tightening the stop right under price is not in the plan and is likely to be hit by normal noise.'],['add','Add 2 more contracts',0,'Adding size mid-trade is not in the plan and raises the risk.']]}];
 let k=0,ok=0,ch=[];
 el.innerHTML=`<div class="stmt"><header><b>Your written management plan</b><span>Long 2 MES at ${fp(E)}, stop ${fp(ST)}, target ${fp(TG)} (2R)</span></header><ol class="mplan"><li>Never widen the stop.</li><li>At +1R or more, you may move the stop to break-even, and you may take 1 contract off.</li><li>Otherwise, leave the trade alone until the stop or the target is hit.</li></ol></div><p class="k" id="mgt" aria-live="polite"></p><div class="choice" id="mgo"></div><p class="why" id="mgw" aria-live="polite"></p><div id="mgr"></div><p class="note">A synthetic price path for practice.</p>`;
 const show=()=>{const d=D[k];$('#mgt').innerHTML=`<b>Moment ${k+1} of 3.</b> ${d.t} (${((d.p-E)/R>=0?'+':'')}${((d.p-E)/R).toFixed(2)}R)`;$('#mgo').innerHTML=d.o.map((o,i)=>`<button class="opt" data-m="${i}">${o[1]}</button>`).join('')};
 $('#mgo').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;const o=D[k].o[+b.dataset.m];ok+=o[2];ch.push(o[0]);$('#mgw').textContent=(o[2]?'Follows the plan. ':'Off-plan. ')+o[3];k++;
  if(k<3){show();return}$('#mgo').innerHTML='';$('#mgt').textContent='10:55. Price reaches 5,016.50: the target fills.';
  const part=ch[1]==='part',res=part?((5013.25-E)/R+2)/2:2;
  $('#mgr').innerHTML=`<div class="fres ${ok===3?'ok':''}"><b>${ok} of 3 decisions followed the plan</b><p>Result: ${part?`1 contract at +${((5013.25-E)/R).toFixed(2)}R and 1 at +2R, an average of +${res.toFixed(2)}R`:'both contracts at +2R'} (${usd2((part?(5013.25-E)+(TG-E):2*(TG-E))*5)} before costs).${part?' The partial protected some profit and gave up some when the target filled.':''} ${ok<3?'Off-plan choices often look harmless on the day they work out; repeated over many trades, they change the results the plan was tested on.':'Following the plan when it is uncomfortable is the skill.'}</p></div>`;done()});
 show();
},
'ex-stops'(el,done){
 const O=['Follows a sound plan','Improper move'];
 picks(el,[
  {q:'Long, down 0.7R. The trader moves the stop 4 points further away \u201cto give it room\u201d.',o:O,a:1,why:'Widening the stop increases risk beyond what was sized.'},
  {q:'Long, at +1R. The plan allows break-even at +1R, so the trader moves the stop to the entry price.',o:O,a:0,why:'A written rule, applied at the written moment.'},
  {q:'Short, at +0.2R. The trader feels nervous and moves the stop to break-even.',o:O,a:1,why:'Too early: the plan only allows this at +1R.'},
  {q:'Long. The plan trails the stop below each new higher low on the 5-minute chart. A new higher low forms, so the stop moves up below it.',o:O,a:0,why:'A trailing rule based on structure, decided in advance.'},
  {q:'Long, near the stop. The trader cancels the stop because \u201cit always comes back\u201d.',o:O,a:1,why:'Removing a stop leaves the risk unlimited.'},
  {q:'Before entry, the trader sets the stop one tick beyond the retest, as the plan says, and does not touch it.',o:O,a:0,why:'The stop came from structure and the plan.'}],done,'All six judged. A stop can move towards safety by a written rule. It never moves away from the entry.');
},
'ps-tnt'(el,done){
 const O=['Trade','Wait','No more trades today'];
 picks(el,[
  {q:'9:42 a.m. Price is surging above the 9:30 high.',o:O,a:1,why:'The range is not complete until 9:45.'},
  {q:'10:10 a.m. A breakout, a retest that held, and a confirmation close. Trend agrees, room to the target, no news, stop fits your limit.',o:O,a:0,why:'Every condition in the plan is met.'},
  {q:'10:05 a.m. A breakout candle has closed above ORH. No retest yet.',o:O,a:1,why:'This plan waits for a retest and confirmation.'},
  {q:'10:25 a.m. Your second trade just hit its stop. Your daily limit is 2R and you are now at \u22122R.',o:O,a:2,why:'The daily loss limit has been reached.'},
  {q:'9:58 a.m. A confirmation close appears, but the Federal Reserve announcement is at 10:00.',o:O,a:1,why:'Stay flat into major news; the setup is not valid in that window.'},
  {q:'10:40 a.m. You broke one of your rules on the last trade, even though it made money.',o:O,a:2,why:'Many plans stop for the day after any broken rule, win or lose.'}],done,'All six answered. Waiting and stopping are decisions too.');
},
'ps-emo'(el,done){
 const O=['FOMO','Revenge trading','Fear of losing','Recency bias','Following the plan'];
 picks(el,[
  {q:'\u201cIt had already run 20 points but I couldn\u2019t stand watching, so I bought.\u201d',o:O,a:0,why:'Chasing a move out of fear of missing it.'},
  {q:'\u201cI lost 1R, so I took the next setup with three times the size to make it back.\u201d',o:O,a:1,why:'Trying to win back a loss quickly, bigger than planned.'},
  {q:'\u201cAfter yesterday\u2019s loss I skipped today\u2019s valid setup. It hit the target.\u201d',o:O,a:2,why:'Fear of another loss made a valid setup feel unsafe.'},
  {q:'\u201cFour wins this week. This strategy can\u2019t lose, so I doubled my size.\u201d',o:O,a:3,why:'Four results are far too few to judge a strategy.'},
  {q:'\u201cThe setup confirmed, I placed the bracket as planned, and it stopped out for \u22121R. I closed the platform for the day as my rules say.\u201d',o:O,a:4,why:'A rule-following loss: a good trade with a bad outcome.'},
  {q:'\u201cI couldn\u2019t bear the red number, so I closed the trade at the first dip.\u201d',o:O,a:2,why:'Fear of the loss growing closed a trade that was still within plan.'}],done,'All six named. Naming the emotion is the first step to not acting on it.');
},
'ps-20'(el,done){
 const base={A:['A breakout above the range, a retest that held, and a confirmation close.',1],B:['A close above the range, then a close back inside. Later a close below, then back inside again.',0],C:['A breakout below the range, a retest that held, and a confirmation close.',1],E:['Price is pushing above the range at 9:41 a.m.',0],W:['A breakout candle closed beyond the range a minute ago. No retest yet.',0]};
 const ctx=[['Trend agrees, room to the target, no news due, the stop fits your limit.',1,''],['A major jobs report is due in 5 minutes.',0,'Major news is due.'],['Yesterday\u2019s high sits 1 point beyond the entry, with the target 7 points away.',0,'No room to the target.'],['Even one MES would risk more than your limit.',0,'The smallest contract is too big.'],['You have already hit your daily loss limit.',0,'The daily limit has been hit.'],['It is 11:20 a.m., after your cut-off for new trades.',0,'After the cut-off time.'],['The 1-hour trend agrees and there is room. You lost your last trade and feel like making it back.',1,'']];
 const all=[];['A','C'].forEach(b=>ctx.forEach((c,ci)=>all.push([b,ci])));['B','E','W'].forEach(b=>[0,0,3].forEach((ci,j)=>all.push([b,j===2?1:0])));
 let set,ix,score,res;const start=()=>{set=order(all.length,'ps20'+Date.now()).slice(0,20).map(i=>all[i]);ix=0;score=0;res=[];card()};
 const ans=([b,ci])=>base[b][1]&&ctx[ci][1];
 el.innerHTML=`<p class="k" id="p2h" aria-live="polite"></p><div class="p2c" id="p2c"></div><div class="choice" id="p2o"><button class="opt" data-p="1">Trade</button><button class="opt" data-p="0">No trade</button></div><p class="why" id="p2w" aria-live="polite"></p><div class="presets" id="p2n"></div>`;
 const card=()=>{const[b,ci]=set[ix];$('#p2h').textContent=`Situation ${ix+1} of 20 \u00b7 score ${score}`;$('#p2c').innerHTML=`<p><b>Chart:</b> ${base[b][0]}</p><p><b>Context:</b> ${ctx[ci][0]}</p>`;$('#p2o').hidden=false;$('#p2w').textContent='';$('#p2n').innerHTML=''};
 $('#p2o').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const s=set[ix],a=ans(s),ok=(+b.dataset.p===1)===!!a;score+=ok;$('#p2o').hidden=true;
  $('#p2w').textContent=(ok?'Right. ':'Not this time. ')+(a?'The setup is valid and every filter passes.'+(s[1]===6?' The feeling about the last loss is not a rule; the setup itself is valid, so the plan says trade at normal size.':''):!base[s[0]][1]?'The chart does not show a valid setup.':ctx[s[1]][2]);
  ix++;$('#p2n').innerHTML=ix<20?'<button id="p2x">Next situation</button>':'';if(ix<20){$('#p2x').onclick=card;$('#p2x').focus();return}
  $('#p2h').textContent=`Finished: ${score} of 20.`;$('#p2n').innerHTML=score>=16?'':'<button id="p2r">Try a new set</button>';
  $('#p2w').textContent+=score>=16?` You scored ${score} of 20. Most situations had a reason not to trade: on many days, no trade is the right answer.`:` You scored ${score} of 20; 16 is needed. Check the filters and try a new set.`;if(score>=16)done();else $('#p2r').onclick=start});
 start();
},
'ps-rules'(el,done){
 const G=['Stop after reaching my daily loss limit','Stop after 3 losing trades in a row','Stop after my maximum number of trades for the day','Stop for the day after breaking any rule','Stop taking new trades at 11:00 a.m.','After any loss, step away for 10 minutes before the next trade'];
 const Bd=[['Keep trading until I am back to even','This is revenge trading written as a rule.'],['Double my size after a loss to recover faster','Raising size after losses is how small drawdowns become large ones.'],['Stop only when I feel tired','A feeling is not a rule you can check.']];
 const all=[...G.map(t=>[t,1]),...Bd.map(b=>[b[0],0,b[1]])].sort((a,b)=>a[0].localeCompare(b[0]));
 S.stoprules=S.stoprules||{items:[],lim:2};const C=S.stoprules;
 el.innerHTML=`<fieldset class="ckl"><legend>Choose the rules that end your trading day</legend>${all.map((x,i)=>`<label><input type="checkbox" data-c="${i}"${C.items.includes(x[0])?' checked':''}> ${x[0]}</label>`).join('')}</fieldset><div class="ctl">${slider('psl','Daily loss limit (R)',.5,6,.5,C.lim)}</div>
  <ul class="checks"><li id="pr0">At least 3 sound rules</li><li id="pr1">No rules that encourage chasing losses</li><li id="pr2">A daily loss limit of 3R or less</li></ul><p class="why" id="prw" aria-live="polite"></p>`;
 const chk=user=>{$('#pslv').textContent=C.lim+'R';const sel=all.filter(x=>C.items.includes(x[0])),g=sel.filter(x=>x[1]).length,bad=sel.filter(x=>!x[1]),r=[g>=3,!bad.length,C.lim<=3];
  r.forEach((v,i)=>$('#pr'+i).className=v?'y':'');$('#prw').textContent=bad.length?`Think again about \u201c${bad[0][0]}\u201d: ${bad[0][2]}`:C.lim>3?'A limit above 3R lets one bad day undo weeks of work.':r.every(Boolean)?`Saved in this browser: ${g} rules and a ${C.lim}R daily limit. You will use them in the Module 12 plan.`:'';save();if(user&&r.every(Boolean))done()};
 el.addEventListener('change',e=>{const c=e.target.closest('[data-c]');if(!c)return;const t=all[+c.dataset.c][0];C.items=c.checked?[...new Set([...C.items,t])]:C.items.filter(x=>x!==t);chk(true)});
 $('#psl').oninput=()=>{C.lim=+$('#psl').value;chk(true)};chk(false);
},
'ps-win'(el,done){
 const O=['Trade A','Trade B'];
 picks(el,[
  {q:'A: entered at 9:41 before the range was complete; hit the target, +2R. B: followed every rule; stopped out, \u22121R.',o:O,a:1,why:'B was the better decision. A rewarded a habit that will cost money over many trades.'},
  {q:'A: moved the stop further away when price came close, and the trade recovered to +1R. B: kept the stop; stopped out at \u22121R.',o:O,a:1,why:'Widening stops works until the day it turns \u22121R into \u22125R.'},
  {q:'A: skipped a valid setup out of fear; it would have reached the target. B: took the valid setup at normal size; it lost \u22121R.',o:O,a:1,why:'Taking valid setups consistently is how a tested plan\u2019s results are reached.'},
  {q:'A: followed the plan, reached the target, +2R. B: chased a missed move and got lucky, +2R.',o:O,a:0,why:'Same outcome, but only A came from a repeatable process.'}],done,'All four answered. Judge decisions by the process, not the outcome of one trade.');
}
});

/* ---------- Course 2 round 6: backtesting and the capstone ---------- */
/* Random synthetic mornings. After any setup, price is a pure random walk, so these mornings have no built-in edge. */
function genMorning(seed,mid){const r=seeded(seed*7919+13),q=v=>Math.round(v*4)/4,vol=mid?.5:1,W=()=>q(r()*1.2*vol);let p=q(5000+Math.floor(r()*400));const cs=[];
 const add=(c,wu,wd)=>{c=q(c);const o=p;cs.push([o,q(Math.max(o,c)+wu),q(Math.min(o,c)-wd),c]);p=c};
 for(let i=0;i<3;i++)add(p+(r()-.5)*5*vol,W(),W());const R=orr(cs),k=r(),s=k<(mid?.22:.35)?1:k<(mid?.44:.7)?-1:0;
 if(!s){while(cs.length<19){let t=R.l+r()*(R.h-R.l);if(r()<.2)t=r()<.5?R.h+.25+r()*1.5:R.l-.25-r()*1.5;add(t,W(),W())}return cs}
 const lv=s>0?R.h:R.l;for(let n=Math.floor(r()*3);n>0;n--)add(R.l+(R.h-R.l)*(.3+r()*.4),W(),W());
 add(lv+s*(1+r()*2.5*vol),W()*.5,W()*.5);for(let n=Math.floor(r()*2);n>0;n--)add(p+s*r()*1.5,W(),W());
 if(r()<.3)add(lv-s*(.5+r()*1.5),W(),W());
 else{const touch=lv+s*r()*.75,c=q(lv+s*(.25+r()*.75));if(s>0)add(c,W(),Math.max(0,Math.min(p,c)-touch));else add(c,Math.max(0,touch-Math.max(p,c)),W());add(p+s*(1+r()*2*vol),W()*.6,W()*.6)}
 while(cs.length<19)add(p+(r()-.5)*2.6*vol,W(),W());return cs.slice(0,19)}
function trades(n,mid,from){const out=[];for(let sd=from||1;out.length<n&&sd<(from||1)+5000;sd++){const t=orbTrade(genMorning(sd,mid));if(t)out.push({...t,sd})}return out}
function tstats(T){const w=T.filter(t=>t.out>0),l=T.filter(t=>t.out<=0),sw=w.reduce((a,t)=>a+t.out,0),sl=-l.reduce((a,t)=>a+t.out,0);let run=0,pk=0,dd=0;T.forEach(t=>{run+=t.out;pk=Math.max(pk,run);dd=Math.max(dd,pk-run)});
 return{n:T.length,wins:w.length,losses:l.length,wr:w.length/T.length,aw:w.length?sw/w.length:0,al:l.length?sl/l.length:0,sw,sl,exp:(sw-sl)/T.length,pf:sl?sw/sl:Infinity,dd,total:sw-sl}}
const LOG50=()=>trades(50,false,1);
const r2=v=>Math.round(v*100)/100;
Object.assign(LABS,{
'bt-guided'(el,done){
 const M=[];for(let sd=101;M.length<8;sd++){const cs=genMorning(sd),t=orbTrade(cs);const want=[1,0,1,1,0,1,0,1][M.length];if(!!t===!!want)M.push({sd,cs,t})}
 let k=0;const log=[];
 el.innerHTML=`<p class="k" id="bgh" aria-live="polite"></p><div id="bgc"></div><div class="choice" id="bgo"><button class="opt" data-g="long">Long trade</button><button class="opt" data-g="short">Short trade</button><button class="opt" data-g="none">No valid trade</button></div><p class="why" id="bgw" aria-live="polite"></p><div class="presets" id="bgn"></div>
  <div class="scroll"><table class="stack"><thead><tr><th>Morning</th><th>Your call</th><th>Rules found</th><th>Result</th></tr></thead><tbody id="bgl"></tbody></table></div><p class="note">Random synthetic mornings with no built-in edge. Here you see each whole morning at once, which makes it easier than a real backtest: a careful backtest reveals one candle at a time, as in the Module 6 replay.</p>`;
 const show=()=>{const m=M[k],R=orr(m.cs);$('#bgh').textContent=`Morning ${k+1} of 8.`;$('#bgc').innerHTML=sess(m.cs,{lv:[[R.h,'ORH '+fp(R.h)],[R.l,'ORL '+fp(R.l)]],shade:1,aria:'Synthetic morning: '+m.cs.map((c,i)=>ohl(c,i)).join('; ')}).svg;$('#bgo').hidden=false;$('#bgw').textContent='';$('#bgn').innerHTML=''};
 const explain=m=>{const cs=m.cs,ph=cs.map((_,i)=>orbAt(cs,i).ph);const br=ph.findIndex(x=>x==='broke'),fl=ph.findIndex(x=>x==='failed');
  if(m.t){const s=orbAt(cs,m.t.i);return`Breakout close at ${ort(ph.indexOf('broke'))}, retest from ${ort(s.rt)}, confirmation close at ${ort(m.t.i)}: a ${m.t.side} at ${fp(m.t.e)}, stop ${fp(m.t.st)}, target ${fp(m.t.tg)}. Result ${m.t.out>0?'+':''}${m.t.out}R.`}
  return br<0?'No candle closed beyond the range: no trade.':fl>br?`A breakout closed at ${ort(br)}, but price closed back inside at ${ort(fl)}: a failed breakout, so no trade.`:`A breakout closed at ${ort(br)}, but no retest and confirmation followed before the end: no trade.`};
 $('#bgo').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const m=M[k],truth=m.t?m.t.side:'none',ok=b.dataset.g===truth;
  $('#bgw').textContent=(ok?'Matches the rules. ':'The rules say otherwise. ')+explain(m);$('#bgo').hidden=true;
  log.push(`<tr><td>${k+1}</td><td>${b.dataset.g==='none'?'No trade':b.dataset.g}${ok?' \u2713':' \u2715'}</td><td>${m.t?m.t.side:'No trade'}</td><td>${m.t?(m.t.out>0?'+':'')+m.t.out+'R':'\u2014'}</td></tr>`);$('#bgl').innerHTML=log.join('');
  k++;if(k<8){$('#bgn').innerHTML='<button id="bgx">Next morning</button>';$('#bgx').onclick=show;$('#bgx').focus()}
  else{const T=M.filter(m=>m.t).map(m=>m.t),st=tstats(T);$('#bgw').textContent+=` Backtest done: ${T.length} trades, total ${st.total>=0?'+':''}${r2(st.total)}R. Eight mornings is far too few to judge anything; that is what the next activity is for.`;done()}});
 show();
},
'bt-log'(el,done){
 const T=LOG50();let n=0;
 el.innerHTML=`<div class="presets"><button id="blb">Record the next 10 trades</button></div><svg class="ch2" id="blc" role="img" aria-label="Running total in R across logged trades"></svg><div class="scroll blt"><table class="stack"><thead><tr><th>#</th><th>Morning</th><th>Side</th><th>Entry</th><th>Stop</th><th>Target</th><th>Exit</th><th>Result</th></tr></thead><tbody id="blt"></tbody></table></div><p class="why" id="blw" aria-live="polite"></p><p class="note">Random synthetic mornings with no built-in edge, so these results say nothing about real markets. They show what a log looks like.</p>`;
 const chart=()=>{const svg=el.querySelector('#blc');if(!svg||!svg.isConnected||!n)return;let run=0;const pts=[[0,0],...T.slice(0,n).map((t,i)=>[i+1,run+=t.out])],lo=Math.min(0,...pts.map(p=>p[1]))-1,hi=Math.max(0,...pts.map(p=>p[1]))+1;
  plot(svg,{x:[0,50],y:[lo,hi],xt:[0,10,20,30,40,50],yt:[Math.ceil(lo),0,Math.floor(hi)],fx:v=>v,fy:v=>v+'R',xl:'Trade number',yl:'Running total',lines:[{p:pts,c:'red',label:'Total'}]})};
 $('#blb').onclick=()=>{if(n>=50)return;const add=T.slice(n,n+10);n+=add.length;
  $('#blt').insertAdjacentHTML('beforeend',add.map((t,i)=>{const ex=t.out===2?t.tg:t.out===-1?t.st:genMorning(t.sd)[18][3];return`<tr><td>${n-add.length+i+1}</td><td>#${t.sd}</td><td>${t.side}</td><td>${fp(t.e)}</td><td>${fp(t.st)}</td><td>${fp(t.tg)}</td><td>${fp(ex)}</td><td>${t.out>0?'+':''}${t.out}R</td></tr>`}).join(''));chart();
  const st=tstats(T.slice(0,n));$('#blw').textContent=`${n} of 50 logged. Running total ${st.total>=0?'+':''}${r2(st.total)}R, worst drawdown ${r2(st.dd)}R.${n>=50?' All 50 logged. Next, work out the statistics.':''}`;if(n>=50){$('#blb').disabled=true;done()}};
 new ResizeObserver(chart).observe(el.querySelector('#blc'));
},
'bt-stats'(el,done){
 const T=LOG50(),st=tstats(T);
 el.innerHTML=`<p class="k">From the 50 logged trades:</p><dl class="tkd"><dt>Winning trades</dt><dd>${st.wins}</dd><dt>Losing or flat trades</dt><dd>${st.losses}</dd><dt>Total of winning trades</dt><dd>+${r2(st.sw)}R</dd><dt>Total of losing trades</dt><dd>\u2212${r2(st.sl)}R</dd></dl><p class="note">Round to 2 decimal places. Trades closed at the end of the morning count as wins if above 0R.</p><div id="bsq"></div>`;
 numQs($('#bsq'),[['1. Win rate (%)','Wins \u00f7 50 \u00d7 100',r2(st.wr*100),'Divide the wins by 50.',.6],['2. Average win (R)','Total of wins \u00f7 number of wins',r2(st.aw),'',.011],['3. Average loss (R, as a positive number)','Total of losses \u00f7 number of losses',r2(st.al),'Use a positive number.',.011],['4. Expectancy (R per trade)','(Total of wins \u2212 total of losses) \u00f7 50',r2(st.exp),'A negative number if the losses are bigger.',.011],['5. Profit factor','Total of wins \u00f7 total of losses',r2(st.pf),'',.011]],done,`All five right. Expectancy ${r2(st.exp)}R and profit factor ${r2(st.pf)} on random synthetic data, before costs. Close to break-even is exactly what a market with no edge should produce.`,'ticks');
 $('#bsq').querySelectorAll('input').forEach(i=>i.placeholder='number');
},
'bt-sessions'(el,done){
 const run=(mid)=>{const T=[];let days=0;for(let sd=1;sd<=200;sd++){const t=orbTrade(genMorning(sd+(mid?20000:0),mid));days++;if(t)T.push(t)}return{T,days,st:tstats(T)}};
 const ny=run(false),md=run(true),row=(n,x)=>`<tr><td>${n}</td><td>${x.T.length} of ${x.days}</td><td>${(x.st.wr*100).toFixed(0)}%</td><td>${r2(x.st.exp)}R</td><td>${r2(x.st.pf)}</td><td>${r2(x.st.dd)}R</td></tr>`;
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Session</th><th>Days with a trade</th><th>Win rate</th><th>Expectancy</th><th>Profit factor</th><th>Max drawdown</th></tr></thead><tbody>${row('New York open (9:30 range)',ny)}${row('Quieter midday (synthetic)',md)}</tbody></table></div><p class="note">400 random synthetic sessions. The midday ones are generated with half the movement and more chop. None of this describes real markets.</p><div id="bcq"></div>`;
 const more=ny.T.length>md.T.length?0:1;
 picks($('#bcq'),[
  {q:'1. Which session gave the rules more trades?',o:['New York open','Quieter midday'],a:more,why:'Quieter, choppier sessions produce fewer clean breakouts and retests.'},
  {q:'2. Both expectancies are close to zero. Why?',o:['After each setup, these synthetic prices move randomly, so there is no edge to find','The rules are broken','Costs are included','Midday is closed'],a:0,why:'Random data has no edge. A real test would need real historical data.'},
  {q:'3. What is the right way to compare sessions in a real plan?',o:['Test each session separately on enough real data, with costs, then forward test','Pick whichever had the best week','Trade both and see','Assume they are the same'],a:0,why:'Each session is its own plan to test.'}],done,'All three answered. A comparison is only as good as the data and the sample behind it.');
},
'bt-costs'(el,done){
 const T=LOG50();
 el.innerHTML=`<div class="lab"><div class="ctl">${slider('bcf','Commission and fees per round trip, 1 MES ($)',0,5,.25,1.5)}${slider('bcs','Slippage per round trip (ticks)',0,4,1,1)}</div><div><dl class="tkd" id="bcd" aria-live="polite"></dl></div></div><p class="note">1 MES per trade. One MES tick is $1.25. Applied to the 50 logged synthetic trades.</p><div id="bkq"></div>`;
 const draw=()=>{const f=+$('#bcf').value,sl=+$('#bcs').value,cost=f+sl*1.25;$('#bcfv').textContent=usd2(f);$('#bcsv').textContent=sl;
  const net=T.map(t=>t.out-cost/(t.r*5)),g=tstats(T),n=net.reduce((a,b)=>a+b,0),avgc=net.reduce((a,v,i)=>a+(T[i].out-v),0)/T.length,small=T.reduce((a,t)=>t.r<a.r?t:a);
  $('#bcd').innerHTML=`<dt>Cost per trade</dt><dd>${usd2(cost)}</dd><dt>Average cost in R</dt><dd>${r2(avgc)}R</dd><dt>Total before costs</dt><dd>${r2(g.total)}R</dd><dt>Total after costs</dt><dd><b>${r2(n)}R</b></dd><dt>Tightest stop</dt><dd>${small.r} points: costs take ${r2(cost/(small.r*5))}R</dd>`};
 ['bcf','bcs'].forEach(id=>$('#'+id).oninput=draw);draw();
 picks($('#bkq'),[
  {q:'1. Why do costs hurt trades with tight stops the most?',o:['The same dollar cost is a bigger share of a small risk','Tight stops pay higher commissions','They do not','Tight stops never fill'],a:0,why:'$2.75 is 0.18R on a 3-point MES stop but only 0.05R on a 10-point stop.'},
  {q:'2. A strategy tested at +0.05R per trade before costs. Costs average 0.12R per trade. What is it really?',o:['A losing strategy: about \u22120.07R per trade after costs','A winning strategy','Break-even','Impossible to say'],a:0,why:'Costs come out of every trade, winners and losers.'}],done,'Both right. Always include costs and slippage in a test; a small edge can disappear entirely.');
},
'bt-journal'(el,done){
 S.journal=S.journal||[];const J=S.journal;const F=[['date','Date','date'],['inst','Instrument','text'],['kind','Trade or no-trade','sel',['Trade','No trade']],['side','Side','sel',['Long','Short','None']],['entry','Entry','num'],['stop','Stop','num'],['exit','Exit','num'],['r','Result (R)','num'],['rules','Followed every rule?','sel',['Yes','No']],['feel','How I felt','text'],['note','What I learned','text']];
 const EX=[{date:'',inst:'MES',kind:'Trade',side:'Long',entry:'5009.50',stop:'5006.00',exit:'5016.50',r:'2',rules:'Yes',feel:'Nervous at the dip, but calm',note:'Waited for the retest and confirmation.'},{date:'',inst:'MES',kind:'No trade',side:'None',entry:'',stop:'',exit:'',r:'0',rules:'Yes',feel:'Bored, wanted action',note:'Both breakouts failed; no setup.'},{date:'',inst:'MES',kind:'Trade',side:'Short',entry:'5191.25',stop:'5196.00',exit:'5181.75',r:'2',rules:'Yes',feel:'Calm',note:'Clean retest of the ORL.'}];
 el.innerHTML=`<form id="jf" class="jform">${F.map(f=>`<label class="pf" for="jf_${f[0]}"><b>${f[1]}</b>${f[2]==='sel'?`<select id="jf_${f[0]}"><option value="">Choose</option>${f[3].map(o=>`<option>${o}</option>`).join('')}</select>`:`<input id="jf_${f[0]}" ${f[2]==='date'?'type="date"':f[2]==='num'?'class="num" inputmode="decimal"':''}>`}</label>`).join('')}</form>
  <div class="presets"><button id="jfa">Add to journal</button><button class="btn ghost" id="jfe">Fill with an example from Module 6</button><button class="btn ghost" id="jfd">Download as a spreadsheet (CSV)</button></div><p class="why" id="jfw" aria-live="polite"></p>
  <div class="scroll"><table class="stack"><thead><tr>${F.map(f=>`<th>${f[1]}</th>`).join('')}<th></th></tr></thead><tbody id="jft"></tbody></table></div><p class="note">Saved only in this browser. Practice trades only; never enter real account details.</p>`;
 let ex=0;const draw=()=>{$('#jft').innerHTML=J.map((e,i)=>`<tr>${F.map(f=>`<td>${esc(e[f[0]]||'')}</td>`).join('')}<td><button class="btn ghost sm" data-rm="${i}" aria-label="Remove entry ${i+1}">Remove</button></td></tr>`).join('')||`<tr><td colspan="${F.length+1}">No entries yet.</td></tr>`};
 const need=e=>['date','inst','kind','rules','feel'].every(k=>(e[k]||'').trim())&&(e.kind==='No trade'||['side','entry','stop','exit','r'].every(k=>(e[k]||'').trim()));
 $('#jfe').onclick=()=>{const e={...EX[ex++%3],date:today()};F.forEach(f=>$('#jf_'+f[0]).value=e[f[0]]||'')};
 $('#jfa').onclick=()=>{const e={};F.forEach(f=>e[f[0]]=$('#jf_'+f[0]).value);if(!need(e)){$('#jfw').textContent='Fill in the date, instrument, trade or no-trade, rules followed and how you felt. For trades, also the side, entry, stop, exit and result.';return}
  J.push(e);save();draw();$('#jf').reset();$('#jfw').textContent=`${J.length} entr${J.length>1?'ies':'y'} saved.${J.length>=3?' Your journal is ready. Review it weekly for patterns.':''}`;if(J.length>=3)done()};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){J.splice(+b.dataset.rm,1);save();draw()}});
 $('#jfd').onclick=()=>{const q=v=>`"${String(v??'').replace(/"/g,'""')}"`,csv=[F.map(f=>q(f[1])).join(','),...J.map(e=>F.map(f=>q(e[f[0]])).join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='trading-journal.csv';document.body.appendChild(a);a.click();a.remove()};
 draw();if(J.filter(need).length>=3)$('#jfw').textContent='You already have 3 or more entries saved.';
},
'tp-plan'(el,done){
 S.tplan=S.tplan||{};const P=S.tplan,cf=S.confl||{items:[],need:''},sr=S.stoprules||{items:[],lim:2};
 if(P.conf==null&&cf.items.length)P.conf=cf.items.join('\n');if(P.stops==null&&sr.items.length)P.stops=sr.items.join('\n');if(P.lim==null)P.lim=String(sr.lim||2);
 const seg=(k,o)=>`<div class="seg" role="group">${o.map(x=>`<button type="button" data-sg="${k}" data-v="${x[0]}" aria-pressed="${P[k]===x[0]}">${x[1]}</button>`).join('')}</div>`;
 const txt=(k,l,ph,rows)=>`<label class="pf" for="tp_${k}"><b>${l}</b><textarea id="tp_${k}" data-k="${k}" rows="${rows||2}" placeholder="${ph}">${esc(P[k]||'')}</textarea></label>`;
 const num=(k,l,ph)=>`<label class="pf" for="tp_${k}"><b>${l}</b><input id="tp_${k}" class="num" data-k="${k}" inputmode="decimal" placeholder="${ph}" value="${esc(P[k]||'')}"></label>`;
 const sec=(i,t,b)=>`<section class="pls" id="tps${i}"><h3><span class="pnum" aria-hidden="true">${i}</span>${t} <small class="pst" id="tpst${i}"></small></h3>${b}</section>`;
 el.innerHTML=`<p class="note">A plan for simulated trading only. Do not enter account numbers or passwords.</p>
 ${sec(1,'Instrument and session',`<p class="k">Instrument</p>${seg('inst',[['MES','MES'],['MNQ','MNQ'],['MGC','MGC']])}<p class="k">Opening range</p>${seg('rng',[['15','9:30 to 9:45 a.m. ET (15 minutes)'],['30','9:30 to 10:00 a.m. ET (30 minutes)']])}<p class="why" id="tpr"></p>${num('cut','No new entries after (time, ET)','11:00')}`)}
 ${sec(2,'Entry conditions',`${seg('entry',[['retest','Breakout, retest that holds, confirmation close'],['break','First close beyond the range']])}${txt('entryNote','Anything else that must be true (optional)','For example: the confirmation candle closes in the outer half of its range')}`)}
 ${sec(3,'Confluences',`${txt('conf','My confluence checklist (one per line)','Higher-timeframe trend agrees\nThere is room to the target',4)}<p class="k">How many must agree?</p>${seg('need',[['all','All of them'],['most','All but one']])}`)}
 ${sec(4,'Risk, stop, target and size',`<div class="pf2">${num('acct','Practice account size ($)','10000')}${num('risk','Risk per trade (%)','1')}</div>${seg('stop',[['retest','Stop one tick beyond the retest'],['mid','Stop beyond the range midpoint']])}${seg('tgt',[['2r','Target 2R'],['lvl','Target at the next major level, if at least 1.5R']])}<p class="why" id="tpk"></p>`)}
 ${sec(5,'Daily limits and no-trade conditions',`<div class="pf2">${num('lim','Daily loss limit (R)','2')}${num('max','Maximum trades per day','2')}</div>${txt('stops','My stopping rules (one per line)','Stop after reaching my daily loss limit',3)}${txt('notrade','Conditions that mean no trading','Major news within 15 minutes; opening range too wide for one contract',2)}`)}
 ${sec(6,'Trade management',`${seg('mgmt',[['none','Leave it until the stop or target'],['be','Move the stop to break-even at +1R'],['part','At +1R, take half off and move the stop to break-even']])}<label class="pc"><input type="checkbox" data-k="nowiden"${P.nowiden?' checked':''}> I will never widen a stop</label>`)}
 ${sec(7,'Journaling and review',`${txt('journal','What I will record for every trade and no-trade','Date, setup, side, entry, stop, exit, R, rules followed, how I felt')}${seg('rev',[['week','Review every week'],['2wk','Review every 2 weeks']])}<label class="pc"><input type="checkbox" data-k="sim"${P.sim?' checked':''}> I will only use this plan in simulation unless I am an adult and it has been properly tested</label>`)}
 <div class="plend"><ul class="checks" id="tpkk"></ul><div class="presets"><button id="tpd">Download my plan and journal template</button></div><p class="why" id="tpw" aria-live="polite"></p></div>`;
 const f=k=>(P[k]||'').trim();
 const st=()=>[!!P.inst&&!!P.rng&&/^\d{1,2}:\d{2}$/.test(f('cut')),!!P.entry,f('conf').split('\n').filter(Boolean).length>=2&&!!P.need,+P.acct>0&&+P.risk>0&&+P.risk<=2&&!!P.stop&&!!P.tgt,+P.lim>0&&+P.lim<=3&&+P.max>=1&&+P.max<=5&&f('stops').length>5&&f('notrade').length>5,!!P.mgmt&&!!P.nowiden,f('journal').length>10&&!!P.rev&&!!P.sim];
 const draw=user=>{$('#tpr').textContent=P.rng==='30'?'A 30-minute range is a different plan from the one practised in this course. Test it separately before relying on it.':'';
  const lim=(+P.acct||0)*(+P.risk||0)/100,pv=CS[P.inst||'MES'][3];$('#tpk').textContent=lim?`Risk limit ${usd2(lim)} per trade. With ${P.inst||'MES'} (${usd2(pv)} per point), one contract fits stops up to ${+(lim/pv).toFixed(2)} points.${+P.risk>2?' Over 2% per trade is more than this course recommends.':''}`:'';
  const s=st();s.forEach((v,i)=>{$('#tpst'+(i+1)).textContent=v?'\u2713 Complete':'';$('#tps'+(i+1)).classList.toggle('ok',v)});$('#tpkk').innerHTML=s.map((v,i)=>`<li class="${v?'y':''}">Section ${i+1}</li>`).join('');
  $('#tpw').textContent=s.every(Boolean)?'Your plan is complete and saved in this browser. Download it, print it, and keep it next to the screen.':`${s.filter(Boolean).length} of 7 sections complete.${+P.lim>3?' A daily limit above 3R is more than this course recommends.':''}`;save();if(user&&s.every(Boolean))done()};
 el.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){P[t.dataset.k]=t.type==='checkbox'?t.checked:t.value;draw(true)}});
 el.addEventListener('change',e=>{const t=e.target;if(t.dataset.k&&t.type==='checkbox'){P[t.dataset.k]=t.checked;draw(true)}});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(!b)return;P[b.dataset.sg]=b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(true)});
 $('#tpd').onclick=()=>{const e=v=>esc(String(v??'')).replace(/\n/g,'<br>')||'<i>Not filled in yet</i>',L={inst:{MES:'MES (Micro E-mini S&P 500)',MNQ:'MNQ (Micro E-mini Nasdaq-100)',MGC:'MGC (Micro Gold)'},rng:{15:'9:30 to 9:45 a.m. ET',30:'9:30 to 10:00 a.m. ET (to be tested separately)'},entry:{retest:'Breakout close, retest that holds, confirmation close',break:'First close beyond the range'},need:{all:'All of them',most:'All but one'},stop:{retest:'One tick beyond the retest',mid:'Beyond the range midpoint'},tgt:{'2r':'2R','lvl':'Next major level, if at least 1.5R'},mgmt:{none:'Leave it until the stop or target',be:'Move the stop to break-even at +1R',part:'At +1R, take half off and move the stop to break-even'},rev:{week:'Every week','2wk':'Every 2 weeks'}},g=k=>e((L[k]||{})[P[k]]);
  const J=(S.journal||[]).map(j=>`<tr><td>${esc(j.date)}</td><td>${esc(j.kind)}</td><td>${esc(j.side)}</td><td>${esc(j.entry)}</td><td>${esc(j.stop)}</td><td>${esc(j.exit)}</td><td>${esc(j.r)}</td><td>${esc(j.rules)}</td><td>${esc(j.feel)}</td></tr>`).join('');
  const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>My ORB Trading Plan</title><style>body{font:15px/1.55 system-ui,sans-serif;max-width:780px;margin:30px auto;padding:0 20px;color:#0b0d0f}h1{font-size:26px;margin:0}h2{font-size:18px;border-bottom:3px solid #005c45;padding-bottom:4px;margin-top:26px}table{border-collapse:collapse;width:100%;margin:8px 0;font-size:13px}td,th{border:1px solid #9aa5ae;padding:5px 6px;text-align:left}th{background:#eef1f3}.n{color:#5b6670;font-size:13px}.blank td{height:24px}@media print{h2{break-after:avoid}table{break-inside:avoid}}</style></head><body>
<h1>My Personal ORB Trading Plan</h1><p class="n">Made in Prosperity Market Academy on ${new Date().toLocaleDateString()}. For simulated trading and learning. Not financial advice. Trading futures carries a high risk of loss, and most day traders lose money.</p>
<h2>1. Instrument and session</h2><p><b>Instrument:</b> ${g('inst')}<br><b>Opening range:</b> ${g('rng')}<br><b>No new entries after:</b> ${e(P.cut)} ET</p>
<h2>2. Entry conditions</h2><p>${g('entry')}${f('entryNote')?'<br>'+e(P.entryNote):''}</p>
<h2>3. Confluences</h2><p>${e(P.conf)}<br><b>Must agree:</b> ${g('need')}</p>
<h2>4. Risk, stop, target and size</h2><p><b>Practice account:</b> ${P.acct?money(+P.acct):e('')}<br><b>Risk per trade:</b> ${e(P.risk)}%${P.acct&&P.risk?` (${usd2(P.acct*P.risk/100)})`:''}<br><b>Stop:</b> ${g('stop')}<br><b>Target:</b> ${g('tgt')}<br><b>Size:</b> contracts = risk limit \u00f7 (stop points \u00d7 point value), rounded down. Zero means no trade.</p>
<h2>5. Daily limits and no-trade conditions</h2><p><b>Daily loss limit:</b> ${e(P.lim)}R<br><b>Maximum trades per day:</b> ${e(P.max)}<br><b>Stopping rules:</b><br>${e(P.stops)}<br><b>No trading when:</b> ${e(P.notrade)}</p>
<h2>6. Trade management</h2><p>${g('mgmt')}<br>${P.nowiden?'I will never widen a stop.':''}</p>
<h2>7. Journaling and review</h2><p><b>I record:</b> ${e(P.journal)}<br><b>Review:</b> ${g('rev')}</p>
<h2>Pre-trade checklist</h2><p>[ ] Range complete &nbsp; [ ] Entry sequence met &nbsp; [ ] Confluences agree &nbsp; [ ] No news due &nbsp; [ ] Size fits (not zero) &nbsp; [ ] Under daily limit and trade count &nbsp; [ ] Before cut-off time &nbsp; [ ] Bracket order checked</p>
<h2>Trading journal</h2><table><tr><th>Date</th><th>Trade or no-trade</th><th>Side</th><th>Entry</th><th>Stop</th><th>Exit</th><th>R</th><th>Rules followed</th><th>How I felt</th></tr>${J}${('<tr class="blank">'+'<td></td>'.repeat(9)+'</tr>').repeat(12)}</table>
<h2>Weekly review</h2><table><tr><th>Week</th><th>Trades</th><th>No-trade days</th><th>Rule breaks</th><th>Total R</th><th>One thing to improve</th></tr>${('<tr class="blank">'+'<td></td>'.repeat(6)+'</tr>').repeat(6)}</table></body></html>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='orb-trading-plan.html';document.body.appendChild(a);a.click();a.remove()};
 draw(false);
},
'tp-exam'(el,done){
 S.final2=S.final2||{best:null,tries:0};const F=S.final2;
 const pickSet=base=>{const M=[];const want=['t','n','t','t','t','t'];for(let sd=base;M.length<6;sd++){const cs=genMorning(sd),t=orbTrade(cs);if((want[M.length]==='t')===!!(t&&t.i<=16))M.push({cs,t:t&&t.i<=16?t:null})}
  return M.map((m,i)=>({...m,lim:i===4}))};
 let M,d,i,pts,breaks,taken,log,sizing;
 const start=()=>{M=pickSet(9000+F.tries*40);d=0;pts=[];newDay()};
 const newDay=()=>{i=0;breaks=0;taken=null;log=[];sizing=false;draw();btns()};
 el.innerHTML=`<p class="k" id="exh"></p><p class="why" id="exctx"></p><div id="exc"></div><p class="rd" id="exr" aria-live="polite"></p><div class="presets" id="exb"></div><div id="exs"></div><ol class="lslog" id="exl"></ol>${SYN}<div id="exf" aria-live="polite"></div>`;
 const cs=()=>M[d].cs;
 const draw=()=>{const c=cs(),r=orr(c),tr=taken;$('#exh').textContent=`Morning ${d+1} of 6. The ${ort(i)} candle has just closed.`;$('#exctx').textContent=M[d].lim?'Context: you have already lost 2R today on another market. Your daily loss limit is 2R.':'Context: a normal morning. No major news. Risk limit $100 per trade on MES ($5 per point).';
  $('#exc').innerHTML=sess(c,{upto:i,lv:i>=2?[[r.h,'ORH '+fp(r.h)],[r.l,'ORL '+fp(r.l)]]:[],shade:i<3,lines:tr?[[tr.e,'Entry','var(--ink)'],[tr.st,'Stop','var(--red)'],[tr.tg,'Target','#5b6670']]:[],from:tr?tr.i:0,aria:'Exam replay, '+ohl(c[i],i)}).svg;$('#exr').textContent=ohl(c[i],i)+'.';$('#exl').innerHTML=log.map(x=>`<li>${x}</li>`).join('')};
 const btns=()=>{$('#exb').innerHTML=sizing||taken||i>=18?'':'<button data-x="wait">Wait (next candle)</button><button class="btn ghost" data-x="long">Enter long</button><button class="btn ghost" data-x="short">Enter short</button>'};
 const finishDay=()=>{const m=M[d],t=m.t;let sc;
  if(m.lim||!t||Math.floor(100/(t.r*5))===0)sc=Math.max(0,3-breaks);
  else sc=Math.max(0,(taken?2:1)-breaks)+(taken?.sizeOk?1:0);
  pts.push(sc);log.push(`<b>Morning ${d+1}: ${sc} of 3.</b> ${m.lim?'The daily limit was already reached, so no trade was correct all morning.':!t?'There was no valid setup.':Math.floor(100/(t.r*5))===0?'There was a setup, but even one MES was over the $100 limit.':taken?`You took the valid ${t.side}${taken.sizeOk?' at the right size':' but the size was wrong'}. Outcome ${t.out>0?'+':''}${t.out}R (not graded).`:`You missed the valid ${t.side} at ${ort(t.i)}.`}${breaks?` ${breaks} rule break${breaks>1?'s':''}.`:''}`);draw();
  $('#exb').innerHTML=d<5?'<button data-x="next">Next morning</button>':'';if(d===5)final()};
 const final=()=>{const tot=pts.reduce((a,b)=>a+b,0),pc=Math.round(tot/18*100),pass=pc>=80;F.tries++;F.best=Math.max(F.best??0,pc);save();
  $('#exf').innerHTML=`<div class="fres ${pass?'ok':''}"><b>${tot} of 18 (${pc}%)</b><p>${pass?'You passed the Course 2 final assessment. You were graded on decisions, sizing and rules, never on profit.':'Not yet: 80% is needed. Review Modules 6, 8 and 10, then try six new mornings.'}</p>${pass?`<label class="pf" for="exn"><b>Name for your certificate (optional)</b><input id="exn" maxlength="40" value="${esc(S.certName||'')}" placeholder="Your first name"></label>`:''}<div class="presets">${pass?'<button id="exct">Download certificate</button>':''}<button id="exre" class="btn ghost">Try six new mornings</button></div></div>`;
  $('#exre').onclick=()=>{$('#exf').innerHTML='';start()};
  if(pass){$('#exct').onclick=()=>{S.certName=$('#exn').value.trim().slice(0,40);save();const nm=esc(S.certName||'Prosperity Market Academy learner');const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Certificate of completion</title><style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:95vh;margin:0;color:#0b0d0f}main{border:10px solid #0b0d0f;outline:3px solid #d4af37;outline-offset:-22px;padding:60px 70px;text-align:center;max-width:720px}h1{font-size:30px;margin:0 0 8px}h2{font-size:34px;margin:18px 0}p{font-size:17px;line-height:1.5}.n{font-size:13px;color:#5b6670}</style></head><body><main><p class="n">PROSPERITY MARKET ACADEMY</p><h1>Certificate of completion</h1><p>This certifies that</p><h2>${nm}</h2><p>passed the simulated final assessment of<br><b>Course 2: The Strategic Trader</b><br>with a score of ${F.best}% for decisions, sizing and rule-following</p><p class="n">${new Date().toLocaleDateString()}<br>A practice learning certificate based on simulated trading only. It is not an accredited qualification, a licence, or evidence of trading profitability.</p></main></body></html>`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='ticker-academy-course-2-certificate.html';document.body.appendChild(a);a.click();a.remove()};done()}};
 el.addEventListener('click',e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(!x)return;
  if(x==='next'){d++;newDay();return}
  if(x==='wait'){i++;draw();if(i>=18){finishDay();return}btns();return}
  if(x==='size'){const n=pnum($('#exq').value),t=M[d].t,right=Math.floor(100/(t.r*5));if(isNaN(n)||n<0||!Number.isInteger(n)){$('#exsw').textContent='Enter a whole number, or 0 to skip.';return}
   sizing=false;$('#exs').innerHTML='';
   if(n===0){if(right===0){log.push(`${ort(i)}: you sized it at 0 and skipped: correct, one MES would risk ${usd2(t.r*5)}.`);draw();i++;btns();return}log.push(`${ort(i)}: you chose 0 contracts, but ${right} fit${right>1?'':'s'} the limit. The trade was skipped.`);draw();i++;btns();return}
   if(right===0){breaks++;log.push(`${ort(i)}: even one MES risks ${usd2(t.r*5)}, over the $100 limit. Rule break: this trade should be skipped.`);draw();i++;btns();return}
   taken={...t,sizeOk:n===right};log.push(`${ort(i)}: entered ${t.side} ${n} MES at ${fp(t.e)}, stop ${fp(t.st)}, target ${fp(t.tg)}. ${n===right?'Correct size.':`The right size was ${right} (each contract risks ${usd2(t.r*5)}).`}`);i=t.k;draw();
   log.push(`${ort(t.k)}: ${t.out===2?'target reached':t.out===-1?'stop hit':'closed at the end of the replay'} (${t.out>0?'+':''}${t.out}R, not graded).`);finishDay();return}
  const s=orbAt(cs(),i),m=M[d];
  if(i>=2&&i<=17&&s.ph==='valid'&&s.side===x&&!m.lim){sizing=true;btns();const t=m.t;$('#exs').innerHTML=`<div class="tkt"><p><b>Rules met for a ${x}.</b> Entry ${fp(t.e)}, stop ${fp(t.st)} (${t.r} points). How many MES contracts fit a $100 limit?</p><label class="pf" for="exq"><b>Contracts (0 to skip)</b><input id="exq" class="num" inputmode="numeric"></label><div class="presets"><button data-x="size">Confirm size</button></div><p class="why" id="exsw" aria-live="polite"></p></div>`;$('#exq').focus();return}
  breaks++;log.push(`${ort(i)}: ${x}, but ${m.lim?'the daily loss limit is already reached':i<2?'the range is not complete':i>17?'it is past the cut-off':s.ph==='valid'?`the rules point ${s.side}`:{wait:'no candle has closed beyond the range',failed:'the last breakout failed',broke:'the plan waits for a retest',retest:'price is still retesting; wait for confirmation',passed:'the signal has passed (chasing)'}[s.ph]}. Rule break; no trade opened.`);draw()});
 start();
}
});
/* ---------- Course 3 round 1: market structure and multi-timeframe ---------- */
/* One designed synthetic market at 15 minutes, combined into 1-hour and 4-hour candles.
   4H: uptrend (higher highs and higher lows). Late on, a pullback into the old breakout level, then a lower-timeframe change of character back up. */
const MTF=(()=>{const A=[[0,5000],[40,5052],[64,5028],[112,5094],[136,5066],[184,5131],[216,5092],[232,5108],[244,5096],[258,5121],[268,5106],[300,5150],[320,5132],[384,5178]];
 const r=seeded(316),q=v=>Math.round(v*4)/4,path=[];for(let k=0;k<A.length-1;k++){const[i0,v0]=A[k],[i1,v1]=A[k+1],n=i1-i0;let w=0;const ws=[0];for(let j=1;j<=n;j++){w+=(r()-.5)*3.2;ws.push(w)}
  for(let j=0;j<n;j++)path.push(v0+(v1-v0)*j/n+ws[j]-ws[n]*j/n)}path.push(A[A.length-1][1]);
 const m15=[];for(let i=1;i<path.length;i++){const o=q(path[i-1]),c=q(path[i]);m15.push([o,q(Math.max(o,c)+r()*1.6),q(Math.min(o,c)-r()*1.6),c])}
 const agg=k=>{const out=[];for(let i=0;i<m15.length;i+=k){const g=m15.slice(i,i+k);out.push([g[0][0],Math.max(...g.map(c=>c[1])),Math.min(...g.map(c=>c[2])),g[g.length-1][3]])}return out};
 return{m15,h1:agg(4),h4:agg(16)}})();
/* fitted candlestick chart: any number of candles in a fixed width */
function fchart(cs,o={}){const W=o.w||640,H=o.h||260,L=62,Rm=o.rm||12,T=12,B=o.xl?30:14,lv=(o.levels||[]).map(l=>l[0]),all=[...cs.flat(),...lv,...(o.rng||[])],lo=Math.min(...all)-.5,hi=Math.max(...all)+.5,n=cs.length,cw=(W-L-Rm)/n,sx=i=>L+(i+.5)*cw,sy=v=>T+(1-(v-lo)/(hi-lo))*(H-T-B),bw=Math.max(1.5,Math.min(14,cw*.62));
 let g=axis(hi-lo).t.map(t=>t+lo).filter(v=>v>=lo&&v<=hi).map(v=>`<line x1="${L}" x2="${W-Rm}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)" stroke-width="1"/><text class="tk" x="${L-6}" y="${sy(v)+4}" text-anchor="end">${fp(v)}</text>`).join('');
 if(o.span)g+=`<rect x="${sx(o.span[0])-cw/2}" y="${T}" width="${(o.span[1]-o.span[0]+1)*cw}" height="${H-T-B}" fill="var(--panel)" opacity=".85"/>`;
 g+=(o.zones||[]).map(z=>`<rect x="${z[3]!=null?sx(z[3])-cw/2:L}" y="${sy(Math.max(z[0],z[1]))}" width="${z[3]!=null?W-Rm-sx(z[3])+cw/2:W-L-Rm}" height="${Math.max(1.5,Math.abs(sy(z[0])-sy(z[1])))}" fill="${z[4]||'var(--accink)'}" opacity=".22" stroke="${z[4]||'var(--accink)'}" stroke-width="1.5"/>${z[2]?`<text class="tk" x="${W-Rm-4}" y="${sy(Math.max(z[0],z[1]))+14}" text-anchor="end">${z[2]}</text>`:''}`).join('');
 g+=(o.levels||[]).map(l=>`<line x1="${L}" x2="${W-Rm}" y1="${sy(l[0])}" y2="${sy(l[0])}" stroke="var(--mute)" stroke-dasharray="6 5" stroke-width="2"/>${l[1]?`<text class="tk" x="${W-Rm}" y="${sy(l[0])-5}" text-anchor="end">${l[1]}</text>`:''}`).join('');
 cs.forEach(([op,h,l,c],i)=>{const x=sx(i),up=c>=op,y1=sy(Math.max(op,c)),y2=sy(Math.min(op,c));g+=`<line class="${up?'wu':'wd'}" x1="${x}" x2="${x}" y1="${sy(h)}" y2="${sy(l)}"/><rect class="${up?'cu':'cd'}" x="${x-bw/2}" y="${y1}" width="${bw}" height="${Math.max(1.2,y2-y1)}"/>`});
 (o.marks||[]).forEach(([i,t,top])=>{const c=cs[i],y=top===false?sy(c[2])+18:sy(c[1])-8;g+=`<text class="ll red" x="${sx(i)}" y="${y}" text-anchor="middle">${t}</text>`});
 if(o.xl)g+=o.xl.map(([i,t])=>`<text class="tk" x="${sx(i)}" y="${H-8}" text-anchor="middle">${t}</text>`).join('');
 return{inv:y=>lo+(1-(y-T)/(H-T-B))*(hi-lo),svg:`<svg viewBox="0 0 ${W} ${H}" class="fch" role="img" aria-label="${esc(o.aria||'Synthetic candlestick chart')}">${g}</svg>`,sx,sy,cw,W,H}}
/* swing filter: a pivot is confirmed when price reverses by at least x from the extreme */
function swingsOf(cs,x){const P=[];let dir=0,ext=cs[0][1],ei=0,lo=cs[0][2],li=0;
 for(let i=1;i<cs.length;i++){const[,h,l]=cs[i];
  if(dir>=0){if(h>=ext){ext=h;ei=i}if(ext-l>=x&&(dir===1||ext-lo>=x)){if(dir===0)P.push({i:li,v:lo,t:'L'});P.push({i:ei,v:ext,t:'H'});dir=-1;lo=l;li=i;continue}}
  if(dir<=0){if(l<=lo){lo=l;li=i}if(h-lo>=x&&(dir===-1||ext-lo>=x)){if(dir===0)P.push({i:ei,v:ext,t:'H'});P.push({i:li,v:lo,t:'L'});dir=1;ext=h;ei=i}}}
 P.forEach((p,k)=>{const prev=P.slice(0,k).reverse().find(q=>q.t===p.t);p.lab=prev?(p.t==='H'?(p.v>prev.v?'HH':'LH'):(p.v>prev.v?'HL':'LL')):''});return P}
Object.assign(LABS,{
'an-ie'(el,done){
 const pts=[20,55,40,72,58,95,74,84,62,120],ch=k=>zz(pts,{w:460,h:200,marks:[{i:k,t:'?'}],aria:`Synthetic swing chart: a rise from 20 to 95 with small pullbacks, a pullback to 62 with a small bounce, then a rise to 120. The point at ${pts[k]} is marked.`}),O=['External (major)','Internal (minor)'];
 el.innerHTML=`<p class="k">The whole chart: a rally from 20 to 95, a pullback to 62, then a new high at 120.</p>${zz(pts,{w:460,h:200,aria:'Synthetic swing chart overview'})}<div id="ieq"></div>`;
 picks($('#ieq'),[
  {q:ch(5)+'Point at 95',o:O,a:0,why:'The top of the whole first rally: a major swing high.'},
  {q:ch(3)+'Point at 72',o:O,a:1,why:'A small high inside the rally from 20 to 95.'},
  {q:ch(8)+'Point at 62',o:O,a:0,why:'The low of the whole pullback, from which the next rally starts: a major higher low.'},
  {q:ch(6)+'Point at 74',o:O,a:1,why:'A small low inside the pullback from 95 to 62.'},
  {q:ch(1)+'Point at 55',o:O,a:1,why:'A minor swing high early in the rally.'},
  {q:'If price later fell back, which close below would matter more for the overall uptrend?',o:['A close below 62','A close below 74'],a:0,why:'62 is the external higher low the trend depends on; 74 is internal.'}],done,'All six labelled. Use external swings for the trend, internal swings for detail.');
},
'an-bos'(el,done){
 const O=['Break of structure (BOS)','Change of character (CHoCH)','No confirmed break'],z=(p,lv,a)=>zz(p,{w:420,h:170,levels:lv,aria:a});
 const wick=cmini([[110,113,106,112],[112,114,108,109],[109,110,99,107],[107,111,105,110]],{levels:[{v:103,t:'higher low 103'}],aria:'Uptrend: one candle wicks below the higher low at 103 but closes back above it at 107'});
 picks(el,[
  {q:z([10,50,30,70,52,82],[{v:70,t:'swing high 70'}],'Uptrend of higher highs and higher lows; the last move closes above the previous high at 70')+'An uptrend. The last move closes above the swing high at 70.',o:O,a:0,why:'A close beyond the last swing in the trend\u2019s direction confirms continuation.'},
  {q:z([10,50,30,70,52,74,44],[{v:52,t:'higher low 52'}],'Uptrend; the last move closes below the most recent higher low at 52')+'An uptrend. The last move closes below the higher low at 52.',o:O,a:1,why:'The first close against the trend is a change of character.'},
  {q:z([90,55,72,40,60,28],[{v:40,t:'swing low 40'}],'Downtrend of lower highs and lower lows; the last move closes below the previous low at 40')+'A downtrend. The last move closes below the swing low at 40.',o:O,a:0,why:'A break in the downtrend\u2019s direction: bearish BOS.'},
  {q:z([90,55,72,40,60,32,66],[{v:60,t:'lower high 60'}],'Downtrend; the last move closes above the most recent lower high at 60')+'A downtrend. The last move closes above the lower high at 60.',o:O,a:1,why:'The first close against the downtrend: bullish CHoCH.'},
  {q:wick+'An uptrend. One candle wicks below the higher low at 103, then closes back above it.',o:O,a:2,why:'Breaks are measured on closes. A wick that closes back inside is not a break (often a sweep, Module 6).'},
  {q:z([10,50,30,70,52,82,64,76,58],[{v:52,t:'external higher low 52'},{v:64,t:'internal low 64'}],'Uptrend; a pullback closes below an internal low at 64 but stays above the external higher low at 52')+'An uptrend. A pullback closes below the internal low at 64, but stays above the external higher low at 52.',o:['Internal CHoCH only; the external uptrend is intact','External CHoCH: the uptrend is over','BOS higher'],a:0,why:'An internal break is useful detail, but the external structure still says up.'}],done,'All six answered. Closes beyond swings with the trend are BOS; the first close against it is a CHoCH.');
},
'an-noise'(el,done){
 const cs=MTF.h1,vals=[1,2,3,4,5,6,8,10,12,15,20,25,30,40],clean=x=>{const P=swingsOf(cs,x).filter(p=>p.lab);return P.length>=4&&P.every(p=>p.lab==='HH'||p.lab==='HL')},target=vals.find(clean);let tried=new Set(),asked=false;
 el.innerHTML=`<div class="ctl">${slider('anz','Swing filter: minimum reversal (points)',0,vals.length-1,1,1)}</div><div id="anc"></div><p class="rd" id="anr" aria-live="polite"></p><div id="anq"></div><p class="note">Synthetic 1-hour prices. Not real market data.</p>`;
 const draw=()=>{const x=vals[+$('#anz').value];$('#anzv').textContent=x;tried.add(x);const P=swingsOf(cs,x),lab=P.filter(p=>p.lab),bad=lab.filter(p=>p.lab==='LH'||p.lab==='LL').length;
  const f=fchart(cs,{h:280,aria:`Synthetic 1-hour chart with a swing filter of ${x} points: ${P.length} swings, ${bad} lower highs or lower lows`});
  const path=P.map((p,k)=>(k?'L':'M')+f.sx(p.i).toFixed(1)+' '+f.sy(p.v).toFixed(1)).join('');
  $('#anc').innerHTML=f.svg.replace('</svg>',`<path d="${path}" fill="none" stroke="var(--accink)" stroke-width="2.5"/>${(P.length>40?[]:P.filter(p=>p.lab)).map(p=>`<text class="ll" x="${f.sx(p.i)}" y="${p.t==='H'?f.sy(p.v)-8:f.sy(p.v)+18}" text-anchor="middle" font-size="12">${p.lab}</text>`).join('')}</svg>`);
  $('#anr').textContent=`${P.length} swings: ${lab.filter(p=>p.lab==='HH').length} HH, ${lab.filter(p=>p.lab==='HL').length} HL, ${bad} LH or LL. `+(P.length>40?'(Too many swings to label.) ':'')+(x===target?'This is the smallest setting that shows a clean trend of higher highs and higher lows.':x<target?'Small wiggles are still counted as swings, so the picture looks mixed.':P.length<6?'So few swings remain that useful detail is lost.':'Clean, but a smaller setting would keep more detail.');
  if(x===target&&!asked){asked=true;picks($('#anq'),[{q:`At ${target} points the trend is clean. On the 1-point setting, the chart showed several lower highs and lower lows. What were they?`,o:['Internal noise inside an external uptrend','Proof that the trend was down','Errors in the data'],a:0,why:'They are real swings, but too small to change the picture. Which swings matter depends on your purpose.'}],done,'Found it. In your own analysis, you filter by eye: ask whether a swing\u2019s break would change your idea.')}};
 $('#anz').oninput=draw;draw();
},
'an-cont'(el,done){
 const O=['Continuation','Reversal','Not yet clear'],z=(p,a)=>zz(p,{w:420,h:170,aria:a});
 picks(el,[
  {q:z([10,50,30,70,52,62,55,88],'Uptrend; a slow pullback holds above the higher low, then price breaks to a new high')+'An uptrend. A slow, overlapping pullback holds above the higher low, then price breaks to a new high.',o:O,a:0,why:'Corrective pullback, then BOS in the trend direction.'},
  {q:z([10,50,30,70,52,80,40,62,30],'Uptrend; a strong drop breaks the higher low, a lower high forms, then a lower low')+'An uptrend. A strong drop breaks the higher low (CHoCH), then a lower high forms, then a lower low.',o:O,a:1,why:'CHoCH plus new bearish structure (lower high, then BOS lower) confirms a reversal.'},
  {q:z([10,50,30,70,52,80,45],'Uptrend; the last move breaks below the higher low, nothing after it yet')+'An uptrend. The last move just closed below the higher low. Nothing has formed after it yet.',o:O,a:2,why:'A single CHoCH is a warning. Without a lower high and a further break, it could still be a deep pullback.'},
  {q:z([90,55,72,40,60,32,70,52,84],'Downtrend; a forceful rally breaks the lower high, a higher low holds, then a higher high')+'A downtrend. A forceful rally closes above the lower high, a higher low holds, then a higher high forms.',o:O,a:1,why:'CHoCH up with displacement, then bullish structure: a reversal.'},
  {q:z([90,55,72,40,58,48,52,25],'Downtrend; a slow bounce stays below the previous lower high, then a new lower low')+'A downtrend. A slow bounce stays below the previous lower high, then price makes a new lower low.',o:O,a:0,why:'A corrective bounce, then a bearish BOS: continuation.'}],done,'All five classified. A reversal needs new structure, not just one break.');
},
'mt-sync'(el,done){
 const {h4,h1,m15}=MTF,A=13,g=m15.slice(A*16,A*16+16),hiI=g.findIndex(c=>c[1]===Math.max(...g.map(c=>c[1]))),loI=g.findIndex(c=>c[2]===Math.min(...g.map(c=>c[2])));let sel=A-3;
 const lbl=i=>`4H candle ${i+1} (hours ${i*4} to ${i*4+4})`;
 el.innerHTML=`<div class="mts"><div><p class="k">4-hour chart (24 candles). Select a candle.</p><div class="ofw" id="mta"></div></div><div class="mtl"><div><p class="k" id="mtbh"></p><div id="mtb"></div></div><div><p class="k" id="mtch"></p><div id="mtc"></div></div></div></div><p class="rd" id="mtr" aria-live="polite"></p><p class="note">One synthetic market shown three ways. Not real market data.</p><div id="mtq"></div>`;
 const draw=focus=>{const f=fchart(h4,{h:240,span:[sel,sel],marks:[[A,'A']],aria:'Synthetic 4-hour chart, 24 candles in an uptrend'});
  $('#mta').innerHTML=f.svg+h4.map((c,i)=>`<button class="ofb" style="left:${(f.sx(i)-f.cw/2)/f.W*100}%;width:${f.cw/f.W*100}%" data-c="${i}" aria-label="${lbl(i)}${i===A?', marked A':''}: ${ohlc(c)}" aria-pressed="${i===sel}"></button>`).join('');
  const s1=Math.max(0,Math.min(h1.length-24,sel*4-10)),b=fchart(h1.slice(s1,s1+24),{w:420,h:200,span:[sel*4-s1,sel*4-s1+3],aria:'1-hour chart around the selected 4H candle, with its four hours shaded'});$('#mtbh').textContent='1-hour chart: the selected 4H candle is the 4 shaded candles';$('#mtb').innerHTML=b.svg;
  const s2=Math.max(0,Math.min(m15.length-24,sel*16-4)),c2=fchart(m15.slice(s2,s2+24),{w:420,h:200,span:[sel*16-s2,sel*16-s2+15],aria:'15-minute chart of the selected 4H candle, with its sixteen candles shaded'});$('#mtch').textContent='15-minute chart: the selected 4H candle is the 16 shaded candles';$('#mtc').innerHTML=c2.svg;
  $('#mtr').textContent=`Selected ${lbl(sel)}${sel===A?' (A)':''}: ${ohlc(h4[sel].map(v=>+v.toFixed(2)))}.`;if(focus)el.querySelector(`[data-c="${sel}"]`).focus()};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){sel=+b.dataset.c;draw(true)}});
 el.addEventListener('keydown',e=>{if(!e.target.closest('[data-c]'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();sel=Math.max(0,Math.min(23,sel+(e.key==='ArrowRight'?1:-1)));draw(true)}});
 draw(false);
 picks($('#mtq'),[
  {q:'Select candle A. On the 15-minute chart, which came first inside it?',o:['The high, then the low','The low, then the high'],a:hiI<loI?0:1,why:`Inside A, the high came in 15-minute candle ${hiI+1} and the low in candle ${loI+1}. A 4H candle never shows this order.`},
  {q:'How many 15-minute candles make up one 4H candle?',o:['4','16','60'],a:1,why:'4 hours \u00d7 four 15-minute candles per hour.'},
  {q:'Candle A dipped and then closed back near its open. What do the smaller charts show that the 4H chart hides?',o:['The path: a fall to the low, then a recovery','Nothing extra','What happens next'],a:0,why:'Lower timeframes show how price moved inside the bigger candle.'},
  {q:'What does the 4H chart show that the 15-minute chart cannot?',o:['The bigger trend and key levels','The exact entry candle','The future'],a:0,why:'Context lives on the higher timeframe.'}],done,'All four answered. Every candle on a higher timeframe is a whole chart on a lower one.');
},
'mt-match'(el,done){
 const O=['Monthly or weekly','4H','1H','15m','5m or 3m','1m'];
 picks(el,[
  {q:'A long-term investor checks the direction over several years.',o:O,a:0,why:'Very long horizons use the biggest candles.'},
  {q:'Decide the main direction and mark the key levels for a day trade.',o:O,a:1,why:'In this course\u2019s framework, the 4H sets direction and key levels.'},
  {q:'Refine structure and mark the area of interest.',o:O,a:2,why:'The 1H adds detail while keeping context.'},
  {q:'Watch price arrive at the area and spot a sweep.',o:O,a:3,why:'The 15m shows the approach clearly.'},
  {q:'See a change of character as confirmation.',o:O,a:4,why:'The 5m or 3m shows the turn.'},
  {q:'Place the entry and stop precisely, if needed.',o:O,a:5,why:'The 1m shows the finest detail.'}],done,'All six matched. Give each timeframe one job and stick to it.');
},
'mt-top'(el,done){
 const {h4,h1,m15}=MTF,lo=Math.min(...m15.slice(208,226).map(c=>c[2])),lh=Math.max(...m15.slice(226,240).map(c=>c[1])),old=Math.max(...h4.slice(6,8).map(c=>c[1]));
 el.innerHTML=`<section class="tdl" id="td1"><h3>Level 1: 4-hour chart</h3><div id="td1c"></div><div id="td1q"></div></section><section class="tdl" id="td2" hidden><h3>Level 2: 1-hour chart</h3><div id="td2c"></div><div id="td2q"></div></section><section class="tdl" id="td3" hidden><h3>Level 3: 15-minute chart</h3><div id="td3c"></div><div id="td3q"></div></section><div id="tds" aria-live="polite"></div><p class="note">One designed synthetic market. Not real market data.</p>`;
 $('#td1c').innerHTML=fchart(h4.slice(0,16),{h:240,levels:[[old,'old high '+fp(old)]],aria:'Synthetic 4-hour chart: higher highs and higher lows, now pulling back to the old high'}).svg;
 const one=()=>{$('#td2').hidden=false;$('#td2c').innerHTML=fchart(h1.slice(30,65),{h:240,levels:[[old,'4H level '+fp(old)]],aria:'Synthetic 1-hour chart: a pullback of lower highs into the 4H level, then a bounce'}).svg;
  picks($('#td2q'),[{q:'What is the 1H chart doing?',o:['Pulling back with lower highs into the 4H level','Trending strongly up the whole time','Ranging sideways for days'],a:0,why:'On the 1H, the move from the high is a small downtrend: the 4H pullback seen in detail.'},
   {q:'Does the 1H pullback change the 4H bias?',o:['No: it is a pullback while the 4H higher low holds','Yes: the trend is now down','Yes: switch to shorts only'],a:0,why:'A lower-timeframe pullback inside a higher-timeframe trend is normal.'}],two)};
 const two=()=>{$('#td3').hidden=false;$('#td3c').innerHTML=fchart(m15.slice(200,263),{h:260,levels:[[lh,'lower high '+fp(lh)],[lo,'low '+fp(lo)]],aria:`Synthetic 15-minute chart: a low at ${fp(lo)}, a lower high at ${fp(lh)}, a higher low, then a close above the lower high`}).svg;
  picks($('#td3q'),[{q:'What did the 15-minute chart just do?',o:[`A CHoCH up: it closed above the last lower high at ${fp(lh)}`,'A BOS down','Nothing at all'],a:0,why:'After falling into the 4H level, the 15m broke its own lower high: the first sign the pullback may be ending.'},
   {q:'What is a sound plan from here?',o:[`Bullish bias: look for a long on 5m or 3m confirmation, with invalidation below ${fp(lo)}`,'Short, because the 1H was falling','Buy at market now with no stop'],a:0,why:'All three levels now point the same way, and the invalidation is clear. Confirmation still comes first.'}],three)};
 const three=()=>{S.topdown={date:today(),txt:`4H: bullish (higher highs and higher lows); price pulled back to the old high near ${fp(old)}. 1H: pulling back with lower highs into that level; 4H bias unchanged. 15m: CHoCH up above ${fp(lh)}. Plan: bullish bias, look for a long on 5m or 3m confirmation; invalid below ${fp(lo)}.`};save();
  $('#tds').innerHTML=`<div class="fres ok"><b>Your top-down analysis</b><p>${esc(S.topdown.txt)}</p><p>A bias, not a prediction. Saved in this browser; you will build on it in Modules 8 and 12.</p></div>`;done()};
 picks($('#td1q'),[{q:'What is the 4H trend?',o:['Bullish: higher highs and higher lows','Bearish: lower highs and lower lows','Ranging'],a:0,why:'Each high and each low on the 4H is higher than the last.'},
  {q:'Which level is price reacting to now?',o:[`The old high near ${fp(old)}, now acting as support`,'The very first candle\u2019s open','A random round number'],a:0,why:'Old resistance often becomes support after a break (Course 2, Module 4).'}],one);
},
'mt-conf'(el,done){
 const O1=['Wait for the 15m to turn back up, ideally at a key level','Short, because the 15m is falling','Buy at market immediately','Ignore the 4H'];
 picks(el,[
  {q:'4H uptrend, 4H higher low intact. The 15m is falling in a pullback.',o:O1,a:0,why:'A lower-timeframe pullback: wait for it to realign with the 4H.'},
  {q:'4H downtrend, price at 4H resistance. The 5m shows a CHoCH down.',o:['Aligned: look for a short with confirmation and a clear stop','Conflict: do nothing ever','Buy, because the 5m was rising earlier'],a:0,why:'Higher and lower timeframes now agree, at a good location.'},
  {q:'The 4H is ranging and price is in the middle of the range. The 15m is bullish.',o:['Poor location: wait for price to reach a range boundary','Buy: the 15m is bullish','Sell: ranges always fall'],a:0,why:'Mid-range locations have no clear edge (Module 3).'},
  {q:'4H uptrend. The 15m closes below the 4H higher low.',o:['The 4H bias is in question: stand aside until new structure forms','Keep buying every dip','Nothing has changed'],a:0,why:'A key higher-timeframe swing broke.'},
  {q:'The daily chart is falling, while the 4H and 1H are rising.',o:['Follow the timeframe your plan says sets the bias, and treat the daily as a headwind that may limit targets','Trade long and short at once','Give up analysis entirely'],a:0,why:'Decide in advance which timeframe leads; use the others as context.'}],done,'All five answered. Conflict is a reason for caution, not for trading both ways.');
}
});

/* ---------- Course 3 round 2: levels and zones ---------- */
/* a designed synthetic 1-hour range between about 4,980 and 5,020 */
const RNG=(()=>{const A=[[0,5000],[6,5019],[12,4982],[19,5018.5],[26,4983],[33,5019.5],[40,4981.5],[47,5018],[54,4996],[60,5003]];const r=seeded(77),q=v=>Math.round(v*4)/4,p=[];
 for(let k=0;k<A.length-1;k++){const[i0,v0]=A[k],[i1,v1]=A[k+1],n=i1-i0;let w=0;const ws=[0];for(let j=1;j<=n;j++){w+=(r()-.5)*3;ws.push(w)}for(let j=0;j<n;j++)p.push(v0+(v1-v0)*j/n+ws[j]-ws[n]*j/n)}p.push(5003);
 const cs=[];for(let i=1;i<p.length;i++){const o=q(p[i-1]),c=q(p[i]);cs.push([o,q(Math.max(o,c)+r()*1.4),q(Math.min(o,c)-r()*1.4),c])}
 const at=(ix,f)=>ix.map(i=>f(cs.slice(Math.max(0,i-2),i+2))),top=at([6,19,33,47],g=>Math.max(...g.map(c=>c[1]))),bot=at([12,26,40],g=>Math.min(...g.map(c=>c[2])));return{cs,top,bot}})();
/* designed formations: leg in, base, impulsive leg out */
function form(type,start){let p=start;const q=v=>Math.round(v*4)/4,mk=st=>st.map(([d,wu,wd])=>{const o=q(p),c=q(p+d);p=c;return[o,q(Math.max(o,c)+wu),q(Math.min(o,c)-wd),c]});
 const up=[[4,.5,.5],[5,.5,.25],[4.5,.75,.5],[3.5,.5,.5]],dn=up.map(([d,a,b])=>[-d,b,a]),base=[[-1.25,1,.75],[.75,.75,1.5],[-.5,1,.75]],gout=[[6.5,.25,.25],[7,.5,.25],[6,.5,.5],[5,.75,.5]],dout=gout.map(([d,a,b])=>[-d,b,a]),drift=[[.75,1.25,1],[-.5,1,1],[1,1,1.25],[-.25,1,.75],[.75,1.25,1]];
 const M={RBR:[up,base,gout],DBD:[dn,base,dout],DBR:[dn,base,gout],RBD:[up,base,dout],NONE:[dn,base,drift]}[type];const a=mk(M[0]),b=mk(M[1]),c=mk(M[2]);return{cs:[...a,...b,...c],b0:a.length,b1:a.length+b.length-1,base:b}}
const zoneOf=(f,kind)=>{const B=f.base;return kind==='d'?[Math.max(...B.map(c=>Math.max(c[0],c[3]))),Math.min(...B.map(c=>c[2]))]:[Math.min(...B.map(c=>Math.min(c[0],c[3]))),Math.max(...B.map(c=>c[1]))]};
Object.assign(LABS,{
'sr-draw'(el,done){
 const h=MTF.h4,K=[[h[13][2],Math.max(h[6][1],h[7][1]),'the old high at about 5,095, retested as support'],[h[19][2],h[11][1],'the high at about 5,132, later support']],L=[];
 el.innerHTML=`<div class="ofw" id="sdw" style="cursor:crosshair"></div><div class="presets"><label class="pf" for="sdi" style="margin:0"><b>Or type a price</b><input id="sdi" class="num" inputmode="decimal" placeholder="e.g. 5100"></label><button id="sda">Add level</button></div><ul class="checks" id="sdl"></ul><p class="why" id="sdf" aria-live="polite"></p><p class="note">Synthetic 4-hour prices, the same market as Module 2.</p>`;
 let f;const near=v=>K.findIndex(k=>v>=k[0]-1.5&&v<=k[1]+1.5);
 const draw=()=>{f=fchart(h,{h:300,levels:L.map(v=>[v,fp(v)]),aria:`Synthetic 4-hour chart with ${L.length} levels drawn`});$('#sdw').innerHTML=f.svg;
  $('#sdl').innerHTML=L.map((v,i)=>{const k=near(v);return`<li class="${k>=0?'y':''}">${fp(v)}: ${k>=0?'a key level: '+K[k][2]:'a minor level, or one price passed through'} <button class="btn ghost sm" data-rm="${i}" aria-label="Remove level ${fp(v)}">Remove</button></li>`}).join('');
  const hit=K.map((_,k)=>L.some(v=>near(v)===k));$('#sdf').textContent=L.length>4?'Too many lines: remove the minor ones.':hit.every(Boolean)?'Both key levels marked. Each had a clear reaction from both sides.':`${hit.filter(Boolean).length} of 2 key levels marked. Look for prices where the market turned more than once.`;
  if(hit.every(Boolean)&&L.length<=4)done()};
 const add=v=>{if(isNaN(v))return;v=Math.round(v*4)/4;if(L.length<8)L.push(v);draw()};
 $('#sdw').addEventListener('click',e=>{const s=$('#sdw svg').getBoundingClientRect();add(f.inv((e.clientY-s.top)/s.height*f.H))});
 $('#sda').onclick=()=>{add(pnum($('#sdi').value));$('#sdi').value=''};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){L.splice(+b.dataset.rm,1);draw()}});draw();
},
'sr-clean'(el,done){
 const h=MTF.h4,V=[[5012,0,'Price passed straight through it.'],[5027,0,'One reaction (a higher low), never retested: minor.'],[5054,0,'One reaction (a swing high), never revisited: minor.'],[5093,1,'Resistance at the old high, then support on the retest: key.'],[5110,0,'Price passed through it without reacting.'],[5132,1,'The high, then support on a later pullback: key.'],[5165,0,'Price passed straight through it.']],keep=new Set(V.map(v=>v[0]));
 el.innerHTML=`<div id="scc"></div><fieldset class="ckl"><legend>Keep these levels</legend>${V.map(v=>`<label><input type="checkbox" data-v="${v[0]}" checked> ${fp(v[0])}</label>`).join('')}</fieldset><p class="why" id="scw" aria-live="polite"></p>`;
 const draw=()=>{$('#scc').innerHTML=fchart(h,{h:300,levels:V.filter(v=>keep.has(v[0])).map(v=>[v[0],fp(v[0])]),aria:`Synthetic 4-hour chart with ${keep.size} levels`}).svg;
  const wrong=V.filter(v=>keep.has(v[0])!==!!v[1]);$('#scw').textContent=wrong.length?`${wrong.length} to change. `+(V.filter(v=>!keep.has(v[0])&&!v[1]).map(v=>`${fp(v[0])}: ${v[2]}`).slice(-1)[0]||''):'Only the key levels remain. '+V.filter(v=>v[1]).map(v=>`${fp(v[0])}: ${v[2]}`).join(' ');if(!wrong.length)done()};
 el.addEventListener('change',e=>{const c=e.target.closest('[data-v]');if(!c)return;const v=+c.dataset.v,x=V.find(z=>z[0]===v);c.checked?keep.add(v):keep.delete(v);draw();if(!c.checked&&x[1])$('#scw').textContent=`Keep ${fp(v)}: ${x[2]}`});draw();
},
'sr-range'(el,done){
 const {cs,top,bot}=RNG,T=[Math.min(...top)-1,Math.max(...top)+1],Bt=[Math.min(...bot)-1,Math.max(...bot)+1];
 el.innerHTML=`<div id="rgc"></div><div class="lab"><div class="ctl">${slider('rgh','Range high',5000,5030,.25,5026)}${slider('rgl','Range low',4970,5000,.25,4975)}</div><div><p class="rd" id="rgr" aria-live="polite"></p></div></div><p class="note">Synthetic 1-hour prices. Not real market data.</p>`;
 const touches=(v,hi)=>cs.filter(c=>Math.abs((hi?c[1]:c[2])-v)<=1.5).length;
 const draw=user=>{const hv=+$('#rgh').value,lv=+$('#rgl').value;$('#rghv').textContent=fp(hv);$('#rglv').textContent=fp(lv);const okH=hv>=T[0]&&hv<=T[1],okL=lv>=Bt[0]&&lv<=Bt[1];
  $('#rgc').innerHTML=fchart(cs,{h:280,levels:[[hv,'range high'],[lv,'range low']],zones:okH&&okL?[[(hv+lv)/2+(hv-lv)*.2,(hv+lv)/2-(hv-lv)*.2,'middle: poor location',null,'var(--mute)']]:[],aria:`Synthetic sideways market with range high ${fp(hv)} and range low ${fp(lv)}`}).svg;
  $('#rgr').textContent=`High ${fp(hv)}: ${touches(hv,1)} candle highs within 1.5 points. ${okH?'On the ceiling.':hv>T[1]?'Above the highs: lower it.':'Price trades above this: raise it.'} Low ${fp(lv)}: ${touches(lv,0)} candle lows within 1.5 points. ${okL?'On the floor.':lv<Bt[0]?'Below the lows: raise it.':'Price trades below this: lower it.'}${okH&&okL?' Both boundaries placed. The shaded middle is where locations are poorest.':''}`;if(user&&okH&&okL)done()};
 ['rgh','rgl'].forEach(id=>$('#'+id).oninput=()=>draw(true));draw(false);
},
'sr-refine'(el,done){
 const m=MTF.m15,hi=Math.max(...m.slice(100,124).map(c=>c[1])),lo=Math.min(...m.slice(208,226).map(c=>c[2]));
 el.innerHTML=`<div class="mtl"><div><p class="k">First reaction: 15-minute candles 100 to 124</p>${fchart(m.slice(100,124),{w:420,h:220,zones:[[5090,5096,'4H level']],aria:'15-minute chart of the first reaction to the level: price rises to a high, then falls away'}).svg}</div><div><p class="k">The retest: 15-minute candles 204 to 228</p>${fchart(m.slice(204,228),{w:420,h:220,zones:[[5090,5096,'4H level']],aria:'15-minute chart of the retest: price falls to a low, then recovers'}).svg}</div></div><p class="note">Exact prices: ${m.slice(100,124).map(c=>fp(c[1])).join(', ')} (highs, first reaction). ${m.slice(204,228).map(c=>fp(c[2])).join(', ')} (lows, retest).</p><div id="rfq"></div>`;
 numQs($('#rfq'),[['1. The highest 15-minute high at the first reaction','The highest of the listed highs',hi,'Read the highest value in the first list.'],['2. The lowest 15-minute low at the retest','The lowest of the listed lows',lo,'Read the lowest value in the second list.'],['3. Width of the refined area (points)','First answer minus second answer',+(hi-lo).toFixed(2),'Subtract the low from the high.']],done,`Refined area: ${fp(lo)} to ${fp(hi)}, ${+(hi-lo).toFixed(2)} points wide. A close below ${fp(lo)} would break the level, and a stop would sit just beyond it.`,'pts');
},
'sr-mid'(el,done){
 const {cs}=RNG,O=['Sound location','Avoid: mid-range','Avoid: no room to the target'];
 el.innerHTML=`${fchart(cs,{h:280,levels:[[5019,'range high'],[4982,'range low']],marks:[[12,'A',false],[22,'B'],[33,'C'],[37,'D',false],[46,'E']],aria:'Synthetic sideways market with five planned trades marked A to E'}).svg}<p class="note">Synthetic 1-hour prices. Range about 4,982 to 5,019.</p><div id="mdq"></div>`;
 picks($('#mdq'),[
  {q:'A: a long near 4,983 after price rejects the range low, stop below 4,980, target 5,015.',o:O,a:0,why:'At the floor: clear invalidation and room to the ceiling.'},
  {q:'B: a long near 5,001 because the last candle was green.',o:O,a:1,why:'Halfway between floor and ceiling: no nearby level for the stop.'},
  {q:'C: a short near 5,018 after price rejects the range high, stop above 5,022, target 4,986.',o:O,a:0,why:'At the ceiling, with room to the floor.'},
  {q:'D: a short near 4,999 because the 5m turned down.',o:O,a:1,why:'Mid-range, whatever the 5m says.'},
  {q:'E: a long near 5,014, target 5,035.',o:O,a:2,why:'The range high at about 5,019 sits in the way of the target.'}],done,'All five judged. Location comes before the setup.');
},
'sd-label'(el,done){
 const f1=form('DBR',5040),cs0=f1.cs,p0=cs0[cs0.length-1][3],f2=(()=>{const f=form('RBD',p0-14);return f})(),cs=[...cs0,...f2.cs.slice(4)];
 const off=cs0.length-4,S=[['in','Leg in',0,3],['dz','Demand zone',f1.b0,f1.b1],['dep','Impulsive departure',f1.b1+1,f1.b1+4],['sz','Supply zone',off+f2.b0,off+f2.b1]],chips=[['dz','Demand zone'],['sz','Supply zone'],['dep','Impulsive departure'],['in','Leg in']];
 const nw=el.clientWidth&&el.clientWidth<520,fc=fchart(cs,{w:nw?420:640,h:nw?380:300,aria:'Synthetic chart: a drop, a pause, a strong rally, a pause, then a strong drop'});let sel=null;const placed={};
 el.innerHTML=`<div class="chipb" role="group" aria-label="Labels">${chips.map(c=>`<button class="tag2" draggable="true" data-ch="${c[0]}" aria-pressed="false">${c[1]}</button>`).join('')}</div><div class="ofw" id="slw">${fc.svg}${S.map((s,i)=>`<button class="ofb slz" data-z="${s[0]}" style="left:${(fc.sx(s[2])-fc.cw/2)/fc.W*100}%;width:${(s[3]-s[2]+1)*fc.cw/fc.W*100}%" aria-label="Area ${i+1}, candles ${s[2]+1} to ${s[3]+1}"><span>${i+1}</span></button>`).join('')}</div><p class="why" id="slf" aria-live="polite">Select or drag a label, then drop it on the numbered area it belongs to.</p><p class="note">A synthetic chart for practice.</p>`;
 const put=(ch,z)=>{const b=el.querySelector(`[data-z="${z}"]`),c=el.querySelector(`[data-ch="${ch}"]`);if(placed[z])return;if(ch!==z){$('#slf').textContent=`Not there. ${{in:'The leg in is the move that arrives at the base.',dz:'A demand zone is a base followed by a strong rise.',sz:'A supply zone is a base followed by a strong drop.',dep:'The impulsive departure is the strong move away from a base.'}[ch]}`;return}
  placed[z]=1;b.classList.add('ok');b.querySelector('span').textContent=c.textContent;b.setAttribute('aria-label',c.textContent);c.disabled=true;c.setAttribute('aria-pressed','false');sel=null;$('#slf').textContent=`Placed: ${c.textContent}.`;if(Object.keys(placed).length===4){$('#slf').textContent='All four placed. The zones are the bases; the departures are what make them zones.';done()}};
 el.addEventListener('click',e=>{const c=e.target.closest('[data-ch]'),z=e.target.closest('[data-z]');if(c){sel=c.dataset.ch;el.querySelectorAll('[data-ch]').forEach(x=>x.setAttribute('aria-pressed',x===c));$('#slf').textContent=`Selected \u201c${c.textContent}\u201d. Now select an area.`}else if(z&&sel)put(sel,z.dataset.z)});
 el.addEventListener('dragstart',e=>{const c=e.target.closest('[data-ch]');if(c)e.dataTransfer.setData('text/plain',c.dataset.ch)});
 el.addEventListener('dragover',e=>{if(e.target.closest('[data-z]'))e.preventDefault()});
 el.addEventListener('drop',e=>{const z=e.target.closest('[data-z]');if(!z)return;e.preventDefault();put(e.dataTransfer.getData('text/plain'),z.dataset.z)});
},
'sd-form'(el,done){
 const O=['Rally-base-rally','Drop-base-drop','Drop-base-rally','Rally-base-drop','Not a zone'],c=t=>fchart(form(t,5000).cs,{w:420,h:170,aria:'Synthetic formation chart'}).svg;
 picks(el,[
  {q:c('DBR')+'Chart 1',o:O,a:2,why:'A fall, a pause, then a strong rally: reversal demand.'},
  {q:c('RBR')+'Chart 2',o:O,a:0,why:'A rise, a pause, then a strong rise: continuation demand.'},
  {q:c('RBD')+'Chart 3',o:O,a:3,why:'A rise, a pause, then a strong drop: reversal supply.'},
  {q:c('NONE')+'Chart 4',o:O,a:4,why:'Price paused, then drifted with small overlapping candles: no impulsive departure, so no zone.'},
  {q:c('DBD')+'Chart 5',o:O,a:1,why:'A fall, a pause, then a strong fall: continuation supply.'}],done,'All five named. No impulsive departure, no zone.');
},
'sd-draw'(el,done){
 const D=form('DBR',5000),Su=form('RBD',5000),zd=zoneOf(D,'d'),zs=zoneOf(Su,'s'),ok={};
 const box=(id,f,kind,z)=>`<section class="tdl"><h3>${kind==='d'?'A demand zone (drop-base-rally)':'A supply zone (rally-base-drop)'}</h3><div id="${id}c"></div><div class="pf2"><label class="pf" for="${id}p"><b>Proximal line (${kind==='d'?'highest body in the base':'lowest body in the base'})</b><input id="${id}p" class="num" type="number" step="0.25"></label><label class="pf" for="${id}d"><b>Distal line (${kind==='d'?'lowest wick in the base':'highest wick in the base'})</b><input id="${id}d" class="num" type="number" step="0.25"></label></div><p class="note">Base candles: ${f.base.map(c=>ohlc(c)).join('; ')}.</p><p class="why" id="${id}w" aria-live="polite"></p></section>`;
 el.innerHTML=box('zd',D,'d',zd)+box('zs',Su,'s',zs)+'<p class="note">Synthetic formations. Arrow keys in each box move the line by one tick (0.25).</p>';
 const draw=(id,f,kind,z,user)=>{const p=parseFloat($('#'+id+'p').value),d=parseFloat($('#'+id+'d').value),has=!isNaN(p)&&!isNaN(d);
  $('#'+id+'c').innerHTML=fchart(f.cs,{w:480,h:220,span:[f.b0,f.b1],zones:has?[[p,d,'your zone',f.b0]]:[],aria:`Synthetic ${kind==='d'?'drop-base-rally':'rally-base-drop'} chart with the base shaded`}).svg;
  if(!has){$('#'+id+'w').textContent='Enter both lines.';return}
  const e=[Math.abs(p-z[0])<.001?'':kind==='d'?(p>z[0]?'The proximal line is above the highest body: lower it.':'The proximal line is below the highest body: raise it.'):(p<z[0]?'The proximal line is below the lowest body: raise it.':'The proximal line is above the lowest body: lower it.'),Math.abs(d-z[1])<.001?'':kind==='d'?(d<z[1]?'The distal line is below the lowest wick of the base: raise it.':'The distal line is above the lowest wick: lower it.'):(d>z[1]?'The distal line is above the highest wick of the base: lower it.':'The distal line is below the highest wick: raise it.')].filter(Boolean);
  $('#'+id+'w').textContent=e.length?e.join(' '):`Correct: ${fp(Math.min(p,d))} to ${fp(Math.max(p,d))}.`;if(!e.length&&user){ok[id]=1;if(ok.zd&&ok.zs)done()}};
 [['zd',D,'d',zd],['zs',Su,'s',zs]].forEach(a=>{['p','d'].forEach(k=>$('#'+a[0]+k).addEventListener('input',()=>draw(...a,true)));draw(...a,false)});
},
'sd-match'(el,done){
 const O=['Rally-base-rally (continuation demand)','Drop-base-drop (continuation supply)','Drop-base-rally (reversal demand)','Rally-base-drop (reversal supply)'];
 picks(el,[
  {q:'Price rose all morning, paused for three small candles, then rose hard again.',o:O,a:0,why:'Rise, pause, rise.'},
  {q:'Price fell for days, paused near an old 4H level, then rallied hard.',o:O,a:2,why:'Fall, pause, rally: the direction changed.'},
  {q:'After a rally, price stalled at resistance for a few candles, then dropped sharply.',o:O,a:3,why:'Rise, pause, drop.'},
  {q:'In a downtrend, a short pause was followed by another strong fall.',o:O,a:1,why:'Fall, pause, fall.'},
  {q:'Which two formations mark a change of direction?',o:['Drop-base-rally and rally-base-drop','Rally-base-rally and drop-base-drop'],a:0,why:'The move out goes the other way from the move in.'},
  {q:'A demand zone also sits on an old 4H resistance level that has flipped to support. What does that mean?',o:['Two kinds of evidence agree, so the area deserves more attention','The zone is guaranteed to hold','The level cancels the zone'],a:0,why:'Zones on key levels are stronger areas of interest, never certainties.'}],done,'All six matched.');
},
'sd-bad'(el,done){
 const O=['Well drawn','Too wide','No impulsive departure: not a zone','Misses part of the base'],D=form('DBR',5000),zd=zoneOf(D,'d'),Su=form('RBD',5000),zs=zoneOf(Su,'s'),N=form('NONE',5000),zn=zoneOf(N,'d');
 const c=(f,z,a)=>fchart(f.cs,{w:420,h:180,zones:[[z[0],z[1],'',f.b0]],aria:a}).svg;
 picks(el,[
  {q:c(D,zd,'Demand zone drawn from the base\u2019s highest body to its lowest wick')+'Zone 1',o:O,a:0,why:'From the highest body to the lowest wick of the base.'},
  {q:c(D,[zd[0]+9,zd[1]],'Demand zone extending far up into the rally')+'Zone 2',o:O,a:1,why:'It reaches up into the rally. The zone belongs to the base only.'},
  {q:c(N,zn,'Zone drawn on a pause followed by a slow drift')+'Zone 3',o:O,a:2,why:'Price drifted away slowly: no imbalance, so no zone.'},
  {q:c(D,[zd[0],zd[1]+1.25],'Demand zone that stops above the lowest wick of the base')+'Zone 4',o:O,a:3,why:'The lowest wick of the base sits below the zone; the distal line should include it.'},
  {q:c(Su,zs,'Supply zone drawn from the base\u2019s lowest body to its highest wick')+'Zone 5',o:O,a:0,why:'A correctly drawn supply zone.'}],done,'All five judged. Draw on the base, include its wicks, and only where there was a real departure.');
}
});

/* ---------- Course 3 round 3: zone quality and liquidity ---------- */
/* extend a candle list: items [close, high, low]; high and low default to half a point beyond the body */
function ext(cs,items){const out=[...cs];items.forEach(([c,h,l])=>{const o=out[out.length-1][3],q=v=>Math.round(v*4)/4;out.push([o,q(Math.max(o,c,h??-1e9)+(h==null?.5:0)),q(Math.min(o,c,l??1e9)-(l==null?.5:0)),q(c)])});return out}
/* one designed synthetic 15-minute session with equal highs, equal lows, a sweep and a CHoCH */
const LIQ={cs:[[5050,5053,5048.5,5052.5],[5052.5,5058,5052,5057.25],[5057.25,5062,5056,5059.5],[5059.5,5060.25,5054,5055],[5055,5056,5049.5,5050.25],[5050.25,5051,5045,5046],[5046,5047,5040,5042.75],[5042.75,5049,5042.25,5048.5],[5048.5,5055.5,5048,5055],[5055,5061,5054.5,5060.25],[5060.25,5062.25,5057.5,5058],[5058,5058.75,5052,5052.75],[5052.75,5053.5,5046.5,5047.25],[5047.25,5048,5040.25,5041.5],[5041.5,5046.5,5041,5045.75],[5045.75,5050,5044.75,5046.5],[5046.5,5047,5042,5042.75],[5042.75,5043.5,5037.5,5041.5],[5041.5,5046,5041,5045.5],[5045.5,5051.5,5045,5051],[5051,5052,5047.5,5049],[5049,5056,5048.5,5055.5],[5055.5,5061.5,5055,5061],[5061,5064.5,5060,5063.75],[5063.75,5067,5062.5,5066.25],[5066.25,5070.5,5065.5,5069.75],[5069.75,5070.25,5065,5066],[5066,5068,5063.5,5064]],PDH:5070,PDL:5030,EH:5062.25,EL:5040,LH:5050,SW:17,CF:19};
const lqt=i=>{const m=9*60+30+i*15;return`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};
Object.assign(LABS,{
'zn-rank'(el,done){
 const C=[['Freshness','2: never tested \u00b7 1: tested once \u00b7 0: tested twice or more'],['Departure','2: three or more large candles \u00b7 1: a moderate push \u00b7 0: a slow drift'],['Time at base','2: one to three candles \u00b7 1: four to six \u00b7 0: seven or more'],['Structure','2: the departure broke external structure \u00b7 1: internal structure only \u00b7 0: no break'],['4H alignment','2: with the 4H trend and on a 4H key level \u00b7 1: one of the two \u00b7 0: neither']];
 const Z=[['Zone A','Never tested. Price left with three large candles in a row after a two-candle base. The rally broke the last external swing high. It sits on the 4H key level, in a 4H uptrend.',[2,2,2,2,2]],['Zone B','Tested twice already. A moderate two-candle push after a five-candle base. The rally broke only an internal high. It is in a 4H uptrend but on no 4H level.',[0,1,1,1,1]],['Zone C','Tested once. Four large candles away after a three-candle base. The rally broke no swing. It sits on a 4H key level, but the 4H trend is down.',[1,2,2,0,1]]];
 el.innerHTML=`<dl class="tkd rub">${C.map(c=>`<dt>${c[0]}</dt><dd>${c[1]}</dd>`).join('')}</dl>${Z.map((z,i)=>`<section class="tdl"><h3>${z[0]}</h3><p>${z[1]}</p><div class="rubg">${C.map((c,k)=>`<label class="pf" for="rb${i}${k}"><b>${c[0]}</b><select id="rb${i}${k}"><option value="">Score</option><option>2</option><option>1</option><option>0</option></select></label>`).join('')}</div><p class="rd" id="rbt${i}"></p></section>`).join('')}<div class="presets"><button id="rbc">Check scores</button></div><p class="why" id="rbw" aria-live="polite"></p><div id="rbq"></div><p class="note">Hypothetical zones for practice. A higher score means more evidence, never a guarantee.</p>`;
 $('#rbc').onclick=()=>{let bad=[],blank=0;Z.forEach((z,i)=>{let t=0;C.forEach((c,k)=>{const s=$(`#rb${i}${k}`),v=s.value;if(v==='')blank++;else{t+=+v;if(+v!==z[2][k])bad.push(`${z[0]}, ${c[0]}`)}s.classList.toggle('bad',v!==''&&+v!==z[2][k])});$('#rbt'+i).textContent=`Total: ${t} of 10`});
  if(blank){$('#rbw').textContent=`${blank} boxes still empty.`;return}if(bad.length){$('#rbw').textContent=`${bad.length} to check: ${bad.slice(0,3).join('; ')}${bad.length>3?'\u2026':''}. Reread each description against the rubric.`;return}
  $('#rbw').textContent='All 15 scores correct: A 10, B 4, C 6.';$('#rbc').disabled=true;
  picks($('#rbq'),[{q:'Which zone deserves the most attention?',o:['Zone A','Zone B','Zone C'],a:0,why:'Zone A has the most evidence on every point. Zone C has a strong departure but fights the 4H trend; Zone B is worn out.'},{q:'Zone A scores 10 of 10. What does that mean?',o:['It has the most evidence, but still needs confirmation','It will certainly hold','It can be traded without a stop'],a:0,why:'A rubric ranks evidence; it never removes risk.'}],done,'Ranked. A rubric turns many zones into a few worth watching.')};
},
'zn-refine'(el,done){
 const cs=[[5030,5031,5024,5025],[5025,5026,5018,5019],[5019,5020,5012,5013],[5013,5014,5009.5,5010],[5010,5011,5006.5,5007],[5007,5009.5,5005.5,5009],[5009,5010,5006,5006.5],[5006.5,5008,5004,5005],[5005,5005.5,5002,5003.25],[5003.25,5004.75,5002.25,5004.5],[5004.5,5011,5004,5010.5],[5010.5,5017,5010,5016.5],[5016.5,5022,5016,5021.5],[5021.5,5026,5021,5025.25]];
 const ch=(z,a)=>fchart(cs,{w:460,h:220,zones:[[z[0],z[1],'',z[2]]],aria:a}).svg;
 el.innerHTML=`${fchart(cs,{h:260,zones:[[5010,5002,'broad zone 5,002 to 5,010',4]],aria:'Synthetic chart: a drop, a six-candle base from 5,002 to 5,010, then a strong rally. The broad zone covers the whole base.'}).svg}<p class="note">Synthetic prices. The base is candles 5 to 10; the last two candles of the base are the tightest.</p><div id="zrq"></div><div id="zrn"></div>`;
 picks($('#zrq'),[{q:`${ch([5010,5007,4],'Option A: zone over the first two base candles')}Option A`,o:['The refined zone','Not the refined zone'],a:1,why:'The first candles of the base are not where the departure started.'},
  {q:`${ch([5005,5002,8],'Option B: zone over the last two base candles, just before the rally')}Option B: the last two base candles, 5,002 to 5,005`,o:['The refined zone','Not the refined zone'],a:0,why:'The nested zone is the last small base before the departure: highest body 5,005, lowest wick 5,002.'}],()=>{
  numQs($('#zrn'),[['3. Broad zone: risk per contract in points, entering at 5,010 with a stop one tick below 5,002','5,010 \u2212 5,001.75',8.25,''],['4. Refined zone: risk in points, entering at 5,005 with the same stop','5,005 \u2212 5,001.75',3.25,''],['5. MES contracts within $100 for the refined zone ($5 per point, rounded down)','100 \u00f7 (3.25 \u00d7 5), rounded down',6,'']],done,'Refined: 6 MES instead of 2 for the same $100 risk (broad: 100 \u00f7 41.25 = 2). The cost: if price only dips to 5,007 and rallies from the broad zone, the refined order at 5,005 never fills and the move is missed.','pts')});
},
'zn-inval'(el,done){
 const D=form('DBR',5000),[P,Dd]=zoneOf(D,'d'),e=D.cs[D.cs.length-1][3],S=form('RBD',5000),[Ps,Ds]=zoneOf(S,'s'),es=S.cs[S.cs.length-1][3],O=['Fresh','Tested, still valid','Invalidated'];
 const c=(cs,z,a)=>fchart(cs,{w:460,h:200,zones:[[z[0],z[1],'',z[2]]],aria:a}).svg;
 picks(el,[
  {q:c(ext(D.cs,[[e+2],[e+4],[e+3],[e+6]]),[P,Dd,D.b0],'Demand zone; price keeps rising and never returns')+'Chart 1',o:O,a:0,why:'Price has not returned to the zone.'},
  {q:c(ext(D.cs,[[e-6],[e-12],[P+.5,null,(P+Dd)/2],[P+5],[P+10]]),[P,Dd,D.b0],'Demand zone; price returns into the zone and bounces')+'Chart 2',o:O,a:1,why:'Price returned into the zone and held: tested.'},
  {q:c(ext(D.cs,[[e-6],[e-12],[P+.5,null,Dd-1.25],[P+5],[P+10]]),[P,Dd,D.b0],'Demand zone; a wick pokes below the distal line but the candle closes back inside, then price rallies')+'Chart 3',o:O,a:1,why:'A wick below the distal line that closes back inside is not invalidation. It may be a sweep.'},
  {q:c(ext(D.cs,[[e-6],[e-12],[Dd-2],[Dd-5],[Dd-7]]),[P,Dd,D.b0],'Demand zone; price closes below the distal line and keeps falling')+'Chart 4',o:O,a:2,why:'A close below the distal line invalidates a demand zone. Remove it.'},
  {q:c(ext(S.cs,[[es+6],[es+12],[Ds+2],[Ds+5]]),[Ps,Ds,S.b0],'Supply zone; price closes above the distal line')+'Chart 5 (a supply zone)',o:O,a:2,why:'A close above the distal line invalidates a supply zone.'}],done,'All five judged. Closes beyond the distal line invalidate; wicks do not.');
},
'zn-fresh'(el,done){
 const D=form('DBR',5000),[P,Dd]=zoneOf(D,'d'),e=D.cs[D.cs.length-1][3],cs=ext(D.cs,[[e-6],[e-13],[P+.75,null,P-.5],[P+6],[P+11],[P+13],[P+7],[P+2],[P+.5,null,P-1],[P+4],[P+7],[P+3],[P+.25,null,Dd+.25],[P+2.5],[P+1],[Dd-2],[Dd-6],[Dd-9]]);
 el.innerHTML=`${fchart(cs,{h:280,zones:[[P,Dd,'demand zone',D.b0]],marks:[[D.cs.length+2,'1',false],[D.cs.length+8,'2',false],[D.cs.length+12,'3',false]],aria:'Synthetic demand zone visited three times: a bounce of about 13 points, then about 7, then about 2.5, then a close below the zone'}).svg}<p class="note">Synthetic prices drawn to show the idea. Not a statistic about real markets.</p><div id="zfq"></div>`;
 picks($('#zfq'),[
  {q:'What happened to the size of each bounce from the zone?',o:['Each bounce was smaller than the last','Each bounce was bigger','They were all the same'],a:0,why:'About 13 points, then 7, then 2.5.'},
  {q:'What happened after the third visit?',o:['Price closed below the zone: invalidated','The zone became fresh again','Price bounced harder'],a:0,why:'A worn-out zone often breaks.'},
  {q:'Which visit had the most evidence for a long?',o:['Visit 1, when the zone was fresh','Visit 3, because the zone was well known','All visits equally'],a:0,why:'Freshness was one piece of evidence in favour; by visit 3, it was gone.'}],done,'All three answered. Each test tends to weaken a zone, which the rubric scores as freshness.');
},
'lq-label':function(el,done){
 const cs=LIQ.cs.slice(0,17),O=['Buy-side liquidity (above highs)','Sell-side liquidity (below lows)'];
 el.innerHTML=`${fchart(cs,{h:300,levels:[[LIQ.PDH,'1: previous session high'],[LIQ.EH,'2: equal highs'],[LIQ.LH,'3: last swing high'],[LIQ.EL,'4: equal lows'],[LIQ.PDL,'5: previous session low']],xl:[[0,'9:30'],[6,'11:00'],[12,'12:30']],aria:'Synthetic 15-minute session with five levels: previous session high 5,070, equal highs near 5,062, last swing high 5,050, equal lows near 5,040, previous session low 5,030'}).svg}<p class="note">A designed synthetic session. Not real market data.</p><div id="llq"></div>`;
 picks($('#llq'),[
  {q:'Level 1: the previous session high, 5,070',o:O,a:0,why:'Stops of shorts and breakout buy orders sit above it.'},
  {q:'Level 2: equal highs near 5,062',o:O,a:0,why:'Two highs at almost the same price: an obvious place for buy stops.'},
  {q:'Level 3: the last swing high, 5,050',o:O,a:0,why:'Above any swing high, some shorts will have stops.'},
  {q:'Level 4: equal lows near 5,040',o:O,a:1,why:'Longs place stops below obvious support.'},
  {q:'Level 5: the previous session low, 5,030',o:O,a:1,why:'Below it sit stops of longs and breakout sell orders.'}],done,'All five labelled. Highs hold buy-side liquidity; lows hold sell-side.');
},
'lq-equal'(el,done){
 const cs=LIQ.cs.slice(0,17),P=[[0,'l'],[2,'h'],[6,'l'],[10,'h'],[13,'l'],[15,'h']],want=new Set(['2','6','10','13']),sel=new Set(),nw=el.clientWidth&&el.clientWidth<520,f=fchart(cs,{w:nw?420:640,h:nw?420:300,aria:'Synthetic 15-minute session with six swing points marked'});
 const pv=([i,t])=>t==='h'?cs[i][1]:cs[i][2];
 el.innerHTML=`<div class="ofw" id="lqw">${f.svg}${P.map(p=>`<button class="pvb" data-p="${p[0]}" style="left:${f.sx(p[0])/f.W*100}%;top:${f.sy(pv(p))/f.H*100}%" aria-pressed="false" aria-label="Swing ${p[1]==='h'?'high':'low'} at ${lqt(p[0])}, ${fp(pv(p))}"></button>`).join('')}</div><p class="k">Selected: <span id="lqs">none</span></p><div class="presets"><button id="lqc">Check</button></div><p class="why" id="lqf" aria-live="polite"></p><p class="note">A designed synthetic session. Highs or lows within about a point count as equal.</p>`;
 const show=()=>{$('#lqs').textContent=[...sel].map(i=>{const p=P.find(x=>x[0]==i);return`${p[1]==='h'?'high':'low'} ${fp(pv(p))}`}).join(', ')||'none'};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const k=b.dataset.p;sel.has(k)?sel.delete(k):sel.add(k);b.setAttribute('aria-pressed',sel.has(k));show()});
 $('#lqc').onclick=()=>{const miss=[...want].filter(k=>!sel.has(k)).length,extra=[...sel].filter(k=>!want.has(k));
  if(!miss&&!extra.length){$('#lqf').textContent=`Both pairs found: equal highs at ${fp(cs[2][1])} and ${fp(cs[10][1])}, equal lows at ${fp(cs[6][2])} and ${fp(cs[13][2])}. Stops are likely to cluster just beyond each pair.`;done();return}
  $('#lqf').textContent=extra.length?`${extra.length} selected point${extra.length>1?'s are':' is'} not part of an equal pair. Compare the prices: equal means within about a point.`:`${miss} still to find.`};
},
'lq-sweep'(el,done){
 const O=['Sweep','Genuine breakout','Not clear yet'],lv=[[5040,'equal lows 5,040']],c=(cs,a)=>cmini(cs,{levels:[{v:5040,t:'equal lows 5,040'}],aria:a});
 picks(el,[
  {q:c([[5046,5047,5042,5043],[5043,5044,5037.5,5041.5],[5041.5,5046,5041,5045.5]],'A candle wicks to 5,037.50 and closes at 5,041.50, back above the equal lows; the next candle rises')+'Chart 1',o:O,a:0,why:'Beyond the level, then a close back inside, then a move away.'},
  {q:c([[5046,5047,5042,5043],[5043,5043.5,5036,5036.5],[5036.5,5037,5031,5031.5],[5031.5,5034,5030.5,5033.5],[5033.5,5034.5,5029,5029.5]],'A candle closes at 5,036.50, below the equal lows, and the next candles keep falling; a bounce fails below 5,040')+'Chart 2',o:O,a:1,why:'A close beyond that holds, with follow-through and a failed retest.'},
  {q:c([[5046,5047,5042,5043],[5043,5043.5,5038,5038.5]],'A candle is still forming, currently at 5,038.50 below the equal lows')+'Chart 3 (the last candle has not closed)',o:O,a:2,why:'The candle has not closed. It could still close back above the level.'},
  {q:c([[5046,5047,5042,5043],[5043,5043.5,5038,5038.5],[5038.5,5044,5038,5043.5],[5043.5,5047,5043,5046.5]],'A candle closes below the equal lows at 5,038.50, then the next candle closes back above at 5,043.50 and price rises')+'Chart 4',o:O,a:0,why:'A close beyond, reversed straight away by a close back inside: a sweep (a failed breakdown).'},
  {q:c([[5046,5047,5042,5043],[5043,5043.5,5038,5038.5]],'A candle closes below the equal lows at 5,038.50; nothing after it yet')+'Chart 5 (the last candle has closed; nothing after it yet)',o:O,a:2,why:'One close beyond. The next candles decide whether it holds or reverses.'}],done,'All five answered. Sweeps and breakouts are told apart by what the closes do next.');
},
'lq-replay'(el,done){
 const cs=LIQ.cs,ST=Math.min(...cs.slice(LIQ.SW,LIQ.CF+1).map(c=>c[2]))-.25;let i=10,over=false;
 el.innerHTML=`<p class="k" id="lrh" aria-live="polite"></p><div id="lrc"></div><p class="rd" id="lrr"></p><div class="presets" id="lrb"></div><p class="why" id="lrw" aria-live="polite"></p><p class="note">A designed synthetic session, revealed one candle at a time. Your bias is bullish from the 4H (Module 2).</p>`;
 const draw=(lines)=>{$('#lrh').textContent=over?'Replay finished.':`The ${lqt(i)} candle has just closed.`;$('#lrc').innerHTML=fchart(cs.slice(0,i+1),{h:280,levels:[[LIQ.EH,'equal highs'],[LIQ.EL,'equal lows'],[LIQ.LH,'last lower high']],zones:lines||[],aria:'Replay: '+ohlc(cs[i])}).svg;$('#lrr').textContent=`${lqt(i)} candle: ${ohlc(cs[i])}.`;
  $('#lrb').innerHTML=over?'<button id="lrx">Replay again</button>':'<button data-r="w">Wait (next candle)</button><button class="btn ghost" data-r="l">Go long now</button>'};
 const early=()=>i<LIQ.SW?'Price has not swept the equal lows yet; there is no setup.':i===LIQ.SW?'This is the sweep candle itself. Buying here is anticipation: the market has not yet shown it will reverse.':`The sweep held, but there is no CHoCH yet: price has not closed above the last lower high at ${fp(LIQ.LH)}.`;
 el.addEventListener('click',e=>{if(e.target.id==='lrx'){i=10;over=false;$('#lrw').textContent='';draw();return}const r=e.target.closest('[data-r]')?.dataset.r;if(!r)return;
  if(r==='w'){if(i===LIQ.CF)$('#lrw').textContent='That was the confirmation candle. Waiting past it means the planned entry has gone; chasing later is off-plan.';i++;if(i>=cs.length-1){over=true;$('#lrw').textContent+=' You did not take the confirmed entry this time. Try again.'}draw();return}
  if(i<LIQ.CF){$('#lrw').textContent='Too early. '+early()+' Try again.';over=true;draw();return}
  if(i>LIQ.CF){$('#lrw').textContent='Late: the confirmation candle has passed and price has moved away from the sweep. The plan says skip rather than chase. Try again.';over=true;draw();return}
  const E=cs[i][3],R=E-ST,T=LIQ.PDH,k=cs.findIndex((c,j)=>j>i&&c[1]>=T);i=k;over=true;draw([[E,ST,'',LIQ.CF,'var(--red)'],[T,E,'',LIQ.CF,'#5b6670']]);
  $('#lrw').textContent=`Correct timing. Sweep of the equal lows at ${lqt(LIQ.SW)}, then a CHoCH: the ${lqt(LIQ.CF)} candle closed at ${fp(E)}, above the lower high at ${fp(LIQ.LH)}. Long at ${fp(E)}, stop one tick below the sweep low at ${fp(ST)}, target the previous session high at ${fp(T)} (buy-side liquidity). On the chart, red shading is the risk and grey the distance to the target. Price took the equal highs and reached the target at ${lqt(k)}: +${(( T-E)/R).toFixed(2)}R. Outcome not graded; the timing was.`;done()});
 draw();
},
'lq-early'(el,done){
 const O=['Waited for confirmation','Entered before confirmation'];
 picks(el,[
  {q:'Bought as price wicked below the equal lows, before the candle closed.',o:O,a:1,why:'Not even the sweep was complete.'},
  {q:'Bought after the sweep candle closed back above the equal lows, then a later candle closed above the last lower high.',o:O,a:0,why:'Sweep, then CHoCH: the model\u2019s confirmation.'},
  {q:'Bought when the sweep candle closed back above the equal lows, without waiting for anything else.',o:O,a:1,why:'The sweep is complete, but there is no CHoCH yet.'},
  {q:'Shorted as price pushed above the equal highs, assuming it would be a sweep.',o:O,a:1,why:'Assuming a sweep is anticipation; it could be a genuine breakout.'},
  {q:'After a sweep of the equal highs and a close below the last higher low, shorted on that close.',o:O,a:0,why:'Bearish sweep, then bearish CHoCH.'}],done,'All five judged. A sweep is the beginning of the evidence, not the end of it.');
}
});

/* ---------- Course 3 round 4: volume profile and the entry model ---------- */
function bridgeCs(A,seed,nz,wk){const r=seeded(seed),q=v=>Math.round(v*4)/4,p=[];for(let k=0;k<A.length-1;k++){const[i0,v0]=A[k],[i1,v1]=A[k+1],n=i1-i0;let w=0;const ws=[0];for(let j=1;j<=n;j++){w+=(r()-.5)*nz;ws.push(w)}for(let j=0;j<n;j++)p.push(v0+(v1-v0)*j/n+ws[j]-ws[n]*j/n)}p.push(A[A.length-1][1]);
 const cs=[];for(let i=1;i<p.length;i++){const o=q(p[i-1]),c=q(p[i]);cs.push([o,q(Math.max(o,c)+r()*wk),q(Math.min(o,c)-r()*wk),c])}return cs}
const synthVol=(cs,seed,base,k)=>{const r=seeded(seed);return cs.map(c=>Math.round(base+(c[1]-c[2])*k+r()*base*.4))};
const LIQV=(()=>{const v=synthVol(LIQ.cs,5,900,110);v[LIQ.SW]=Math.round(v[LIQ.SW]*1.9);v[LIQ.CF]=Math.round(v[LIQ.CF]*1.5);return v})();
/* volume by price: each candle's volume spread evenly over its range, in 1-point bins */
function vprof(cs,vol){const lo=Math.floor(Math.min(...cs.map(c=>c[2]))),hi=Math.ceil(Math.max(...cs.map(c=>c[1]))),B=[];for(let p=lo;p<hi;p++)B.push({p,v:0});
 cs.forEach((c,i)=>{const n=c[1]-c[2]||.25;B.forEach(b=>{const ov=Math.min(c[1],b.p+1)-Math.max(c[2],b.p);if(ov>0)b.v+=vol[i]*ov/n})});
 const tot=B.reduce((a,b)=>a+b.v,0),pi=B.reduce((m,b,i)=>b.v>B[m].v?i:m,0);let a=pi,z=pi,s=B[pi].v;while(s<tot*.7){const up=z+1<B.length?B[z+1].v:-1,dn=a>0?B[a-1].v:-1;if(up<0&&dn<0)break;if(up>=dn){z++;s+=up}else{a--;s+=dn}}
 return{B,tot,poc:B[pi].p+.5,vah:B[z].p+1,val:B[a].p,pi}}
function profChart(cs,vol,o={}){const from=o.from??0,to=o.to??cs.length-1,P=vprof(cs.slice(from,to+1),vol.slice(from,to+1)),W=o.w||640,pw=o.pw||130;
 const f=fchart(cs.slice(0,o.upto??cs.length),{...o,w:W,rm:pw+16,span:o.span,levels:o.levels||[],zones:o.zones||[],ext:[]});
 const mx=Math.max(...P.B.map(b=>b.v))||1,x0=W-pw-6;
 let g=P.B.map((b,i)=>{const y1=f.sy(b.p+1),y2=f.sy(b.p),inVA=b.p>=P.val&&b.p<P.vah;return`<rect x="${x0}" y="${y1}" width="${b.v/mx*pw}" height="${Math.max(1,y2-y1-1)}" fill="${i===P.pi?'var(--accink)':inVA?'var(--mute)':'var(--line)'}"/>`}).join('');
 if(o.va)g+=[[P.vah,'VAH'],[P.poc,'POC'],[P.val,'VAL']].map(([v,t])=>`<line x1="62" x2="${W-6}" y1="${f.sy(v)}" y2="${f.sy(v)}" stroke="var(--accink)" stroke-width="1.5" stroke-dasharray="5 4"/><text class="tk" x="${x0-4}" y="${f.sy(v)-4}" text-anchor="end">${t} ${fp(v)}</text>`).join('');
 if(o.lines)g+=o.lines.map(([v,t])=>`<line x1="62" x2="${W-6}" y1="${f.sy(v)}" y2="${f.sy(v)}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/><text class="ll" x="${x0-4}" y="${f.sy(v)-5}" text-anchor="end">${t}</text>`).join('');
 return{svg:f.svg.replace('</svg>',g+'</svg>'),P,f}}
/* designed 3-minute entry-model setup (long). Mirror it for the short; a third version fails. */
const EMS=(()=>{const L=[[5020,5021,5017.5,5018],[5018,5019,5014.5,5015],[5015,5016.5,5012,5016],[5016,5017,5013,5013.5],[5013.5,5014,5009,5009.5],[5009.5,5011,5006.5,5007],[5007,5009.5,5006,5009],[5009,5009.5,5005.5,5006],[5006,5006.5,5003,5003.5],[5003.5,5006,5003.25,5005.5],[5005.5,5007.5,5004.75,5005],[5005,5005.5,5003.25,5003.75],[5003.75,5004,5001,5003.5],[5003.5,5004.25,5002.75,5004],[5004,5004.5,5003,5003.25],[5003.25,5007,5003,5006.75],[5006.75,5010,5006.5,5009.75],[5009.75,5011,5008.5,5009],[5009,5009.25,5006,5006.5],[5006.5,5007,5004,5004.75],[5004.75,5008,5004.5,5007.75],[5007.75,5011,5007.5,5010.5],[5010.5,5014,5010,5013.5],[5013.5,5017,5013,5016.5],[5016.5,5019.5,5015.5,5018.75],[5018.75,5022,5017.75,5021.5],[5021.5,5025.5,5021,5024.75],[5024.75,5026,5022.5,5023]];
 const meta={side:'long',SW:12,CH:16,RT:19,CF:20,aoi:[5004,5000],lh:5007.5,zone:[5004,5002.75],tgt:5025,tl:'1H swing high'};
 const mir=c=>[10020-c[0],10020-c[2],10020-c[1],10020-c[3]],S=L.map(mir);
 const F=[...L.slice(0,14),[5004,5004.25,5000.5,5001],[5001,5001.5,4997,4997.5],[4997.5,4999,4994.5,4995],[4995,4997.5,4994,4997],[4997,4997.5,4992.5,4993],[4993,4994,4990,4990.75],[4990.75,4993,4990,4992.5],[4992.5,4993,4988.5,4989]];
 return{long:{cs:L,...meta},short:{cs:S,side:'short',SW:12,CH:16,RT:19,CF:20,aoi:[10020-5004,10020-5000],lh:10020-5007.5,zone:[10020-5004,10020-5002.75],tgt:10020-5025,tl:'1H swing low'},fail:{cs:F,side:'none',SW:12,aoi:[5004,5000],lh:5007.5}}})();
const emt=i=>{const m=10*60+i*3;return`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`};
function ordering(el,T,seed,done,end){let ord=order(T.length,seed);if(ord.every((v,i)=>v===i))ord.reverse();
 el.innerHTML=`<ol class="ordl" id="osl"></ol><div class="presets"><button id="osc">Check the order</button></div><p class="why" id="osw" aria-live="polite"></p>`;
 const draw=chk=>{$('#osl').innerHTML=ord.map((t,i)=>`<li${chk?` class="${t===i?'ok':'no'}"`:''}><span>${T[t]}${chk?` <b class="sro">${t===i?'correct':'not yet'}</b>`:''}</span><span class="ordb"><button class="btn ghost sm" data-u="${i}" aria-label="Move up: ${T[t]}"${i?'':' disabled'}>Up</button><button class="btn ghost sm" data-d="${i}" aria-label="Move down: ${T[t]}"${i<T.length-1?'':' disabled'}>Down</button></span></li>`).join('')};
 el.addEventListener('click',e=>{const u=e.target.closest('[data-u]'),d=e.target.closest('[data-d]');if(u||d){const i=+(u||d).dataset[u?'u':'d'],j=u?i-1:i+1;[ord[i],ord[j]]=[ord[j],ord[i]];draw(false);($('#osl').querySelector(`[data-${u?'u':'d'}="${j}"]:not([disabled])`)||$('#osl').querySelector(`[data-${u?'d':'u'}="${j}"]`))?.focus()}});
 $('#osc').onclick=()=>{draw(true);const ok=ord.filter((t,i)=>t===i).length;if(ok===T.length){$('#osw').textContent=end;done()}else $('#osw').textContent=`${ok} of ${T.length} in the right place. Steps marked with a cross are not in place yet.`};draw(false)}
Object.assign(LABS,{
'vp-build'(el,done){
 const cs=LIQ.cs;let n=0,asked=false;
 el.innerHTML=`<div id="vbc"></div><div class="presets"><button id="vb1">Add the next candle</button><button class="btn ghost" id="vb5">Add 5 candles</button><button class="btn ghost" id="vba">Add all the rest</button></div><p class="rd" id="vbr" aria-live="polite"></p><div id="vbq"></div><p class="note">Synthetic prices and volumes. Each candle\u2019s volume is spread evenly over its high-to-low range.</p>`;
 const draw=()=>{if(!n){$('#vbc').innerHTML=fchart(cs,{h:300,rm:146,aria:'Synthetic session with an empty volume profile'}).svg;$('#vbr').textContent='No candles added yet.';return}
  const r=profChart(cs,LIQV,{h:300,to:n-1,span:[0,n-1],aria:`Synthetic session; volume profile built from the first ${n} candles`});$('#vbc').innerHTML=r.svg;
  $('#vbr').textContent=`${n} of ${cs.length} candles added (${lqt(n-1)}). Total volume ${r.P.tot.toLocaleString('en-US',{maximumFractionDigits:0})} contracts. The longest bar so far, the point of control, is near ${fp(r.P.poc)}.`;
  if(n===cs.length&&!asked){asked=true;['vb1','vb5','vba'].forEach(id=>$('#'+id).disabled=true);const P=r.P;
   picks($('#vbq'),[{q:'The profile is complete. Where did the most trading happen?',o:[`Near ${fp(P.poc)}, where the longest bar is`,`At the session high, ${fp(Math.max(...cs.map(c=>c[1])))}`,`At the session low, ${fp(Math.min(...cs.map(c=>c[2])))}`].sort(),a:null,why:'The point of control is the longest bar.'}].map(x=>({...x,a:x.o.findIndex(t=>t.startsWith('Near'))})),done,'Built. Notice how quickly price passed through the prices with short bars.')}};
 const add=k=>{n=Math.min(cs.length,n+k);draw()};$('#vb1').onclick=()=>add(1);$('#vb5').onclick=()=>add(5);$('#vba').onclick=()=>add(cs.length);draw();
},
'vp-label'(el,done){
 const r0=profChart(LIQ.cs,LIQV,{h:300}),P=r0.P,L=[[P.val,'VAL'],[P.poc,'POC'],[P.vah,'VAH']],ord=order(3,'vpl');const sh=ord.map(i=>L[i]);
 const r=profChart(LIQ.cs,LIQV,{h:300,lines:sh.map((l,k)=>[l[0],'Line '+(k+1)]),aria:'Synthetic session with its volume profile and three lines marked Line 1 to Line 3'});
 el.innerHTML=`${r.svg}<p class="note">The highlighted bar is the longest. Grey bars make up the value area (70% of volume); pale bars lie outside it.</p><div id="vlq"></div>`;
 const O=['POC','VAH','VAL'];
 picks($('#vlq'),[...sh.map((l,k)=>({q:`Line ${k+1}, at ${fp(l[0])}`,o:O,a:O.indexOf(l[1]),why:{POC:'The price with the most volume.',VAH:'The top of the band holding 70% of the volume.',VAL:'The bottom of the band holding 70% of the volume.'}[l[1]]})),
  {q:`Price later returns to ${fp(P.poc)}. How might it behave?`,o:['It may slow down and chop: a lot traded there before','It will certainly reverse','It will move through instantly'],a:0,why:'High-volume prices tend to slow price down.'},
  {q:'Above the value area, near the session high, the bars are short. What does that suggest?',o:['A low-volume area that price passed through quickly, and may again','The strongest support','Nothing traded there at all'],a:0,why:'Low-volume areas tend to be travelled quickly.'}],done,`All five answered. Value area ${fp(P.val)} to ${fp(P.vah)}, POC ${fp(P.poc)}.`);
},
'vp-range'(el,done){
 const cs=LIQ.cs,N=cs.length,T=[[0,N-1,'Task 1: profile the whole session (candles 1 to 28).'],[LIQ.SW,25,'Task 2: profile only the rally, from the sweep candle (18) to the candle that reached the previous session high (26).']];let k=0,res=[];
 el.innerHTML=`<p class="k" id="vrt" aria-live="polite"></p><div class="lab"><div class="ctl">${slider('vrs','First candle',1,N,1,8)}${slider('vre','Last candle',1,N,1,14)}</div><div><p class="rd" id="vrr"></p></div></div><div id="vrc"></div><div id="vrq"></div><p class="note">Synthetic prices and volumes.</p>`;
 const draw=user=>{let s=+$('#vrs').value,e=+$('#vre').value;if(e<s){e=s;$('#vre').value=s}$('#vrsv').textContent=s;$('#vrev').textContent=e;
  const r=profChart(cs,LIQV,{h:290,from:s-1,to:e-1,span:[s-1,e-1],va:true,aria:`Fixed range profile over candles ${s} to ${e}`});$('#vrc').innerHTML=r.svg;
  $('#vrr').textContent=`Range: candles ${s} to ${e}. POC ${fp(r.P.poc)}, value area ${fp(r.P.val)} to ${fp(r.P.vah)}.`;
  if(k<2&&user&&s-1===T[k][0]&&e-1===T[k][1]){res.push(r.P);k++;$('#vrt').textContent=k<2?`Done. ${T[k][2]}`:'Both ranges set.';
   if(k===2){const up=res[1].poc>res[0].poc;picks($('#vrq'),[{q:`The whole-session POC was ${fp(res[0].poc)}; the rally-only POC is ${fp(res[1].poc)}. Why the difference?`,o:['The rally profile only counts trading during the rally, so its POC sits where the rally paused','The data changed','POCs are random'],a:0,why:'A fixed range profile answers a question about the candles you chose.'},{q:'Which profile would you use to find where the rally found most agreement?',o:['The rally-only profile','The whole-session profile'],a:0,why:'Anchor the profile to the move you are studying.'}],done,'Both answered. Choose the range for the question you are asking.')}}};
 $('#vrt').textContent=T[0][2];['vrs','vre'].forEach(id=>$('#'+id).oninput=()=>draw(true));draw(false);
},
'vp-sess'(el,done){
 const S=[['Asia',bridgeCs([[0,5040],[8,5047],[16,5041.5],[24,5048],[32,5043]],11,1.2,.8),350,30],['London',bridgeCs([[0,5043],[10,5037.5],[20,5055],[32,5062]],12,2,1.2),800,60],['New York',bridgeCs([[0,5062],[6,5070],[14,5052],[26,5078]],13,3,1.6),1600,90]].map(([n,cs,b,k],i)=>{const v=synthVol(cs,20+i,b,k),P=vprof(cs,v);return{n,cs,v,P,hi:Math.max(...cs.map(c=>c[1])),lo:Math.min(...cs.map(c=>c[2]))}});
 const most=S.reduce((m,s,i)=>s.P.tot>S[m].P.tot?i:m,0),narrow=S.reduce((m,s,i)=>s.P.vah-s.P.val<S[m].P.vah-S[m].P.val?i:m,0);
 el.innerHTML=`<div class="mtl">${S.map(s=>`<div><p class="k">${s.n}</p>${profChart(s.cs,s.v,{w:420,h:240,pw:90,va:true,aria:`${s.n} session profile`}).svg}</div>`).join('')}</div><div class="scroll"><table class="stack"><thead><tr><th>Session</th><th>Range</th><th>Total volume</th><th>POC</th><th>Value area width</th></tr></thead><tbody>${S.map(s=>`<tr><td>${s.n}</td><td>${fp(s.lo)} to ${fp(s.hi)}</td><td>${Math.round(s.P.tot).toLocaleString('en-US')}</td><td>${fp(s.P.poc)}</td><td>${s.P.vah-s.P.val} points</td></tr>`).join('')}</tbody></table></div><p class="note">One synthetic day in 15-minute candles. Session times are approximate New York times. Not real market data.</p><div id="vsq"></div>`;
 const N=S.map(s=>s.n);
 picks($('#vsq'),[{q:'Which session traded the most volume?',o:N,a:most,why:`${N[most]}: ${Math.round(S[most].P.tot).toLocaleString('en-US')} contracts.`},
  {q:'Which session had the narrowest value area?',o:N,a:narrow,why:`${N[narrow]}: ${S[narrow].P.vah-S[narrow].P.val} points.`},
  {q:`London rose above the Asia high (${fp(S[0].hi)}). In Module 6 terms, what sat just above it?`,o:['Buy-side liquidity','Sell-side liquidity','Nothing'],a:0,why:'Session highs attract buy stops.'},
  {q:`Early in New York, price fell back towards ${fp(S[2].lo)}. Which earlier level would a New York trader have watched below?`,o:[`The London POC near ${fp(S[1].P.poc)} and the London low`,'The Asia session open','No level at all'],a:0,why:'Earlier sessions\u2019 profile levels and extremes are areas of interest.'}],done,'All four answered. Each session leaves levels for the next to react to.');
},
'vp-react'(el,done){
 const O=['Acceptance: look for continuation','Rejection: look for rotation back towards the POC','Not enough information yet'];
 picks(el,[
  {q:'Price opens above yesterday\u2019s VAH. Over the next hour, several candles close above it and volume builds there.',o:O,a:0,why:'Time and volume beyond value: acceptance.'},
  {q:'Price spikes above yesterday\u2019s VAH with one wick, then closes back inside the value area.',o:O,a:1,why:'A quick return inside value: rejection.'},
  {q:'Price has just touched yesterday\u2019s VAL. The candle is still open.',o:O,a:2,why:'Neither acceptance nor rejection has happened yet.'},
  {q:'Price closes below yesterday\u2019s VAL for several candles, building volume there, and a retest of VAL from below fails.',o:O,a:0,why:'Accepted below value, then a failed retest: continuation lower is the idea to consider.'},
  {q:'After poking below VAL, price closes back inside and makes a CHoCH up on the 5m.',o:O,a:1,why:'Rejected below value, with confirmation of a turn: rotation towards the POC.'}],done,'All five answered. Profile reactions are evidence; structure and confirmation still decide.');
},
'em-order'(el,done){
 ordering(el,['Set the bias from the 4H and 1H (top-down analysis)','Mark the area of interest: a strong zone on a key level','Wait for price to arrive at the area of interest','See price sweep sell-side liquidity into the area','See a CHoCH up on the 5m or 3m chart','Mark the lower-timeframe demand zone the CHoCH came from','Wait for price to retest that zone','See a valid confirmation candle close in the zone','Check the target is at least 2R away at the next opposing liquidity','Enter at the close, stop one tick below the sweep low, target the liquidity'],'emorder',done,'All ten in order. Seven of the ten steps are waiting or checking; only the last is an action.');
},
'em-cand'(el,done){
 const O=['Valid confirmation','Not a confirmation'],z={levels:[{v:5004,t:'LTF zone 5,002.75 to 5,004'},{v:5002.75,t:''}]},c=(cs,a)=>cmini(cs,{...z,aria:a});
 picks(el,[
  {q:c([[5006.5,5007,5004,5004.75],[5004.75,5008,5004.5,5007.75]],'A bullish candle closes at 5,007.75, near its high and above the previous high of 5,007')+'Candle 2',o:O,a:0,why:'Closes up, near its high, above the previous candle\u2019s high.'},
  {q:c([[5006.5,5007,5004,5004.75],[5004.75,5005.5,5004,5004.75]],'A doji: open and close both 5,004.75')+'Candle 2',o:O,a:1,why:'A doji shows no decision.'},
  {q:c([[5006.5,5007,5004.25,5004.75],[5004.75,5007.5,5002.75,5007.25]],'A candle with a long lower wick into the zone closes near its high at 5,007.25, above the previous high')+'Candle 2',o:O,a:0,why:'A long lower wick and a close near the high, above the previous high.'},
  {q:c([[5006.5,5007,5004,5004.75],[5004.75,5006,5004.25,5005.5]],'A small bullish candle closes at 5,005.50, in the middle of its range, below the previous high')+'Candle 2',o:O,a:1,why:'Too weak: a mid-range close that does not clear the previous high.'},
  {q:c([[5006.5,5007,5004,5004.75],[5004.75,5005,5000.5,5001]],'A bearish candle closes at 5,001, below the zone')+'Candle 2',o:O,a:1,why:'A close below the zone is invalidation, not confirmation.'},
  {q:c([[5007,5007.5,5004.5,5005],[5005,5008.5,5004.25,5008.25]],'A bullish engulfing candle: its body covers the previous candle\u2019s body and it closes at 5,008.25')+'Candle 2',o:O,a:0,why:'A bullish engulfing candle closing near its high.'}],done,'All six judged. Direction, a strong close, and a break of the previous high.');
},
'em-ltf'(el,done){
 const s=EMS.long,cs=s.cs.slice(0,18),ch=(z,a)=>fchart(cs,{w:460,h:220,levels:[[s.lh,'last lower high']],zones:[[z[0],z[1],'',z[2]]],aria:a}).svg;
 el.innerHTML=`${fchart(cs,{h:280,levels:[[s.lh,'last lower high '+fp(s.lh)]],zones:[[s.aoi[0],s.aoi[1],'1H demand zone (AOI)']],marks:[[s.SW,'sweep',false],[s.CH,'CHoCH']],aria:'Synthetic 3-minute chart: a decline into the 1H demand zone, a sweep to 5,001, a small base, then a rally that closes above the last lower high'}).svg}<p class="note">Synthetic 3-minute candles.</p><div id="elq"></div><div id="eln"></div>`;
 picks($('#elq'),[{q:`${ch([5007.5,5003.25,9],'Option A: zone around candles 10 and 11, before the sweep')}Option A`,o:['The LTF demand zone','Not the LTF demand zone'],a:1,why:'These candles came before the sweep; the CHoCH move did not start there.'},
  {q:`${ch([s.zone[0],s.zone[1],13],'Option B: zone around candles 14 and 15, the small base just before the rally')}Option B`,o:['The LTF demand zone','Not the LTF demand zone'],a:0,why:'The small base the CHoCH rally started from.'},
  {q:`${ch([5011,5008.5,16],'Option C: zone at the top of the rally')}Option C`,o:['The LTF demand zone','Not the LTF demand zone'],a:1,why:'That is the end of the rally, not where it started.'}],()=>{
  numQs($('#eln'),[['Proximal line (highest body in the base, candles 14 and 15)','The higher of the bodies',s.zone[0],''],['Distal line (lowest wick in the base)','The lower of the two lows',s.zone[1],'']],done,`LTF demand zone: ${fp(s.zone[1])} to ${fp(s.zone[0])}. Next, wait for a retest of it.`,'pts')});
 $('#eln').insertAdjacentHTML('beforebegin',`<p class="note">Base candles: ${s.cs.slice(13,15).map(ohlc).join('; ')}.</p>`);
},
'em-build'(el,done){
 const L=EMS.long,S=EMS.short,trade=x=>{const e=x.cs[x.CF][3],sw=x.side==='long'?Math.min(...x.cs.slice(x.SW,x.CF+1).map(c=>c[2])):Math.max(...x.cs.slice(x.SW,x.CF+1).map(c=>c[1])),st=x.side==='long'?Math.min(sw,x.zone[1])-.25:Math.max(sw,x.zone[1])+.25,r=Math.abs(e-st);return{e,st,r,tg:x.tgt,rr:+(Math.abs(x.tgt-e)/r).toFixed(2),sw}};
 const tl=trade(L),ts=trade(S);let k=0;const fin=()=>{k++;if(k===2)done()};
 const sec=(x,t,id)=>`<section class="tdl"><h3>${x.side==='long'?'Long':'Short'} setup</h3>${fchart(x.cs.slice(0,x.CF+1),{w:560,h:240,levels:[[x.tgt,x.tl+' '+fp(x.tgt)]],zones:[[x.zone[0],x.zone[1],'LTF zone',13]],marks:[[x.SW,'sweep',x.side!=='long'],[x.CF,'confirmation',x.side==='long']],aria:`Synthetic ${x.side} setup up to the confirmation candle`}).svg}<p class="note">Confirmation close ${fp(t.e)}. Sweep ${x.side==='long'?'low':'high'} ${fp(t.sw)}. LTF zone ${fp(Math.min(...x.zone))} to ${fp(Math.max(...x.zone))}. Target: the ${x.tl} at ${fp(x.tgt)}.</p><div id="${id}"></div></section>`;
 el.innerHTML=sec(L,tl,'ebl')+sec(S,ts,'ebs')+'<p class="note">Synthetic setups. The short is the long mirrored.</p>';
 const rows=(x,t)=>[['Entry price','The confirmation close',t.e,''],[`Stop price (one tick ${x.side==='long'?'below':'above'} the ${x.side==='long'?'lower':'higher'} of the sweep and the zone\u2019s distal line)`,x.side==='long'?'Lowest point minus 0.25':'Highest point plus 0.25',t.st,''],['Risk (points)','The distance from entry to stop',t.r,''],['Reward-to-risk (R), to 2 decimals','Distance to target \u00f7 risk',t.rr,'',.011]];
 numQs($('#ebl'),rows(L,tl),fin,`Long: entry ${fp(tl.e)}, stop ${fp(tl.st)}, risk ${tl.r} points, target ${fp(tl.tg)}: ${tl.rr}R. At least 2R, so the trade qualifies.`,'pts');
 numQs($('#ebs'),rows(S,ts),fin,`Short: entry ${fp(ts.e)}, stop ${fp(ts.st)}, risk ${ts.r} points, target ${fp(ts.tg)}: ${ts.rr}R. A mirror image of the long.`,'pts');
},
'em-ant'(el,done){
 const O=['Waited for the evidence','Anticipated'];
 picks(el,[
  {q:'Bought as soon as price touched the area of interest.',o:O,a:1,why:'No sweep, no CHoCH, no confirmation.'},
  {q:'Bought after the sweep, the CHoCH, a retest of the LTF zone and a valid confirmation candle.',o:O,a:0,why:'Every step of the sequence.'},
  {q:'Bought on the CHoCH candle itself, without waiting for a retest.',o:O,a:1,why:'The model waits for a retest and a confirmation candle in the LTF zone.'},
  {q:'Placed a buy limit order at the LTF zone right after the CHoCH, without waiting for a confirmation candle.',o:O,a:1,why:'Resting orders in the zone enter before confirmation. Some traders do this deliberately, but it is not this model.'},
  {q:'Shorted after a sweep of buy-side liquidity into a 1H supply zone, a CHoCH down, a retest of the LTF supply zone and a bearish confirmation candle.',o:O,a:0,why:'The full sequence, mirrored.'},
  {q:'Skipped a setup where every step appeared but the target was only 1.5R away.',o:['Followed the model','Anticipated'],a:0,why:'Not enough room: skipping is the model working.'}],done,'All six judged. Every skipped step turns evidence into a guess.');
},
'em-replay'(el,done){
 const R=[['A long setup',EMS.long],['A short setup',EMS.short],['A third setup',EMS.fail]];let r=0,i=6,over=false,shade=null;const ok=[];
 el.innerHTML=`<p class="k" id="erh" aria-live="polite"></p><p class="why" id="erx"></p><div id="erc"></div><p class="rd" id="err"></p><div class="presets" id="erb"></div><p class="why" id="erw" aria-live="polite"></p><p class="note">Synthetic 3-minute candles, revealed one at a time. You are graded on decisions, never on profit.</p>`;
 const x=()=>R[r][1];
 const draw=lines=>{const s=x();$('#erh').textContent=`Replay ${r+1} of 3: ${R[r][0]}. ${over?'Finished.':`The ${emt(i)} candle has just closed.`}`;$('#erx').textContent=`Context: 4H bias ${s.side==='short'?'bearish':'bullish'}. Area of interest: a 1H ${s.side==='short'?'supply':'demand'} zone at ${fp(Math.min(...s.aoi))} to ${fp(Math.max(...s.aoi))}.`;
  $('#erc').innerHTML=fchart(s.cs.slice(0,i+1),{h:280,levels:[[s.lh,'last '+(s.side==='short'?'higher low':'lower high')]],zones:[[s.aoi[0],s.aoi[1],'AOI'],...(lines||shade||[])],aria:'Replay: '+ohlc(s.cs[i])}).svg;$('#err').textContent=`${emt(i)} candle: ${ohlc(s.cs[i])}.`;
  $('#erb').innerHTML=over?(ok[r]?(r<2?'<button data-e="n">Next replay</button>':''):'<button data-e="a">Try this replay again</button>'):'<button data-e="w">Wait (next candle)</button><button class="btn ghost" data-e="l">Enter long</button><button class="btn ghost" data-e="s">Enter short</button>'};
 const why=s=>i<s.SW?'Price has not swept liquidity into the area yet.':i<s.CH?'There is a sweep, but no CHoCH yet.':i<s.RT?'There is a CHoCH, but price has not retested the lower-timeframe zone.':'Price is retesting the zone, but no confirmation candle has closed yet.';
 const end=(good,msg)=>{over=true;ok[r]=good;$('#erw').textContent=msg;draw();if(ok.filter(Boolean).length===3)done()};
 el.addEventListener('click',e=>{const a=e.target.closest('[data-e]')?.dataset.e;if(!a)return;const s=x();
  if(a==='n'){r++;i=6;over=false;shade=null;$('#erw').textContent='';draw();return}if(a==='a'){i=6;over=false;shade=null;$('#erw').textContent='';draw();return}
  if(a==='w'){if(s.side!=='none'&&i===s.CF){end(false,'That was the confirmation candle. Waiting past it means the planned entry has gone, and chasing later is off-plan. Try again.');return}
   i++;if(i>=s.cs.length-1){i=s.cs.length-1;if(s.side==='none')end(true,`Correct: no trade. Price swept into the area at ${emt(s.SW)}, but then closed below the area of interest at ${emt(15)}: invalidated before any CHoCH. Not trading was the right decision.`);else end(false,'The replay ended without the planned entry. Try again.');return}draw();return}
  const side=a==='l'?'long':'short';
  if(s.side==='none'){end(false,i<15?`No trade yet: ${why({SW:12,CH:99,RT:99})} In fact, this setup never completed. Try again.`:'The area of interest was invalidated: price closed below it. There is no setup to take. Try again.');return}
  if(side!==s.side){end(false,`That is against the ${s.side==='long'?'bullish':'bearish'} bias. Try again.`);return}
  if(i<s.CF){end(false,`Too early. ${why(s)} Try again.`);return}if(i>s.CF){end(false,'Late: the confirmation candle has passed. Try again.');return}
  const E=s.cs[i][3],sw=s.side==='long'?Math.min(...s.cs.slice(s.SW,s.CF+1).map(c=>c[2])):Math.max(...s.cs.slice(s.SW,s.CF+1).map(c=>c[1])),ST=s.side==='long'?Math.min(sw,s.zone[1])-.25:Math.max(sw,s.zone[1])+.25,k=s.cs.findIndex((c,j)=>j>i&&(s.side==='long'?c[1]>=s.tgt:c[2]<=s.tgt));
  i=k;shade=[[E,ST,'',s.CF,'var(--red)'],[s.tgt,E,'',s.CF,'#5b6670']];end(true,`Correct timing: sweep at ${emt(s.SW)}, CHoCH at ${emt(s.CH)}, retest at ${emt(s.RT)}, confirmation at ${emt(s.CF)}. ${s.side==='long'?'Long':'Short'} at ${fp(E)}, stop ${fp(ST)}, target ${fp(s.tgt)} (red shading: risk; grey: distance to target). The target was reached at ${emt(k)}: +${(Math.abs(s.tgt-E)/Math.abs(E-ST)).toFixed(2)}R (not graded).`)});
 draw();
}
});

/* ---------- Course 3 round 5: confluence and trade management ---------- */
/* three synthetic 15-minute paths after the same long entry at 5,000 with a stop at 4,995 (1R = 5 points) */
const MGP=(()=>{const P={trend:[[0,5000],[4,5006],[7,5002.5],[14,5016],[17,5011.5],[26,5022],[30,5019]],chop:[[0,5000],[3,5005.5],[6,4999],[10,5006.5],[14,5001],[18,5007],[22,4997.5],[26,5004],[30,5002]],reversal:[[0,5000],[4,5007.5],[8,4999],[11,4994],[30,4990]]};
 const o={};Object.entries(P).forEach(([k,A],i)=>{o[k]=bridgeCs(A,40+i,1.1,.8)});return o})();
const MGM=[['fixed2','Fixed target at 2R'],['fixed3','Fixed target at 3R'],['be3','Break-even at +1R, target 3R'],['part','Half off at +1R, then break-even, rest at 3R'],['trail','Trailing stop 1R below the highest high, no target']];
function manage(cs,m,E=5000,R=5){let st=E-R,hh=E,half=0,be=false;const tg={fixed2:E+2*R,fixed3:E+3*R,be3:E+3*R,part:E+3*R,trail:Infinity}[m];
 for(let k=0;k<cs.length;k++){const[,h,l,c]=cs[k];
  if(l<=st){const x=st,r=(x-E)/R;return{k,x,r:half?(half+r)/2:r,why:st===E?'stopped at break-even':st>E-R?'trailing stop hit':'stopped out'}}
  if(h>=tg){const r=(tg-E)/R;return{k,x:tg,r:half?(half+r)/2:r,why:'target reached'}}
  if(m==='part'&&!half&&h>=E+R){half=1}
  if((m==='be3'||m==='part')&&!be&&h>=E+R){be=true;st=Math.max(st,E)}
  if(m==='trail'){hh=Math.max(hh,h);st=Math.max(st,hh-R)}}
 const c=cs[cs.length-1][3],r=(c-E)/R;return{k:cs.length-1,x:c,r:half?(half+r)/2:r,why:'still open at the end: closed at the last price'}}
function rubricLab(el,C,Z,pre,end,qs,done,note){
 el.innerHTML=`<dl class="tkd rub">${C.map(c=>`<dt>${c[0]}</dt><dd>${c[1]}</dd>`).join('')}</dl>${Z.map((z,i)=>`<section class="tdl"><h3>${z[0]}</h3><p>${z[1]}</p><div class="rubg">${C.map((c,k)=>`<label class="pf" for="${pre}${i}${k}"><b>${c[0]}</b><select id="${pre}${i}${k}"><option value="">Score</option><option>2</option><option>1</option><option>0</option></select></label>`).join('')}</div><p class="rd" id="${pre}t${i}"></p></section>`).join('')}<div class="presets"><button id="${pre}c">Check scores</button></div><p class="why" id="${pre}w" aria-live="polite"></p><div id="${pre}q"></div><p class="note">${note}</p>`;
 $(`#${pre}c`).onclick=()=>{let bad=[],blank=0;Z.forEach((z,i)=>{let t=0;C.forEach((c,k)=>{const s=$(`#${pre}${i}${k}`),v=s.value;if(v==='')blank++;else{t+=+v;if(+v!==z[2][k])bad.push(`${z[0]}, ${c[0]}`)}s.classList.toggle('bad',v!==''&&+v!==z[2][k])});$(`#${pre}t${i}`).textContent=`Total: ${t} of ${C.length*2}`});
  const w=$(`#${pre}w`);if(blank){w.textContent=`${blank} boxes still empty.`;return}if(bad.length){w.textContent=`${bad.length} to check: ${bad.slice(0,3).join('; ')}${bad.length>3?'\u2026':''}. Reread each description against the rubric.`;return}
  w.textContent=end;$(`#${pre}c`).disabled=true;picks($(`#${pre}q`),qs,done,'Graded. A rubric ranks evidence; it never removes risk.')}}
Object.assign(LABS,{
'cf-matrix'(el,done){
 const F=[['tr','4H and 1H trends agree with the trade'],['lv','At a 4H or 1H key level'],['zn','At a fresh, high-quality zone'],['vp','At a volume profile level (POC, VAH or VAL)'],['lq','Liquidity swept into the area'],['ny','During the first three hours of the New York session'],['em','On the right side of the 1H 200 EMA']];
 const Sc=[['Setup 1','Long at a fresh 1H demand zone on a 4H level, in a 4H and 1H uptrend, after a sweep of equal lows at 10:15 a.m. Price is below the 1H 200 EMA. No news today. The next 1H high is 2.8R away.',['tr','lv','zn','lq','ny'],true],
  ['Setup 2','Long at a zone tested twice, in a 4H downtrend, at 1:30 p.m. It sits on yesterday\u2019s VAL. No sweep. No news. The target is 2.2R away.',['vp'],true],
  ['Setup 3','Short at a fresh 1H supply zone on a 4H level and yesterday\u2019s VAH, in a 4H and 1H downtrend, after a sweep of the Asia high at 9:55 a.m., below the 200 EMA. An inflation report is due at 10:00 a.m.',['tr','lv','zn','vp','lq','ny','em'],false]];
 S.confl3=S.confl3||{w:{tr:2,lv:1,zn:1,vp:1,lq:1,ny:1,em:0},min:5};const M=S.confl3;
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Evidence</th><th>Weight</th></tr></thead><tbody>${F.map(f=>`<tr><td><label for="cmw${f[0]}">${f[1]}</label></td><td><select id="cmw${f[0]}">${[2,1,0].map(v=>`<option${M.w[f[0]]===v?' selected':''}>${v}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div><label class="pf" for="cmm"><b>Minimum score to trade</b><input id="cmm" class="num" inputmode="numeric" value="${M.min}"></label><p class="note">Two filters always apply, whatever the score: the target must be at least 2R away, and no trade within 15 minutes of a high-impact release.</p><div class="presets"><button id="cmc">Save and apply my matrix</button></div><p class="why" id="cmx" aria-live="polite"></p><div id="cmq"></div>`;
 $('#cmc').onclick=()=>{F.forEach(f=>M.w[f[0]]=+$('#cmw'+f[0]).value);const tot=F.reduce((a,f)=>a+M.w[f[0]],0),used=F.filter(f=>M.w[f[0]]>0).length,mn=Math.round(pnum($('#cmm').value));
  if(used<3){$('#cmx').textContent='Give at least three kinds of evidence a weight above 0.';return}if(!(mn>=1&&mn<=tot)){$('#cmx').textContent=`Choose a minimum between 1 and ${tot}, your maximum possible score.`;return}
  M.min=mn;save();const sc=Sc.map(s=>s[2].reduce((a,k)=>a+M.w[k],0));$('#cmx').textContent=`Saved. Maximum score ${tot}, minimum ${mn}. Scores: ${Sc.map((s,i)=>`${s[0]} ${sc[i]}`).join(', ')}.`;
  picks($('#cmq'),Sc.map((s,i)=>{const pass=s[3],t=pass&&sc[i]>=mn;return{q:`<b>${s[0]}</b> (your score ${sc[i]} of ${tot}). ${s[1]}`,o:['Trade','Skip'],a:t?0:1,why:!pass?'The news filter vetoes it, whatever the score.':t?`${sc[i]} meets your minimum of ${mn}, and both filters pass.`:`${sc[i]} is below your minimum of ${mn}.`}}),done,'All three decided by your own matrix. Your matrix is saved with your progress.')};
},
'cf-compare'(el,done){
 const O=['Setup A','Setup B'];
 picks(el,[
  {q:'<b>A:</b> long at a fresh 1H demand zone in a 4H uptrend, after a sweep of equal lows. <b>B:</b> long at the same kind of zone in a 4H uptrend, with no sweep, at midday.',o:O,a:0,why:'A adds liquidity and timing evidence.'},
  {q:'<b>A:</b> short at a 4H supply zone, in a 4H uptrend, target 3R. <b>B:</b> short at a 4H supply zone that lines up with yesterday\u2019s VAH, in a 4H downtrend, target 2.5R.',o:O,a:1,why:'B is trend-following with profile confluence. A is countertrend; a bigger target does not add evidence.'},
  {q:'<b>A:</b> long ORB breakout running out of a 4H demand zone in a 4H uptrend. <b>B:</b> long ORB breakout running straight into a 4H supply zone 4 points away.',o:O,a:0,why:'B has no room and runs into opposing supply.'}],done,'All three compared. Different kinds of evidence beat a bigger target.');
},
'cf-conflict'(el,done){
 picks(el,[
  {q:'A long setup: (1) 4H uptrend; (2) fresh 1H demand zone; (3) sweep of the Asia low; (4) price below a falling 1H 200 EMA. Which conflicts?',o:['1','2','3','4'],a:3,why:'Below a falling 200 EMA points down.'},
  {q:'A short setup: (1) 4H downtrend; (2) at yesterday\u2019s VAH; (3) a CHoCH up on the 5m; (4) sweep of equal highs. Which conflicts?',o:['1','2','3','4'],a:2,why:'A CHoCH up is evidence for buyers, against a short.'},
  {q:'A long setup: (1) at a 4H key level; (2) the zone has been tested three times; (3) 1H uptrend; (4) 10:05 a.m. New York. Which conflicts?',o:['1','2','3','4'],a:1,why:'A worn-out zone is weak evidence.'},
  {q:'A short setup: (1) 1H supply zone; (2) 4H downtrend; (3) bearish confirmation candle; (4) the next opposing level is 1.2R away. Which conflicts?',o:['1','2','3','4'],a:3,why:'Not enough room: the 2R filter vetoes it.'}],done,'All four found. Conflicts are normal; weigh them against your matrix.');
},
'cf-rubric'(el,done){
 rubricLab(el,[['Alignment','2: 4H, 1H and entry signal agree \u00b7 1: 4H neutral \u00b7 0: against the 4H'],['Location','2: fresh zone on a key level \u00b7 1: one of the two \u00b7 0: neither'],['Liquidity','2: swept a clear pool \u00b7 1: a minor swing \u00b7 0: no sweep'],['Confirmation','2: full sequence with a valid candle \u00b7 1: CHoCH but weak candle \u00b7 0: no confirmation'],['Room','2: 3R or more \u00b7 1: 2R to 3R \u00b7 0: under 2R']],
  [['Setup A','In a 4H, 1H and 3m uptrend. A fresh zone on a 4H key level. Swept equal lows. Full sequence with a bullish engulfing confirmation. The next level is 3.4R away.',[2,2,2,2,2]],
   ['Setup B','The 4H is ranging; the 1H and 3m point up. A fresh zone, but on no key level. Swept a minor swing low. CHoCH, then a small mid-range confirmation candle. The target is 2.3R away.',[1,1,1,1,1]],
   ['Setup C','Against a 4H downtrend. A zone tested twice, on a 4H key level. No sweep. Full sequence with a valid confirmation candle. The target is 1.6R away.',[0,1,0,2,0]]],
  'cf','All 15 scores correct: A 10, B 5, C 3.',
  [{q:'Your plan grades 9 to 10 as A (take), 6 to 8 as B (take at half size), under 6 as C (skip). Grade Setup B.',o:['A','B','C'],a:2,why:'5 is under 6: skip.'},{q:'Setup C scores 2 on confirmation. Can it still be taken?',o:['No: room is under 2R, which vetoes it anyway','Yes, confirmation is all that matters'],a:0,why:'A filter vetoes it whatever the score.'}],done,'Hypothetical setups for practice. A higher score means more evidence, never a guarantee.');
},
'cf-room'(el,done){
 const T=[['Long','5,010','5,006','5,021 (1H swing high)',2.75],['Long','5,010','5,004','5,017 (equal highs)',1.17],['Short','4,980','4,985','4,968 (previous day low)',2.4],['Short','4,980','4,983.50','4,975 (yesterday\u2019s VAL)',1.43]];
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Setup</th><th>Side</th><th>Entry</th><th>Stop</th><th>Next opposing level</th></tr></thead><tbody>${T.map((t,i)=>`<tr><td>${i+1}</td><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td></tr>`).join('')}</tbody></table></div><p class="note">Hypothetical setups.</p><div id="crn"></div><div id="crq"></div>`;
 numQs($('#crn'),T.map((t,i)=>[`Setup ${i+1}: R to the next level, to 2 decimals`,'Distance to the level \u00f7 distance to the stop',t[4],'Divide the distance to the level by the distance to the stop.',.011]),()=>{
  picks($('#crq'),T.map((t,i)=>({q:`Setup ${i+1}: ${t[4]}R of room.`,o:['Take it (if the rest of the evidence agrees)','Skip: under 2R'],a:t[4]>=2?0:1,why:t[4]>=2?'At least 2R of room.':'Price is likely to react at the level before reaching 2R.'})),done,'All four decided. Room is a filter: no room, no trade.')},'Calculated.','R');
},
'mg-sim'(el,done){
 const TR=[['Trade 1',MGP.trend],['Trade 2',MGP.reversal]],E=5000,R=5;let t=0,k=0,st=E-R,half=false,be=false,res=[],over=false;
 el.innerHTML=`<p class="mplan"><b>Written plan.</b> Long 2 MES at 5,000.00, stop 4,995.00 (1R = 5 points), target 5,015.00 (3R). When a candle reaches +1R (5,005.00): take half off at 5,005.00 and move the stop on the rest to break-even.</p><p class="k" id="msh" aria-live="polite"></p><div id="msc"></div><p class="rd" id="msr"></p><div class="presets" id="msb"></div><p class="why" id="msw" aria-live="polite"></p><p class="note">Synthetic 15-minute candles. Graded on following the plan, not on profit.</p>`;
 const cs=()=>TR[t][1],due=()=>!over&&cs().slice(0,k+1).some(c=>c[1]>=E+R);
 const draw=()=>{const c=cs();$('#msh').textContent=`${TR[t][0]} of 2. ${over?'Closed.':`Candle ${k+1} has closed.`} Open: ${half?'1 contract':'2 contracts'}. Stop: ${fp(st)}.`;
  $('#msc').innerHTML=fchart(c.slice(0,k+1),{h:innerWidth<600?380:260,levels:[...(st===E?[[E,'entry and stop 5,000']]:[[E,'entry 5,000'],[st,'stop '+fp(st)]]),[E+3*R,'target 5,015']],aria:'Trade replay: '+ohlc(c[k])}).svg;$('#msr').textContent=`Candle ${k+1}: ${ohlc(c[k])}.`;
  $('#msb').innerHTML=over?(t<1?'<button data-m="n">Next trade</button>':''):'<button data-m="w">Next candle</button><button class="btn ghost" data-m="h"'+(half?' disabled':'')+'>Take half off at 5,005</button><button class="btn ghost" data-m="b"'+(be?' disabled':'')+'>Move stop to break-even</button>'};
 const fin=(r,msg)=>{over=true;res[t]=r;$('#msw').textContent=msg;draw();if(res.length===2&&res.every(x=>x!=null))done()};
 el.addEventListener('click',e=>{const a=e.target.closest('[data-m]')?.dataset.m;if(!a)return;const w=$('#msw');
  if(a==='n'){t=1;k=0;st=E-R;half=be=over=false;w.textContent='';draw();return}
  if(a==='h'||a==='b'){if(!due()){w.textContent='Not yet: price has not reached +1R. The plan acts only at +1R.';return}if(a==='h')half=true;else{be=true;st=E}w.textContent=a==='h'?'Half off at 5,005.00: +1R banked on one contract.':'Stop moved to 5,000.00.';draw();return}
  if(due()&&!(half&&be)){w.textContent=`The plan says act now: ${[!half&&'take half off',!be&&'move the stop to break-even'].filter(Boolean).join(' and ')}.`;return}
  k++;const c=cs()[k],h1=half?.5:0;w.textContent='';
  if(c[2]<=st){const r=h1*1+(1-h1)*((st-E)/R);fin(r,`Stopped at ${fp(st)}. Result: ${r>=0?'+':''}${r.toFixed(2)}R${st===E?': the half taken at +1R is the whole result, and the trade could no longer lose':''}. You followed the plan.`);return}
  if(c[1]>=E+3*R){const r=h1*1+(1-h1)*3;fin(r,`Target reached at 5,015.00. Result: +${r.toFixed(2)}R (half at +1R, half at +3R). You followed the plan.`);return}
  if(k>=cs().length-1){const r=h1+(1-h1)*((c[3]-E)/R);fin(r,`Closed at the end at ${fp(c[3])}: ${r.toFixed(2)}R.`);return}draw()});
 draw();
},
'mg-part'(el,done){
 numQs(el,[['Half at +1R, the other half at +3R','Average the two halves',2,''],['Half at +1R, the rest stopped at break-even','One half +1R, one half 0R',.5,''],['Half at +1R, the rest stopped at the original stop (stop never moved)','One half +1R, one half \u22121R',0,''],['A third at +1R, a third at +2R, the last third stopped at break-even','Average the three thirds',1,'']],()=>{
  const q=document.createElement('div');el.appendChild(q);picks(q,[{q:'Without a partial or a break-even stop, how would the second trade (stopped at break-even) have ended?',o:['At \u22121R or 0R, depending on the stop','At +3R','At +1R'],a:0,why:'The partial is what turned it into a small win.'},{q:'What is the cost of taking half at +1R?',o:['Full winners pay less: +2R instead of +3R','There is no cost','It increases risk'],a:0,why:'Smoother results, smaller wins.'}],done,'Partials trade some upside for steadier results.')},'All four calculated.','R');
},
'mg-trail'(el,done){
 const N={trend:'Trend',chop:'Chop',reversal:'Reversal'},K=Object.keys(MGP),res=K.map(p=>({p,f:manage(MGP[p],'fixed2'),t:manage(MGP[p],'trail')})),better=res.filter(x=>x.t.r>x.f.r).map(x=>N[x.p]);
 el.innerHTML=`<div class="mtl">${res.map(x=>`<div><p class="k">${N[x.p]}</p>${fchart(MGP[x.p],{w:420,h:200,levels:[[5000,'entry'],[4995,'stop'],[5010,'2R']],marks:[[x.t.k,'trail exit',false]],aria:`${N[x.p]} path; the trailing stop exits at candle ${x.t.k+1}`}).svg}<p class="rd">Fixed 2R: ${x.f.r>=0?'+':''}${x.f.r.toFixed(2)}R (${x.f.why}). Trailing: ${x.t.r>=0?'+':''}${x.t.r.toFixed(2)}R (${x.t.why}).</p></div>`).join('')}</div><p class="note">Synthetic 15-minute paths after the same long entry. The trailing stop stays 1R below the highest high.</p><div id="mtq"></div>`;
 const opts=['Trend only','Trend and reversal','Chop and reversal','All three'],ans=opts.findIndex(o=>o.toLowerCase()===(better.length===3?'all three':better.length===1?better[0].toLowerCase()+' only':better.join(' and ').toLowerCase()));
 picks($('#mtq'),[{q:'On which paths did the trailing stop beat the fixed 2R target?',o:opts,a:ans,why:`${better.join(' and ')}.`},
  {q:'Why did the trailing stop end positive on the reversal path?',o:['Price rose first; the stop followed it up and exited before the drop','It moved the stop down','It took a partial'],a:0,why:'A trailing stop never moves down.'},
  {q:'Why did the trailing stop do worse in chop?',o:['Small swings hit it early, before price drifted higher','It has a fixed target','Chop always loses'],a:0,why:'Trails give some back on every swing.'}],done,'All three answered. Each exit suits some paths and not others.');
},
'mg-expo'(el,done){
 const O=['Within the limits','Excess exposure'];
 el.innerHTML=`<p class="mplan"><b>Exposure rule.</b> At most $100 of risk per trade. At most $150 of open risk across all positions. Treat MES, MNQ and MYM as one market: they usually move together.</p><div id="meq"></div>`;
 picks($('#meq'),[
  {q:'Long 1 MES risking $100 and long 1 MNQ risking $100, at the same time.',o:O,a:1,why:'$200 of open risk on what is really one bet.'},
  {q:'Long 1 MES risking $60 and long 1 MNQ risking $60.',o:O,a:0,why:'$120 combined, under $150.'},
  {q:'Long 1 MES risking $100. Price falls, and you add a second MES at a lower price with the same stop, raising the risk to $175.',o:O,a:1,why:'Averaging down: $175 of open risk on a losing idea.'},
  {q:'Long 1 MES risking $100. At +1R you add a second MES and move both stops so total open risk is $90.',o:O,a:0,why:'Scaling into a winner, with open risk still under $100.'},
  {q:'Long 1 MES risking $80 and long 1 MYM risking $80.',o:O,a:1,why:'$160 on correlated markets is over the $150 limit.'}],done,'All five judged. Count correlated positions together.');
},
'mg-cmp'(el,done){
 const N={trend:'Trend',chop:'Chop',reversal:'Reversal'},K=Object.keys(MGP),got={};let p='trend',m='fixed2',asked=false;
 el.innerHTML=`<div class="lab"><div class="ctl"><label class="pf" for="mcp"><b>Price path</b><select id="mcp">${K.map(k=>`<option value="${k}">${N[k]}</option>`).join('')}</select></label><label class="pf" for="mcm"><b>Method</b><select id="mcm">${MGM.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select></label><div class="presets"><button id="mcr">Run this method</button><button class="btn ghost" id="mca">Run every method on this path</button></div></div><div><p class="rd" id="mcx" aria-live="polite"></p></div></div><div id="mcc"></div><div class="scroll"><table class="stack" id="mct"></table></div><p class="note">Synthetic 15-minute paths. Every method enters long at 5,000 with a stop at 4,995 (1R = 5 points). A trade still open at the end is closed at the last price.</p><div id="mcq"></div>`;
 const fr=r=>r==null?'\u2013':(r>=0?'+':'')+r.toFixed(2)+'R';
 const tab=()=>{$('#mct').innerHTML=`<thead><tr><th>Method</th>${K.map(k=>`<th>${N[k]}</th>`).join('')}<th>Total</th></tr></thead><tbody>${MGM.map(([id,t])=>{const v=K.map(k=>got[k+id]);return`<tr><td>${t}</td>${v.map(x=>`<td>${fr(x?.r)}</td>`).join('')}<td>${v.every(Boolean)?fr(v.reduce((a,x)=>a+x.r,0)):'\u2013'}</td></tr>`}).join('')}</tbody>`};
 const run=(pp,mm)=>{const r=manage(MGP[pp],mm);got[pp+mm]=r;return r};
 const show=r=>{const t={fixed2:5010,fixed3:5015,be3:5015,part:5015,trail:null}[m];$('#mcc').innerHTML=fchart(MGP[p],{h:innerWidth<600?420:260,levels:[[5000,'entry'],[4995,'stop'],...(t?[[t,'target']]:[])],marks:[[r.k,'exit',r.x<5000]],aria:`${N[p]} path, exit at candle ${r.k+1}`}).svg;$('#mcx').textContent=`${N[p]}, ${MGM.find(x=>x[0]===m)[1]}: exit at ${fp(r.x)}, candle ${r.k+1} (${r.why}). Result ${fr(r.r)}.`};
 const check=()=>{tab();if(asked||Object.keys(got).length<15)return;asked=true;const tot=MGM.map(([id])=>[id,K.reduce((a,k)=>a+got[k+id].r,0)]),worst=tot.reduce((a,b)=>b[1]<a[1]?b:a),bestOn=K.map(k=>Math.max(...MGM.map(([id])=>got[k+id].r))),all=MGM.some(([id])=>K.every((k,i)=>got[k+id].r===bestOn[i]));
  picks($('#mcq'),[{q:'Did any single method do best on all three paths?',o:['No','Yes'],a:all?1:0,why:'Each method suits some prices and not others.'},{q:'Which method had the lowest total?',o:MGM.map(x=>x[1]),a:MGM.findIndex(x=>x[0]===worst[0]),why:`${MGM.find(x=>x[0]===worst[0])[1]}: ${fr(worst[1])}.`},{q:'Three of the methods finish within about 0.05R of each other. What would you need before choosing one?',o:['Many backtested trades of your own setup, compared on identical prices','Nothing: pick the top total','One more trade'],a:0,why:'Three paths show how methods differ, not which is better.'}],done,'Compared. Management changes outcomes as much as entries do.')};
 $('#mcp').onchange=e=>p=e.target.value;$('#mcm').onchange=e=>m=e.target.value;
 $('#mcr').onclick=()=>{show(run(p,m));check()};$('#mca').onclick=()=>{MGM.forEach(([id])=>run(p,id));show(got[p+m]);check()};
 tab();
}
});

/* ---------- Course 3 round 6: trading system and capstone ---------- */
const SEG=(k,o,cur)=>`<div class="seg" role="group">${o.map(x=>`<button type="button" data-sg="${k}" data-v="${x[0]}" aria-pressed="${cur===x[0]}">${x[1]}</button>`).join('')}</div>`;
const SESS=[['asia','Asia (6 p.m. to 3 a.m. ET)','no'],['lon','London (3 to 8 a.m. ET)','watch'],['nyo','New York open (9:30 to 11:30 a.m. ET)','full'],['nym','New York midday (11:30 a.m. to 2 p.m. ET)','watch'],['nyc','New York afternoon (2 to 4 p.m. ET)','watch']];
const SOPT=[['full','Trade, full size'],['half','Trade, half size'],['watch','Watch and mark levels only'],['no','No trading']];
/* synthetic 40-trade log for the evaluation report */
const RLOG=(()=>{const r=seeded(311),a=[...Array(15).fill(2),...Array(20).fill(-1),...Array(5).fill(0)];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}let eq=0,pk=0,dd=0;const curve=[0];a.forEach(x=>{eq+=x;curve.push(eq);pk=Math.max(pk,eq);dd=Math.max(dd,pk-eq)});return{a,curve,dd}})();
/* exam scenarios: the Module 8 shape, moved, scaled and mirrored, with different context */
function emScen(type,r){const sc=r()<.5?1:2,off=4800+Math.floor(r()*17)*25,mir=type==='S'?true:type==='L'||type==='F'||type==='C'?false:r()<.5,base=type==='F'?EMS.fail:EMS.long;
 const T=v=>mir?off-(v-5010)*sc:off+(v-5010)*sc,cs=base.cs.map(c=>mir?[T(c[0]),T(c[2]),T(c[1]),T(c[3])]:c.map(T));
 const side=mir?'short':'long',inst=r()<.5?'MES':'MNQ',pv=inst==='MES'?5:2,L=EMS.long,CF=L.CF;
 const E=T(L.cs[CF][3]),ext=mir?Math.max(...cs.slice(L.SW,CF+1).map(c=>c[1])):Math.min(...cs.slice(L.SW,CF+1).map(c=>c[2])),dz=T(L.zone[1]),st=mir?Math.max(ext,dz)+.25:Math.min(ext,dz)-.25,D=Math.abs(E-st);
 const trendUp=type==='C'?mir:!mir,tg=type==='R'?Math.round((mir?E-1.6*D:E+1.6*D)*4)/4:T(L.tgt),room=Math.abs(tg-E)/D>=2,valid=type==='L'||type==='S';
 return{type,cs,side,mir,inst,pv,E,st,D,tg,room,trendUp,valid,news:type==='N',aoi:[T(L.aoi[0]),T(L.aoi[1])],lh:T(L.lh),CF,size:Math.floor(100/(D*pv))}}
Object.assign(LABS,{
'sy-flow'(el,done){
 const Q=['Is it one of my sessions, with no high-impact news within 15 minutes?','Am I under my daily loss limit and maximum number of trades?','What is the 4H and 1H bias: trend up, trend down, or range?','Is price at one of my marked areas of interest?','Has the full entry sequence appeared: sweep, CHoCH, retest, confirmation?','Do the required confluences pass, with at least 2R of room?','Does at least one contract fit my risk limit?'];
 el.innerHTML=`<div id="sfo"></div><div id="sfq"></div>`;
 ordering($('#sfo'),Q,'syflow',()=>{const O=[...Q.map((_,i)=>'Stops at check '+(i+1)),'Passes every check: trade'];
  $('#sfq').insertAdjacentHTML('beforebegin','<p class="note">Now trace each situation through the flowchart above. Each one stops at the first check it fails.</p>');
  picks($('#sfq'),[{q:'10:15 a.m. You have already lost 2R today, your daily limit. A perfect setup appears.',o:O,a:1,why:'The daily limit comes before any analysis.'},
   {q:'10:40 a.m. Price is in the middle of the 1H range, far from your marked areas. A 3m CHoCH appears.',o:O,a:3,why:'Not at an area of interest: no trade, whatever the 3m shows.'},
   {q:'At your demand zone, in a 4H uptrend, the full sequence appears, but the next opposing level is 1.5R away.',o:O,a:5,why:'Room is a required confluence.'},
   {q:'9:50 a.m., no news, under all limits, 4H uptrend, at your zone, full sequence, 2.4R of room, and two MES fit your risk limit.',o:O,a:7,why:'Every check passes.'}],done,'All four traced. The flowchart makes most decisions before you ever look for an entry.')},'All seven in order. The first two checks can stop the day before any analysis.');
},
'sy-play'(el,done){
 const O=['Trend playbook','Range playbook','Both'];
 picks(el,[
  {q:'Only trade in the direction of the 4H trend.',o:O,a:0,why:'Trend-following.'},
  {q:'Buy near the range low; sell near the range high.',o:O,a:1,why:'Edge to edge.'},
  {q:'Target the opposite edge of the range.',o:O,a:1,why:'Range target.'},
  {q:'Target the next swing beyond the current trend leg.',o:O,a:0,why:'Trend target.'},
  {q:'No trades in the middle third of the range.',o:O,a:1,why:'Mid-range is no-man\u2019s land.'},
  {q:'Enter on pullbacks to demand zones after a BOS.',o:O,a:0,why:'Trend continuation.'},
  {q:'Wait for a sweep, CHoCH, retest and confirmation candle.',o:O,a:2,why:'The entry model applies to both.'},
  {q:'Stop one tick beyond the sweep or the zone\u2019s distal line.',o:O,a:2,why:'Stop placement is shared.'},
  {q:'If price closes outside the range and is accepted there, stop using this playbook.',o:O,a:1,why:'Acceptance outside ends the range.'}],done,'All nine sorted. Shared rules keep your two playbooks consistent.');
},
'sy-sess'(el,done){
 S.sysess=S.sysess||Object.fromEntries(SESS.map(s=>[s[0],s[2]]));const R=S.sysess;
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Session</th><th>My rule</th></tr></thead><tbody>${SESS.map(s=>`<tr><td><label for="ss_${s[0]}">${s[1]}</label></td><td><select id="ss_${s[0]}">${SOPT.map(o=>`<option value="${o[0]}"${R[s[0]]===o[0]?' selected':''}>${o[1]}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div><p class="note">The suggested starting rules follow where the setups in this course were practised: the New York open. Change them if you like.</p><div class="presets"><button id="ssc">Save and apply my rules</button></div><p class="why" id="ssw" aria-live="polite"></p><div id="ssq"></div>`;
 $('#ssc').onclick=()=>{SESS.forEach(s=>R[s[0]]=$('#ss_'+s[0]).value);if(!SESS.some(s=>R[s[0]]==='full'||R[s[0]]==='half')){$('#ssw').textContent='Choose at least one session where you trade.';return}save();$('#ssw').textContent='Saved with your progress. Your playbook in Module 12 will use these rules.';
  const O=SOPT.map(o=>o[1]),ix=k=>SOPT.findIndex(o=>o[0]===R[k]);
  picks($('#ssq'),[{q:'A full entry-model setup completes at 10:20 a.m. ET. What does your rule allow?',o:O,a:ix('nyo'),why:'Your New York open rule.'},
   {q:'The same setup completes at 12:45 p.m. ET.',o:O,a:ix('nym'),why:'Your New York midday rule.'},
   {q:'The same setup completes at 4:30 a.m. ET.',o:O,a:ix('lon'),why:'Your London rule.'},
   {q:'A setup completes at 9:58 a.m. ET, with an inflation report due at 10:00 a.m.',o:O,a:3,why:'The news filter overrides every session rule.'}],done,'All four applied. Session rules turn \u201cshould I trade now?\u201d into a lookup.')};
},
'sy-var'(el,done){
 const O=['A fair test of one variable','Changes more than one thing'];
 picks(el,[
  {q:'Version B: target 3R instead of 2R. Same trades, same entries, same stops.',o:O,a:0,why:'Only the target changes.'},
  {q:'Version B: target 3R, and the stop beyond the zone instead of beyond the sweep.',o:O,a:1,why:'Two changes: you cannot tell which mattered.'},
  {q:'Version A tested on January\u2019s charts, version B on February\u2019s.',o:O,a:1,why:'The data changed as well as the rules.'},
  {q:'Version B: adds a rule that price must be on the right side of the 1H 200 EMA. Everything else the same, same charts.',o:O,a:0,why:'One filter added.'},
  {q:'Version B: adds a session filter and removes the sweep requirement.',o:O,a:1,why:'Two changes at once.'},
  {q:'Version B made 4R more than version A over 30 trades. What should come next?',o:['Forward test both on new data before switching','Switch at once: it is proven','Change the stop too, to improve it further'],a:0,why:'30 trades is a small sample; confirm on unseen data.'}],done,'All six answered. One change, same data, then confirm on new data.');
},
'sy-report'(el,done){
 const {a,curve,dd}=RLOG,W=640,H=200,L=40,mx=Math.max(...curve),mn=Math.min(...curve),sx=i=>L+i*(W-L-10)/(curve.length-1),sy=v=>10+(mx-v)*(H-30)/(mx-mn||1);
 const grid=[];for(let v=Math.ceil(mn);v<=mx;v+=2)grid.push(v);
 const svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Synthetic equity curve of 40 trades, in R"><title>Synthetic equity curve of 40 trades, in R</title>${grid.map(v=>`<line x1="${L}" x2="${W-10}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text class="tk" x="${L-6}" y="${sy(v)+4}" text-anchor="end">${v}R</text>`).join('')}<polyline fill="none" stroke="var(--accink)" stroke-width="2.5" points="${curve.map((v,i)=>`${sx(i)},${sy(v)}`).join(' ')}"/><text class="tk" x="${L}" y="${H-4}">Trade 0</text><text class="tk" x="${W-10}" y="${H-4}" text-anchor="end">Trade 40</text></svg>`;
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Trades</th><th>Wins (+2R)</th><th>Losses (\u22121R)</th><th>Break-even (0R)</th></tr></thead><tbody><tr><td>40</td><td>15</td><td>20</td><td>5</td></tr></tbody></table></div><p class="k">Trade results in order</p><p class="rd">${a.map((x,i)=>`${i+1}: ${x>0?'+':''}${x}R`).join(' \u00b7 ')}</p>${svg}<p class="note">A synthetic trade log for practice. Not the results of any real system.</p><div id="srn"></div><div id="srq"></div>`;
 numQs($('#srn'),[['Win rate (%)','Wins \u00f7 trades \u00d7 100',37.5,'15 \u00f7 40 \u00d7 100.',.06],['Expectancy (R per trade), to 2 decimals','Total R \u00f7 trades',.25,'Total R is 30 \u2212 20 = +10R.',.006],['Profit factor, to 2 decimals','Gross wins \u00f7 gross losses',1.5,'30R \u00f7 20R.',.006],['Maximum drawdown (R)','The largest fall from a peak to a later low on the curve',dd,'Find the biggest drop from any high point to a later low.']],()=>{
  picks($('#srq'),[{q:'The win rate is under 40%. Is the system losing?',o:['No: wins are twice the size of losses, so expectancy is positive','Yes: most trades lose'],a:0,why:'Expectancy, not win rate, decides.'},
   {q:'Is 40 trades enough to trust these numbers?',o:['No: it is a small sample, and results could be luck','Yes, 40 is plenty'],a:0,why:'Much larger samples, and a forward test, are needed.'},
   {q:'The rules were chosen as the best of 15 versions tried on these same 40 trades. What is the main risk?',o:['Overfitting','Too few rules','None'],a:0,why:'Best-of-many on the same data looks good by luck.'},
   {q:`A ${dd}R drawdown happened even with positive expectancy. What does that mean for planning?`,o:['Expect losing streaks; size so that a drawdown like this is survivable','It will never happen again','Stop using stops'],a:0,why:'Drawdowns are normal; risk per trade must allow for them.'}],done,'Report complete. A positive result on a small, tuned sample is a reason to keep testing, not to trust it.')},'All four calculated.','R');
},
'cp-play'(el,done){
 S.play3=S.play3||{};const P=S.play3,c3=S.confl3,ss=S.sysess,tp=S.tplan||{};
 const F=[['tr','4H and 1H trends agree'],['lv','4H or 1H key level'],['zn','Fresh, high-quality zone'],['vp','Volume profile level'],['lq','Liquidity swept into the area'],['ny','First three hours of New York'],['em','Right side of the 1H 200 EMA']];
 if(P.inst==null&&tp.inst)P.inst=tp.inst;if(P.risk==null&&tp.risk)P.risk=tp.risk;if(P.acct==null&&tp.acct)P.acct=tp.acct;
 if(P.sess==null&&ss)P.sess=SESS.map(s=>`${s[1]}: ${SOPT.find(o=>o[0]===ss[s[0]])[1]}`).join('\n');
 if(P.opt==null&&c3)P.opt=F.filter(f=>c3.w[f[0]]>0).map(f=>`${f[1]} (${c3.w[f[0]]})`).join('\n')+`\nMinimum score: ${c3.min}`;
 if(P.routine==null)P.routine='1. 4H: trend, key levels, zones\n2. 1H: trend or range, zones, swings\n3. Mark profile levels and liquidity pools\n4. Mark one or two areas of interest\n5. Check the calendar and room';
 const txt=(k,l,ph,rows)=>`<label class="pf" for="cp_${k}"><b>${l}</b><textarea id="cp_${k}" data-k="${k}" rows="${rows||3}" placeholder="${ph}">${esc(P[k]||'')}</textarea></label>`;
 const num=(k,l,ph)=>`<label class="pf" for="cp_${k}"><b>${l}</b><input id="cp_${k}" class="num" data-k="${k}" inputmode="decimal" placeholder="${ph}" value="${esc(P[k]||'')}"></label>`;
 const sec=(i,t,b)=>`<section class="pls" id="cps${i}"><h3><span class="pnum" aria-hidden="true">${i}</span>${t} <small class="pst" id="cpst${i}"></small></h3>${b}</section>`;
 el.innerHTML=`<p class="note">A playbook for simulated trading only. Do not enter account numbers or passwords. Sections that use your earlier work are filled in for you; change anything.</p>
 ${sec(1,'Markets and sessions',`<p class="k">Instrument</p>${SEG('inst',[['MES','MES'],['MNQ','MNQ'],['MGC','MGC']],P.inst)}${txt('sess','My session rules (one per line)','New York open: trade, full size',5)}`)}
 ${sec(2,'Analysis routine',txt('routine','My top-down routine, in order','1. 4H trend and levels',5))}
 ${sec(3,'Playbooks and confluence',`<p class="k">Which playbooks will I use?</p>${SEG('books',[['trend','Trend only'],['both','Trend and range']],P.books)}${txt('req','Required confluences (all must pass)','4H alignment\nFull entry sequence\nAt least 2R of room')}${txt('opt','Optional confluences and weights','Volume profile level (1)')}`)}
 ${sec(4,'Entry model',`${SEG('entry',[['full','Sweep, CHoCH, LTF zone, retest, confirmation close'],['nosweep','The same, but a sweep is optional']],P.entry)}${txt('cand','What counts as a valid confirmation candle','Closes in my direction, near its extreme, beyond the previous candle\u2019s high or low',2)}`)}
 ${sec(5,'Risk and management',`<div class="pf2">${num('acct','Practice account size ($)','10000')}${num('risk','Risk per trade (%)','1')}</div>${SEG('mgmt',MGM.map(m=>[m[0],m[1]]),P.mgmt)}<label class="pc"><input type="checkbox" data-k="nowiden"${P.nowiden?' checked':''}> I will never widen a stop or average down</label>`)}
 ${sec(6,'Limits and no-trade conditions',`<div class="pf2">${num('lim','Daily loss limit (R)','2')}${num('max','Maximum trades per day','2')}${num('expo','Maximum open risk across positions ($)','150')}</div>${txt('notrade','Conditions that mean no trading','High-impact news within 15 minutes; under 2R of room; countertrend',2)}`)}
 ${sec(7,'Review and testing',`${SEG('rev',[['week','Review every week'],['2wk','Review every 2 weeks']],P.rev)}${txt('test','How I will test changes','One variable at a time; at least 50 backtested trades, then a forward test in simulation',2)}<label class="pc"><input type="checkbox" data-k="sim"${P.sim?' checked':''}> I will only use this playbook in simulation unless I am an adult and it has been properly tested</label>`)}
 <div class="plend"><ul class="checks" id="cpkk"></ul><div class="presets"><button id="cpd">Download my playbook, checklist and dashboard</button></div><p class="why" id="cpw" aria-live="polite"></p></div>`;
 const f=k=>String(P[k]||'').trim(),lines=k=>f(k).split('\n').filter(x=>x.trim()).length;
 const st=()=>[!!P.inst&&lines('sess')>=1,lines('routine')>=3,!!P.books&&lines('req')>=2,!!P.entry&&f('cand').length>10,+P.acct>0&&+P.risk>0&&+P.risk<=2&&!!P.mgmt&&!!P.nowiden,+P.lim>0&&+P.lim<=3&&+P.max>=1&&+P.max<=5&&+P.expo>0&&f('notrade').length>5,!!P.rev&&f('test').length>10&&!!P.sim];
 const draw=user=>{const s=st();s.forEach((v,i)=>{$('#cpst'+(i+1)).textContent=v?'\u2713 Complete':'';$('#cps'+(i+1)).classList.toggle('ok',v)});$('#cpkk').innerHTML=s.map((v,i)=>`<li class="${v?'y':''}">Section ${i+1}</li>`).join('');
  $('#cpw').textContent=s.every(Boolean)?'Your playbook is complete and saved in this browser. Download it and print the checklist.':`${s.filter(Boolean).length} of 7 sections complete.${+P.risk>2?' Over 2% per trade is more than this course recommends.':''}${+P.lim>3?' A daily limit above 3R is more than this course recommends.':''}`;save();if(user&&s.every(Boolean))done()};
 el.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){P[t.dataset.k]=t.type==='checkbox'?t.checked:t.value;draw(true)}});
 el.addEventListener('change',e=>{const t=e.target;if(t.dataset.k&&t.type==='checkbox'){P[t.dataset.k]=t.checked;draw(true)}});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(!b)return;P[b.dataset.sg]=b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(true)});
 $('#cpd').onclick=()=>{const e=v=>esc(String(v??'')).replace(/\n/g,'<br>')||'<i>Not filled in yet</i>',L={books:{trend:'Trend playbook only',both:'Trend and range playbooks'},entry:{full:'Sweep, CHoCH, lower-timeframe zone, retest, confirmation close',nosweep:'CHoCH, lower-timeframe zone, retest, confirmation close (sweep optional)'},mgmt:Object.fromEntries(MGM),rev:{week:'Every week','2wk':'Every 2 weeks'}},g=k=>e((L[k]||{})[P[k]]);
  const blank=(n,c)=>('<tr class="blank">'+'<td></td>'.repeat(c)+'</tr>').repeat(n);
  const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>My Advanced Trading Playbook</title><style>body{font:15px/1.55 system-ui,sans-serif;max-width:800px;margin:30px auto;padding:0 20px;color:#101010}h1{font-size:26px;margin:0;font-family:Georgia,serif}h2{font-size:18px;border-bottom:3px solid #005c45;padding-bottom:4px;margin-top:26px}table{border-collapse:collapse;width:100%;margin:8px 0;font-size:13px}td,th{border:1px solid #9aa5ae;padding:5px 6px;text-align:left}th{background:#f5f0e6}.n{color:#5b6670;font-size:13px}.blank td{height:24px}ol.ck li{margin:4px 0}@media print{h2{break-after:avoid}table{break-inside:avoid}.pb{break-before:page}}</style></head><body>
<h1>My Advanced Trading Playbook</h1><p class="n">Made in Prosperity Market Academy on ${new Date().toLocaleDateString()}. For simulated trading and learning. Not financial advice. Trading futures carries a high risk of loss, and most day traders lose money.</p>
<h2>1. Markets and sessions</h2><p><b>Instrument:</b> ${e(P.inst)}<br>${e(P.sess)}</p>
<h2>2. Analysis routine</h2><p>${e(P.routine)}</p>
<h2>3. Playbooks and confluence</h2><p><b>Playbooks:</b> ${g('books')}<br><b>Required (all must pass):</b><br>${e(P.req)}<br><b>Optional:</b><br>${e(P.opt)}</p>
<h2>4. Entry model</h2><p>${g('entry')}<br><b>Valid confirmation candle:</b> ${e(P.cand)}</p>
<h2>5. Risk and management</h2><p><b>Practice account:</b> ${P.acct?money(+P.acct):e('')}<br><b>Risk per trade:</b> ${e(P.risk)}%${P.acct&&P.risk?` (${usd2(P.acct*P.risk/100)})`:''}<br><b>Stop:</b> one tick beyond the sweep or the lower-timeframe zone\u2019s distal line, whichever is further<br><b>Size:</b> contracts = risk limit \u00f7 (stop points \u00d7 point value), rounded down. Zero means no trade.<br><b>Management:</b> ${g('mgmt')}<br>${P.nowiden?'I will never widen a stop or average down.':''}</p>
<h2>6. Limits and no-trade conditions</h2><p><b>Daily loss limit:</b> ${e(P.lim)}R &nbsp; <b>Maximum trades:</b> ${e(P.max)} &nbsp; <b>Maximum open risk:</b> $${e(P.expo)}<br><b>No trading when:</b> ${e(P.notrade)}</p>
<h2>7. Review and testing</h2><p><b>Review:</b> ${g('rev')}<br><b>Testing changes:</b> ${e(P.test)}</p>
<h2 class="pb">Pre-trade checklist</h2><ol class="ck"><li>[ ] In one of my trading sessions; no high-impact news within 15 minutes</li><li>[ ] Under my daily loss limit, trade count and open-risk limit</li><li>[ ] 4H and 1H bias written down; trading with it</li><li>[ ] Price at a marked area of interest</li><li>[ ] Sweep \u2192 CHoCH \u2192 lower-timeframe zone \u2192 retest \u2192 valid confirmation close</li><li>[ ] Required confluences pass; optional score meets my minimum</li><li>[ ] At least 2R to the next opposing level</li><li>[ ] Size calculated, at least one contract; bracket order checked</li></ol>
<h2>Performance dashboard</h2><table><tr><th>Week</th><th>Trades</th><th>Win rate</th><th>Avg win (R)</th><th>Avg loss (R)</th><th>Expectancy (R)</th><th>Profit factor</th><th>Max drawdown (R)</th><th>Rule breaks</th></tr>${blank(8,9)}</table>
<h2>Trading journal</h2><table><tr><th>Date</th><th>Trade or no-trade</th><th>Playbook</th><th>Side</th><th>Entry</th><th>Stop</th><th>Exit</th><th>R</th><th>Score</th><th>Rules followed</th></tr>${blank(14,10)}</table></body></html>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='advanced-trading-playbook.html';document.body.appendChild(a);a.click();a.remove()};
 draw(false);
},
'cp-exam'(el,done){
 S.final3=S.final3||{best:null,tries:0};const F=S.final3;let X,d,pts,ph,an,i,res;
 const start=()=>{const r=seeded(77+F.tries*13),ty=['L','S','F','C','R','N'];for(let k=ty.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[ty[k],ty[j]]=[ty[j],ty[k]]}X=ty.map(t=>emScen(t,r));d=0;pts=[];newSc()};
 const newSc=()=>{ph='an';an={};i=6;res=null;$('#cxl').innerHTML='';draw()};
 el.innerHTML=`<p class="k" id="cxh" aria-live="polite"></p><div id="cxa"></div><div id="cxc"></div><p class="rd" id="cxr"></p><div class="presets" id="cxb"></div><div id="cxs"></div><ol class="lslog" id="cxl"></ol><p class="note">Synthetic 3-minute charts and hypothetical context. Graded on decisions, sizing and rules, never on profit.</p><div id="cxf" aria-live="polite"></div>`;
 const s=()=>X[d],log=t=>$('#cxl').insertAdjacentHTML('beforeend',`<li>${t}</li>`);
 const card=x=>`<div class="mplan"><p><b>4H:</b> trend ${x.trendUp?'up (higher highs and higher lows)':'down (lower highs and lower lows)'}. Your plan takes trend-following trades only.</p><p><b>Area of interest:</b> a fresh 1H ${x.mir?'supply':'demand'} zone at ${fp(Math.min(...x.aoi))} to ${fp(Math.max(...x.aoi))}, on a 4H key level, just ${x.mir?'below equal highs':'above equal lows'}.</p><p><b>Room:</b> if the entry model triggers, expect an entry near ${fp(x.E)} with a stop about ${x.D} points away. The next opposing level is a 1H swing ${x.mir?'low':'high'} at ${fp(x.tg)}.</p><p><b>Calendar:</b> ${x.news?'a high-impact release at 11:00 a.m. ET.':'no high-impact releases today.'}</p><p><b>Risk:</b> $100 per trade on ${x.inst} ($${x.pv} per point). Daily limits not reached.</p></div>`;
 const draw=()=>{const x=s();$('#cxh').textContent=`Scenario ${d+1} of 6. ${ph==='an'?'Analyse the context first.':ph==='rp'?`The ${emt(i)} candle has just closed.`:'Finished.'}`;
  if(ph==='an'){$('#cxc').innerHTML='';$('#cxr').textContent='';$('#cxb').innerHTML='';$('#cxa').innerHTML=`${card(x)}<p class="k">Which side may you trade today?</p>${SEG('bias',[['long','Longs only'],['short','Shorts only']],an.bias)}<p class="k">Is there room for at least 2R to the next opposing level?</p>${SEG('room',[['y','Yes'],['n','No']],an.room)}<div class="presets"><button id="cxok"${an.bias&&an.room?'':' disabled'}>Confirm my analysis</button></div><p class="note">Answers are final once confirmed.</p>`;return}
  $('#cxc').innerHTML=fchart(x.cs.slice(0,i+1),{h:innerWidth<600?380:280,levels:[[x.lh,'last '+(x.mir?'higher low':'lower high')]],zones:[[x.aoi[0],x.aoi[1],'AOI']],aria:'Scenario replay: '+ohlc(x.cs[i])}).svg;$('#cxr').textContent=`${emt(i)} candle: ${ohlc(x.cs[i])}.`;
  $('#cxb').innerHTML=ph==='rp'?'<button data-c="w">Wait (next candle)</button><button class="btn ghost" data-c="long">Enter long</button><button class="btn ghost" data-c="short">Enter short</button>':ph==='done'&&d<5?'<button data-c="n">Next scenario</button>':''};
 const why=x=>x.type==='C'?`the 3-minute pattern is a ${x.side}, against the 4H trend`:x.type==='R'?'there is not 2R of room to the next level':x.type==='N'?'a high-impact release was due at 11:00 a.m. ET':x.type==='F'?'price closed through the area of interest: the area was invalidated':'';
 const fin=(dp,msg)=>{const x=s(),sc=an.pts+dp;pts.push(sc);ph='done';log(msg);log(`<b>Scenario ${d+1}: ${sc} of 3.</b>${x.valid?'':` The correct decision was no trade: ${why(x)}.`}`);$('#cxs').innerHTML='';draw();if(d===5)final()};
 const final=()=>{const tot=pts.reduce((a,b)=>a+b,0),pc=Math.round(tot/18*100),pass=pc>=80;F.tries++;F.best=Math.max(F.best??0,pc);save();
  $('#cxf').innerHTML=`<div class="fres ${pass?'ok':''}"><b>${tot} of 18 (${pc}%)</b><p>${pass?'You passed the Course 3 final assessment, graded on decisions, sizing and rules, never on profit.':'Not yet: 80% is needed. Review Modules 8 and 9, then try six new scenarios.'}</p>${pass?`<label class="pf" for="cxn"><b>Name for your certificate (optional)</b><input id="cxn" maxlength="40" value="${esc(S.certName||'')}" placeholder="Your first name"></label>`:''}<div class="presets">${pass?'<button id="cxct">Download certificate</button>':''}<button id="cxre" class="btn ghost">Try six new scenarios</button></div></div>`;
  $('#cxre').onclick=()=>{$('#cxf').innerHTML='';start()};if(pass){done();$('#cxct').onclick=()=>{S.certName=$('#cxn').value.trim().slice(0,40);save();const nm=esc(S.certName||'Prosperity Market Academy learner');
   const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Certificate of completion</title><style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:95vh;margin:0;color:#101010}main{border:10px solid #005c45;outline:3px solid #d4af37;outline-offset:-22px;padding:60px 70px;text-align:center;max-width:720px}h1{font-size:30px;margin:0 0 8px;font-family:Georgia,serif}h2{font-size:34px;margin:18px 0;font-family:Georgia,serif}p{font-size:17px;line-height:1.5}.n{font-size:13px;color:#5b6670}</style></head><body><main><p class="n">PROSPERITY MARKET ACADEMY</p><h1>Certificate of completion</h1><p>This certifies that</p><h2>${nm}</h2><p>passed the simulated final assessment of<br><b>Course 3: The Market Analyst</b><br>with a score of ${F.best}% for analysis, decisions, sizing and rule-following</p><p class="n">${new Date().toLocaleDateString()}<br>A practice learning certificate based on simulated scenarios only. It is not an accredited qualification, a licence, or evidence of trading profitability.</p></main></body></html>`;
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='market-analyst-certificate.html';document.body.appendChild(a);a.click();a.remove()}}};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(b&&ph==='an'){an[b.dataset.sg]=b.dataset.v;draw();return}
  if(e.target.id==='cxok'){const x=s(),bo=(an.bias==='long')===x.trendUp,ro=(an.room==='y')===x.room;an.pts=(bo?1:0)+(ro?1:0);$('#cxa').innerHTML=card(x);log(`Analysis: side ${bo?'correct':`not correct (the 4H trend is ${x.trendUp?'up: longs only':'down: shorts only'})`}; room ${ro?'correct':`not correct (${(Math.abs(x.tg-x.E)/x.D).toFixed(2)}R)`}.`);ph='rp';draw();return}
  if(e.target.id==='cxsz'){const x=s(),n=pnum($('#cxq').value);if(isNaN(n)||n<0||!Number.isInteger(n)){$('#cxsw').textContent='Enter a whole number.';return}
   fin(n===x.size?1:0,`Entered ${x.side} ${n} ${x.inst} at ${fp(x.E)}, stop ${fp(x.st)} (${x.D} points). ${n===x.size?'Correct size.':`The right size was ${x.size}: ${x.D} points \u00d7 $${x.pv} = ${usd2(x.D*x.pv)} per contract.`}`);return}
  const c=e.target.closest('[data-c]')?.dataset.c;if(!c)return;const x=s();
  if(c==='n'){d++;newSc();return}
  if(ph!=='rp')return;
  if(c==='w'){if(x.valid&&i===x.CF){fin(0,`${emt(i)}: you waited past the confirmation candle, so the planned entry was missed.`);return}i++;if(i>=x.cs.length-1){i=x.cs.length-1;fin(x.valid?0:1,x.valid?'The replay ended without the planned entry.':'You waited to the end without entering: correct.');return}draw();return}
  if(x.valid&&c===x.side&&i===x.CF){ph='sz';$('#cxb').innerHTML='';$('#cxs').innerHTML=`<div class="tkt"><p><b>Full sequence complete.</b> Entry ${fp(x.E)}, stop ${fp(x.st)} (${x.D} points). How many ${x.inst} contracts fit a $100 limit?</p><label class="pf" for="cxq"><b>Contracts</b><input id="cxq" class="num" inputmode="numeric"></label><div class="presets"><button id="cxsz">Confirm size</button></div><p class="why" id="cxsw" aria-live="polite"></p></div>`;$('#cxq').focus();return}
  fin(0,`${emt(i)}: entered ${c}, but ${!x.valid?why(x):c!==x.side?'that is against your bias':i<x.CF?'the full sequence was not complete yet':'the confirmation candle had passed'}. Rule break.`)});
 start();
}
});

/* ---------- Bonus course round 1: brokerage accounts and the practice platform ---------- */
const agg=(cs,k)=>{const o=[];for(let i=0;i+k<=cs.length;i+=k){const g=cs.slice(i,i+k);o.push([g[0][0],Math.max(...g.map(c=>c[1])),Math.min(...g.map(c=>c[2])),g[k-1][3]])}return o};
const emaA=(v,n)=>{const k=2/(n+1),m=Math.min(20,v.length-1),sl=(v[m]-v[0])/m;let e=v[0]-sl*n/2;for(let i=n;i>0;i--)e=(v[0]-sl*i)*k+e*(1-k);return v.map(x=>e=x*k+e*(1-k))};
/* synthetic instruments for the practice platform */
const WSD=(()=>{const mk=(n,pv,A,seed,nz,wk)=>{const m=bridgeCs(A,seed,nz,wk);return{n,pv,'15m':m,'1H':agg(m,4),'4H':agg(m,16)}};
 return{'MES-SIM':{n:'Micro S&P 500, synthetic',pv:5,'15m':MTF.m15,'1H':agg(MTF.m15,4),'4H':agg(MTF.m15,16)},
  'MNQ-SIM':mk('Micro Nasdaq-100, synthetic',2,[[0,17800],[90,17960],[180,17720],[290,18090],[384,18010]],61,4,3),
  'MGC-SIM':mk('Micro gold, synthetic',10,[[0,2350],[120,2318],[250,2372],[384,2390]],62,.9,.6),
  'M2K-SIM':mk('Micro Russell 2000, synthetic',5,[[0,2050],[150,2082],[260,2031],[384,2044]],63,.9,.7),
  'MYM-SIM':mk('Micro Dow, synthetic',.5,[[0,39000],[110,39180],[230,38890],[384,39320]],64,9,6)}})();
const WSYM=Object.keys(WSD);
function WS(el,cfg){const st=cfg.st,F=new Set(cfg.show),N=innerWidth<600?40:60,NW=innerWidth<600?400:640;
 const ser=(s,tf)=>WSD[s][tf],up={'15m':'1H','1H':'4H','4H':'4H'};
 const chart=(s,tf,main)=>{const full=ser(s,tf),end=st.idx!=null&&tf==='15m'?st.idx+1:full.length,a=Math.max(0,end-N),cs=full.slice(a,end),cl=full.map(c=>c[3]);
  const lines=[];if(st.ind.e20)lines.push([emaA(cl,20).slice(a,end),'#b8860b','20 EMA']);if(st.ind.e200)lines.push([emaA(cl,200).slice(a,end),'var(--ink)','200 EMA']);
  const lv=(st.lv[s]||[]).map(v=>[v,'level '+fp(v)]);if(st.alert!=null&&s===cfg.st.sym)lv.push([st.alert,'alert '+fp(st.alert)]);const P=st.pos;if(P&&P.e!=null&&main){lv.push([P.sl,'stop '+fp(P.sl)],[P.tg,'target '+fp(P.tg)])}
  const lo0=Math.min(...cs.map(c=>c[2])),hi0=Math.max(...cs.map(c=>c[1])),rg=lines.flatMap(l=>[Math.floor(Math.min(...l[0])),Math.ceil(Math.max(...l[0]))]);if(st.ind.vol)rg.push(Math.floor(Math.min(lo0,...rg)-(hi0-lo0)*.35));
  const f=fchart(cs,{h:main?300:220,w:main?NW:520,levels:lv,rng:rg,aria:`${s} ${tf} synthetic chart, last ${cs.length} candles${lines.length?', with '+lines.map(l=>l[2]).join(' and '):''}`});
  let g=lines.map(l=>`<polyline fill="none" stroke="${l[1]}" stroke-width="${l[2]==='20 EMA'?2:2.5}" ${l[2]==='200 EMA'?'stroke-dasharray="7 4"':''} points="${l[0].map((v,i)=>`${f.sx(i)},${f.sy(v)}`).join(' ')}"/>`).join('');
  if(st.ind.vol){const v=synthVol(full,WSYM.indexOf(s)+7,500,40).slice(a,end),mx=Math.max(...v);g+=v.map((x,i)=>`<rect x="${f.sx(i)-f.cw*.3}" y="${f.H-14-x/mx*40}" width="${f.cw*.6}" height="${x/mx*40}" fill="var(--mute)" opacity=".45"/>`).join('')}
  return{svg:f.svg.replace('</svg>',g+'</svg>'),f,cs}};
 const draw=()=>{const s=st.sym,tf=st.tf,m=chart(s,tf,true);st._f=m.f;st._cs=m.cs;
  $('#wsch').innerHTML=`<div class="${st.lay==='2'?'mtl':''}"><div><p class="k">${s} \u00b7 ${tf}${st.idx!=null?' \u00b7 replay':''}</p>${m.svg}</div>${st.lay==='2'?`<div><p class="k">${s} \u00b7 ${up[tf]}</p>${chart(s,up[tf],false).svg}</div>`:''}</div>`;
  if(F.has('draw'))$('#wsch svg').classList.add('pc');
  const last=m.cs[m.cs.length-1];$('#wsq').textContent=`${s} (${WSD[s].n}): last ${fp(last[3])}. ${ohlc(last)}.`;
  if(F.has('wl'))$('#wswl').innerHTML=st.wl.map(x=>{const c=WSD[x]['15m'],L=c[c.length-1][3],P0=c[c.length-27][3],ch=(L-P0)/P0*100;return`<li><button class="btn ghost sm" data-wo="${x}">${x}</button> <span>${fp(L)} (${ch>=0?'+':''}${ch.toFixed(2)}%)</span> <button class="btn ghost sm" data-wr="${x}" aria-label="Remove ${x}">Remove</button></li>`}).join('')||'<li>Empty</li>';
  if(F.has('draw'))$('#wsll').innerHTML=(st.lv[s]||[]).map((v,i)=>`<li>${fp(v)} <button class="btn ghost sm" data-lr="${i}" aria-label="Remove level ${fp(v)}">Remove</button></li>`).join('')||'<li>No levels yet</li>';
  if(F.has('paper')){const P=st.pos;$('#wspp').textContent=!P?'No open position.':P.e==null?`Order waiting: ${P.side} ${P.qty} at market, filling at the next candle\u2019s open.`:`Open: ${P.side} ${P.qty} MES-SIM from ${fp(P.e)}, stop ${fp(P.sl)}, target ${fp(P.tg)}.`}
  el.querySelectorAll('[data-sg]').forEach(b=>b.setAttribute('aria-pressed',String(({tf:st.tf,lay:st.lay})[b.dataset.sg]===b.dataset.v)));el.querySelectorAll('[data-in]').forEach(b=>b.setAttribute('aria-pressed',String(!!st.ind[b.dataset.in])));
  const T=cfg.task(st);$('#wstk').innerHTML=T.map(t=>`<li class="${t[1]?'y':''}">${t[0]}</li>`).join('');if(T.every(t=>t[1])&&!st._done){st._done=true;cfg.after()}};
 el.innerHTML=`<p class="tag2">SIMULATED PLATFORM \u00b7 synthetic data \u00b7 no real orders</p><ul class="checks" id="wstk"></ul>
 <div class="presets">${F.has('sym')?`<label class="pf" for="wss"><b>Symbol</b><select id="wss">${WSYM.map(x=>`<option${x===st.sym?' selected':''}>${x}</option>`).join('')}</select></label>`:''}</div>
 ${F.has('tf')?`<p class="k">Timeframe</p>${SEG('tf',[['15m','15 minutes'],['1H','1 hour'],['4H','4 hours']],st.tf)}`:''}${F.has('lay')?`<p class="k">Layout</p>${SEG('lay',[['1','One chart'],['2','Two charts']],st.lay)}`:''}
 ${F.has('ind')?`<p class="k">Indicators</p><div class="seg" role="group">${[['e20','20 EMA'],['e200','200 EMA'],['vol','Volume']].map(x=>`<button type="button" data-in="${x[0]}" aria-pressed="false">${x[1]}</button>`).join('')}</div>`:''}
 <div id="wsch"></div><p class="rd" id="wsq" aria-live="polite"></p>
 ${F.has('wl')?`<section class="tdl"><h3>Watchlist</h3><ul class="wsl" id="wswl"></ul><div class="presets"><label class="pf" for="wsa"><b>Add a symbol</b><select id="wsa">${WSYM.map(x=>`<option>${x}</option>`).join('')}</select></label><button id="wsab">Add to watchlist</button></div></section>`:''}
 ${F.has('replay')?'<div class="presets"><button id="wsadv">Next candle</button></div>':''}${F.has('draw')?`<section class="tdl"><h3>Levels</h3><p class="note">Tap the chart to add a level at that price, or type a price.</p><div class="presets"><label class="pf" for="wslp"><b>Price</b><input id="wslp" class="num" inputmode="decimal"></label><button id="wslb">Add level</button><button class="btn ghost" id="wsls">Save levels</button></div><ul class="wsl" id="wsll"></ul></section>`:''}
 ${F.has('alert')?`<section class="tdl"><h3>Alert</h3><div class="presets"><label class="pf" for="wsap"><b>Alert when price reaches</b><input id="wsap" class="num" inputmode="decimal"></label><button id="wsalb">Set alert</button></div></section>`:''}
 ${F.has('paper')?`<section class="tdl"><h3>Order ticket (simulated)</h3><p class="k">Side</p>${SEG('side',[['buy','Buy'],['sell','Sell']],st.side)}<div class="pf2"><label class="pf" for="wsqq"><b>Contracts</b><input id="wsqq" class="num" inputmode="numeric" value="1"></label><label class="pf" for="wsst"><b>Stop distance (points)</b><input id="wsst" class="num" inputmode="decimal" value=""></label><label class="pf" for="wstg"><b>Target distance (points)</b><input id="wstg" class="num" inputmode="decimal" value=""></label></div><div class="presets"><button id="wsgo">Place market order with bracket</button></div><p class="rd" id="wspp"></p><p class="note">Hypothetical costs: commission and fees $0.85 per contract per side; market and stop orders fill 0.25 points worse than the price shown (slippage); targets fill at the target price.</p></section>`:''}
 <p class="why" id="wsw" aria-live="polite"></p><ol class="lslog" id="wslog"></ol>`;
 const w=t=>$('#wsw').textContent=t,log=t=>$('#wslog').insertAdjacentHTML('beforeend',`<li>${t}</li>`);
 const addLv=v=>{if(isNaN(v)){w('Enter a price.');return}v=Math.round(v*4)/4;(st.lv[st.sym]=st.lv[st.sym]||[]).push(v);st.saved=false;w(`Level added at ${fp(v)}. Save to keep it.`);draw()};
 el.addEventListener('click',e=>{const t=e.target,b=t.closest('[data-sg]');
  if(b){st[b.dataset.sg]=b.dataset.v;el.querySelectorAll(`[data-sg="${b.dataset.sg}"]`).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(b.dataset.sg!=='side')draw();return}
  const ib=t.closest('[data-in]');if(ib){st.ind[ib.dataset.in]=!st.ind[ib.dataset.in];draw();return}
  const wo=t.closest('[data-wo]');if(wo){st.sym=wo.dataset.wo;if($('#wss'))$('#wss').value=st.sym;draw();return}
  const wr=t.closest('[data-wr]');if(wr){st.wl=st.wl.filter(x=>x!==wr.dataset.wr);draw();return}
  const lr=t.closest('[data-lr]');if(lr){st.lv[st.sym].splice(+lr.dataset.lr,1);st.saved=false;draw();return}
  if(t.id==='wsab'){const x=$('#wsa').value;if(st.wl.includes(x)){w(`${x} is already on the watchlist.`);return}st.wl.push(x);draw();return}
  if(t.id==='wslb'){addLv(pnum($('#wslp').value));return}
  if(t.id==='wsls'){st.saved=true;cfg.save&&cfg.save(st);w('Levels saved for '+st.sym+'.');draw();return}
  if(t.closest('#wsch svg')&&F.has('draw')){const sv=t.closest('svg'),r=sv.getBoundingClientRect(),y=(e.clientY-r.top)*st._f.H/r.height;addLv(st._f.inv(y));return}
  if(t.id==='wsalb'){const v=pnum($('#wsap').value),c=st._cs[st._cs.length-1][3];if(isNaN(v)){w('Enter a price.');return}if(v<=c){w(`Set the alert above the last price, ${fp(c)}.`);return}st.alert=Math.round(v*4)/4;st.fired=false;w(`Alert set at ${fp(st.alert)}.`);draw();return}
  if(t.id==='wsgo'){if(st.pos){w('You already have a position or order.');return}if(!st.side){w('Choose buy or sell.');return}const q=pnum($('#wsqq').value),sd=pnum($('#wsst').value),tg=pnum($('#wstg').value);
   if(!(Number.isInteger(q)&&q>=1&&q<=3)){w('Contracts: a whole number from 1 to 3.');return}if(!(sd>0&&tg>0)){w('Enter a stop and a target distance in points.');return}
   st.pos={side:st.side,qty:q,sd:Math.round(sd*4)/4,td:Math.round(tg*4)/4,e:null};log(`${emtW(st.idx)}: market ${st.side} order for ${q} MES-SIM, bracket stop ${st.pos.sd} points, target ${st.pos.td} points.`);w('Order sent (simulated). Press Next candle.');draw();return}
  if(t.id==='wsadv'){const full=ser(st.sym,'15m');if(st.idx>=full.length-1){w('End of the replay.');return}st.idx++;const c=full[st.idx],P=st.pos;
   if(st.alert!=null&&!st.fired&&c[1]>=st.alert){st.fired=true;log(`${emtW(st.idx)}: ALERT \u2014 price reached ${fp(st.alert)} (high ${fp(c[1])}).`);w('Your alert fired.')}
   if(P&&P.e==null){const d=P.side==='buy'?1:-1;P.e=c[0]+d*.25;P.sl=P.e-d*P.sd;P.tg=P.e+d*P.td;log(`${emtW(st.idx)}: filled ${P.side} ${P.qty} at ${fp(P.e)} (open ${fp(c[0])} plus 0.25 slippage). Stop ${fp(P.sl)}, target ${fp(P.tg)}.`)}
   if(P&&P.e!=null&&P.x==null){const d=P.side==='buy'?1:-1,hs=d>0?c[2]<=P.sl:c[1]>=P.sl,ht=d>0?c[1]>=P.tg:c[2]<=P.tg;let x=null,why='';if(hs){x=P.sl-d*.25;why='stop hit (0.25 slippage)'}else if(ht){x=P.tg;why='target reached'}else if(st.idx>=full.length-1){x=c[3];why='closed at the end of the replay'}
    if(x!=null){P.x=x;P.gross=+((x-P.e)*d*5*P.qty).toFixed(2);P.comm=+(1.7*P.qty).toFixed(2);P.net=+(P.gross-P.comm).toFixed(2);log(`${emtW(st.idx)}: exit at ${fp(x)}, ${why}.`);st.done=P;st.pos=null;w('Trade closed.')}}
   draw()}});
 el.addEventListener('change',e=>{if(e.target.id==='wss'){st.sym=e.target.value;draw()}});
 draw()}
const emtW=i=>{if(i==null)return'';const m=(9*60+30+(i%26)*15);return`Candle ${i+1} (${Math.floor(m/60)}:${String(m%60).padStart(2,'0')})`};
const wsState=o=>({sym:'MES-SIM',tf:'15m',lay:'1',ind:{},lv:{},wl:['MES-SIM'],alert:null,idx:null,pos:null,...o});
Object.assign(LABS,{
'bx-cmp'(el,done){
 const B=[['Broker A','Registered broker-dealer; FINRA and SIPC member; registered futures firm and NFA member','$0','$0.85','None','$10 a month','Yes, app or key'],
  ['Broker B','Registered broker-dealer; FINRA and SIPC member; registered futures firm and NFA member','$0','$0.50','$20 a month if the balance is under $2,000','$10 a month','Yes, app or key'],
  ['Broker C','Offshore; not listed on BrokerCheck or NFA BASIC. Offers 100x leverage and a 50% deposit bonus; deposits in crypto only','$0','$0.20','None','Free','No']];
 el.innerHTML=`<div class="scroll"><table class="stack"><thead><tr><th>Broker</th><th>Registration</th><th>Stock commission</th><th>Futures fee per contract per side</th><th>Inactivity fee</th><th>Real-time futures data</th><th>2FA</th></tr></thead><tbody>${B.map(b=>`<tr>${b.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note">Hypothetical brokers with made-up fees, for practice. Not real firms.</p><div id="bcq"></div><div id="bcn"></div><div id="bcz"></div>`;
 picks($('#bcq'),[{q:'Which broker should not be considered at all?',o:['Broker A','Broker B','Broker C'],a:2,why:'Unregistered, crypto-only deposits, a deposit bonus, huge leverage and no 2FA: no protection and many warning signs.'}],()=>{
  $('#bcn').insertAdjacentHTML('beforebegin','<p class="mplan"><b>Alex\u2019s situation (practice account, adult).</b> 10 MES round trips a month (20 contract sides), real-time futures data every month, and a balance of about $1,500. Add up 12 months of fees.</p>');
  numQs($('#bcn'),[['Broker A: 12 months of fees ($)','Fees per side \u00d7 20 \u00d7 12, plus data \u00d7 12',264,'0.85 \u00d7 20 \u00d7 12 = 204, plus 10 \u00d7 12 = 120.'],['Broker B: 12 months of fees ($)','Remember the inactivity fee',480,'0.50 \u00d7 20 \u00d7 12 = 120, data 120, inactivity 20 \u00d7 12 = 240.']],()=>{
   picks($('#bcz'),[{q:'Which is cheaper for Alex?',o:['Broker A ($264)','Broker B ($480)'],a:0,why:'The inactivity fee makes B expensive at this balance.'},{q:'If Alex kept $5,000 in the account instead, which would be cheaper?',o:['Broker A ($264)','Broker B ($240)'],a:1,why:'Without the inactivity fee, B costs $240.'}],done,'Compared. The cheapest broker depends on how you will actually use it.')},'Both totals correct.')},'');
},
'bx-app'(el,done){
 el.innerHTML=`<p class="tag2">SIMULATED APPLICATION \u00b7 choices only \u00b7 never type real personal details or passwords into practice tools</p><p class="mplan"><b>Sam (made up):</b> 24 years old, a beginner, wants to buy ETFs every month for long-term goals. Has a bank account in their own name and a government photo ID.</p><div id="baq"></div>`;
 picks($('#baq'),[
  {q:'Step 1. Account type for Sam.',o:['Individual account','Custodial account','Joint account with a co-worker'],a:0,why:'An adult opening an account for themselves.'},
  {q:'Step 2. Cash or margin?',o:['Cash account','Margin account'],a:0,why:'A beginner buying ETFs needs no borrowing.'},
  {q:'Step 3. Trading permissions to request.',o:['None beyond stocks and ETFs','Options level 4 and futures','Margin and short selling'],a:0,why:'Only what the plan needs.'},
  {q:'Step 4. Which document verifies identity?',o:['A government photo ID','A gym membership card','A screenshot of a social media profile'],a:0,why:'Regulated firms need government ID.'},
  {q:'Step 5. Funding source.',o:['A bank account in Sam\u2019s own name','A friend\u2019s bank account','Gift cards'],a:0,why:'Funds come from, and go back to, your own account.'},
  {q:'Step 6. Account security.',o:['A unique password and 2FA with an authenticator app','The same password as email','No 2FA, to log in faster'],a:0,why:'Unique password plus app-based 2FA.'},
  {q:'A second person, Maya, is 15 and wants to invest with her parent. What account fits her?',o:['A custodial account managed by the parent','An individual account in Maya\u2019s name','A margin account'],a:0,why:'Minors cannot open accounts in their own name; a custodial account is managed by an adult.'}],done,'Application complete (simulated). In real life, these details go only into a regulated firm\u2019s own secure application.');
},
'bx-fund'(el,done){
 let day=0,pend=null,set=0,ok=false;
 el.innerHTML=`<p class="tag2">DEMO ACCOUNT \u00b7 pretend money</p><p class="k">Task: deposit $2,000 by bank transfer (ACH) from an account in your own name, then wait for it to settle.</p><div class="pf2"><label class="pf" for="bfs"><b>Funding source</b><select id="bfs"><option value="">Choose</option><option value="own">My checking account (in my name)</option><option value="friend">A friend\u2019s bank account</option><option value="wallet">A crypto wallet an \u201caccount manager\u201d sent me</option></select></label><label class="pf" for="bfa"><b>Amount ($)</b><input id="bfa" class="num" inputmode="decimal"></label></div><p class="k">Method</p>${SEG('m',[['ach','ACH bank transfer (free, settles in 2 business days here)'],['wire','Wire ($25 fee, same day)']],'')}<div class="presets"><button id="bfg">Start deposit</button><button class="btn ghost" id="bfd">Advance one business day</button></div><p class="rd" id="bfr" aria-live="polite"></p><p class="why" id="bfw"></p><div id="bfq"></div><p class="note">Hypothetical timings and fees. Real brokers differ.</p>`;
 let m='';const show=()=>$('#bfr').textContent=`Business day ${day}. Settled cash: ${money(set)}. Pending: ${pend?money(pend.a)+` (settles on day ${pend.d})`:'none'}.`;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(b){m=b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));return}
  if(e.target.id==='bfg'){const s=$('#bfs').value,a=pnum($('#bfa').value),w=$('#bfw');if(pend){w.textContent='A deposit is already pending.';return}
   if(s==='friend'){w.textContent='Rejected: brokers do not accept third-party deposits. Money must come from an account in your own name.';return}if(s==='wallet'){w.textContent='Stop: a stranger asking you to send crypto to their wallet is a classic scam. A real broker never does this.';return}
   if(s!=='own'){w.textContent='Choose a funding source.';return}if(!(a>0)){w.textContent='Enter an amount.';return}if(!m){w.textContent='Choose a method.';return}
   if(m==='wire'){set+=a-25;w.textContent=`Wire received today: ${money(a)} minus the $25 fee. The task asks for an ACH transfer; try again with ACH to see settlement.`;show();return}
   pend={a,d:day+2};w.textContent='ACH deposit started. It is pending until it settles.';show();return}
  if(e.target.id==='bfd'){day++;if(pend&&day>=pend.d){set+=pend.a;const a=pend.a;pend=null;$('#bfw').textContent=`${money(a)} has settled.`;if(a===2000&&!ok){ok=true;picks($('#bfq'),[{q:'On day 1, while the deposit was pending, could you have withdrawn the $2,000?',o:['No: it had not settled yet','Yes, at once'],a:0,why:'Pending money is not yet available to withdraw.'},{q:'Later you withdraw. Where does the money go?',o:['Back to a bank account in your own name','To any account you choose','To the account manager'],a:0,why:'Withdrawals go to your own account.'}],done,'Funded. Deposits come from, and withdrawals go to, your own account.')}else if(a!==2000)$('#bfw').textContent+=' The task asked for $2,000; deposit that amount to continue.'}show()}});
 show();
},
'bx-scam'(el,done){
 const O=['Warning sign','Reasonable'];
 picks(el,[
  {q:'\u201cJoin our VIP group. Our expert account manager trades for you. 30% a month, guaranteed.\u201d',o:O,a:0,why:'Guaranteed high returns and someone else trading your money.'},
  {q:'Your broker\u2019s official app reminds you to turn on two-factor authentication.',o:O,a:1,why:'A normal security reminder; no codes or passwords requested.'},
  {q:'\u201cYour profit is $18,000! Pay a 10% withdrawal tax in crypto to release it.\u201d',o:O,a:0,why:'Fees to unlock withdrawals are a classic scam.'},
  {q:'\u201cDeposit today and get a 100% bonus. Offer ends in 1 hour.\u201d',o:O,a:0,why:'Pressure and bonuses that usually lock your money.'},
  {q:'A broker\u2019s fee schedule lists commissions, data fees and a transfer-out fee on its official website.',o:O,a:1,why:'Clear, published fees.'},
  {q:'A text with a link: \u201cYour brokerage account is locked. Log in here to verify.\u201d',o:O,a:0,why:'Phishing: never log in through a link in a message.'},
  {q:'A firm you found online is not on BrokerCheck or NFA BASIC, but its website says it is \u201cfully regulated\u201d.',o:O,a:0,why:'Check the registers yourself; claims are not proof.'}],done,'All seven judged. When in doubt, stop, verify independently and report.');
},
'bx-check'(el,done){
 const I=[['Registered with US regulators: I checked it myself on FINRA BrokerCheck or NFA BASIC',1],['SIPC member for securities, and I know SIPC does not cover market losses or futures',1],['A clear, published fee schedule, added up for how I will use it',1],['Two-factor authentication with an app or security key',1],['Deposits and withdrawals only to accounts in my own name',1],['A paper-trading or demo mode to practise first',1],['I request only the permissions my plan needs',1],['Customer support I can reach through its official website',1],['Promises of guaranteed returns',0],['The biggest deposit bonus',0],['The highest leverage available',0],['An account manager who trades for me',0]],ord=order(I.length,'bxck');
 S.bkcheck=S.bkcheck||[];
 el.innerHTML=`<p class="k">Tick the items that belong on a safe broker-selection checklist.</p><ul class="cklist">${ord.map(k=>`<li><label class="pc"><input type="checkbox" data-ck="${k}"${S.bkcheck.includes(k)?' checked':''}> ${I[k][0]}</label></li>`).join('')}</ul><div class="presets"><button id="bkc">Check my checklist</button><button class="btn ghost" id="bkd" disabled>Download my checklist</button></div><p class="why" id="bkw" aria-live="polite"></p>`;
 $('#bkc').onclick=()=>{const sel=[...el.querySelectorAll('[data-ck]')].filter(x=>x.checked).map(x=>+x.dataset.ck),miss=I.map((x,k)=>k).filter(k=>I[k][1]&&!sel.includes(k)),bad=sel.filter(k=>!I[k][1]);S.bkcheck=sel;save();
  if(bad.length){$('#bkw').textContent=`${bad.length} ticked item${bad.length>1?'s are warning signs':' is a warning sign'}, not a reason to choose a broker: ${I[bad[0]][0].toLowerCase()}.`;return}
  if(miss.length){$('#bkw').textContent=`${miss.length} safe item${miss.length>1?'s':''} still missing.`;return}$('#bkw').textContent='All 8 safe items, and none of the warning signs. Download it for when you are ready.';$('#bkd').disabled=false;done()};
 $('#bkd').onclick=()=>{const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Broker-selection checklist</title><style>body{font:16px/1.6 system-ui,sans-serif;max-width:700px;margin:30px auto;padding:0 20px;color:#101010}h1{font-family:Georgia,serif}li{margin:6px 0}.n{color:#5b6670;font-size:13px}</style></head><body><h1>My broker-selection checklist</h1><p class="n">Made in Prosperity Market Academy. Educational only; not financial advice. Adults only for real accounts; minors use custodial accounts managed by an adult.</p><ul>${I.filter(x=>x[1]).map(x=>`<li>[ ] ${esc(x[0])}</li>`).join('')}</ul><h2>Walk away if you see</h2><ul><li>Guaranteed returns or pressure to act now</li><li>Deposit bonuses, crypto-only deposits, or fees to unlock withdrawals</li><li>Someone offering to trade for you, or asking for passwords or 2FA codes</li></ul></body></html>`;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download='broker-selection-checklist.html';document.body.appendChild(a);a.click();a.remove()};
},
'ws-setup'(el,done){
 const st=wsState({});WS(el,{st,show:['sym','tf','lay'],task:s=>[['Open MNQ-SIM from the symbol menu',s.sym==='MNQ-SIM'],['Switch to the 1-hour timeframe',s.tf==='1H'],['Choose the two-chart layout',s.lay==='2']],after:()=>{const q=document.createElement('div');el.appendChild(q);picks(q,[{q:'With the 1-hour chart on the left, what does the second chart show?',o:['The 4-hour chart: one timeframe higher','The 1-minute chart','A different instrument'],a:0,why:'A higher timeframe beside the trading timeframe, for top-down analysis.'}],done,'Workspace set up.')}});
},
'ws-ind'(el,done){
 const st=wsState({});WS(el,{st,show:['tf','ind'],task:s=>[['Turn on the 20 EMA',!!s.ind.e20],['Turn on the 200 EMA',!!s.ind.e200],['Turn on volume',!!s.ind.vol]],after:()=>{const cs=WSD['MES-SIM']['15m'],c=cs.map(x=>x[3]),e2=emaA(c,200).pop(),L=c[c.length-1],q=document.createElement('div');el.appendChild(q);
  picks(q,[{q:'Which line reacts faster to recent prices?',o:['The 20 EMA (solid)','The 200 EMA (dashed)'],a:0,why:'Fewer periods, so it follows price more closely.'},{q:`On the 15-minute chart, the last price is ${fp(L)} and the 200 EMA is ${fp(Math.round(e2*4)/4)}. Where is price?`,o:['Above the 200 EMA','Below the 200 EMA'],a:L>e2?0:1,why:'Compare the two numbers.'},{q:'Would adding ten more indicators give much more information?',o:['No: most are calculated from the same prices','Yes, always'],a:0,why:'Keep only what your plan uses.'}],done,'Indicators added and read.')}});
},
'ws-wl'(el,done){
 const st=wsState({wl:['MES-SIM','MYM-SIM']});const want=['MES-SIM','MNQ-SIM','MGC-SIM'];
 WS(el,{st,show:['wl','sym'],task:s=>[['Add MNQ-SIM and MGC-SIM',s.wl.includes('MNQ-SIM')&&s.wl.includes('MGC-SIM')],['Remove MYM-SIM',!s.wl.includes('MYM-SIM')],['Finish with exactly MES-SIM, MNQ-SIM and MGC-SIM',s.wl.length===3&&want.every(x=>s.wl.includes(x))]],after:()=>{S.wsWatch=[...st.wl];save();
  const ch=want.map(x=>{const c=WSD[x]['15m'];return(c[c.length-1][3]-c[c.length-27][3])/c[c.length-27][3]*100}),mx=ch.reduce((m,v,i)=>Math.abs(v)>Math.abs(ch[m])?i:m,0),q=document.createElement('div');el.appendChild(q);
  picks(q,[{q:'Over the last session, which instrument on your watchlist moved the most, in percentage terms?',o:want,a:mx,why:`${want[mx]}: ${ch[mx]>=0?'+':''}${ch[mx].toFixed(2)}%.`},{q:'Why compare percentages rather than points?',o:['The instruments have very different prices','Points are always wrong'],a:0,why:'100 points means different things at 2,000 and at 18,000.'}],done,'Watchlist built and saved.')}});
},
'ws-draw'(el,done){
 const st=wsState({lv:JSON.parse(JSON.stringify((S.wsLevels)||{}))});delete st.lv['MES-SIM'];const cs=WSD['MES-SIM']['15m'].slice(innerWidth<600?-40:-60),H=Math.max(...cs.map(c=>c[1])),L=Math.min(...cs.map(c=>c[2])),near=(s,v)=>(s.lv['MES-SIM']||[]).some(x=>Math.abs(x-v)<=1);
 WS(el,{st,show:['draw'],save:s=>{S.wsLevels=s.lv;save()},task:s=>[['Add a level within 1 point of the highest high on the chart',near(s,H)],['Add a level within 1 point of the lowest low',near(s,L)],['Save the levels',!!s.saved&&near(s,H)&&near(s,L)]],after:()=>{$('#wsw').textContent=`Saved. The highest high is ${fp(H)} and the lowest low ${fp(L)}. Saved levels are kept with your progress for this instrument.`;done()}});
},
'ws-paper'(el,done){
 const st=wsState({idx:300});let asked=false;
 WS(el,{st,show:['paper','replay'],task:s=>[['Place a market order with a stop of 2 to 6 points and a target at least twice the stop',!!(s.pos||s.done)&&((s.pos||s.done).sd>=2&&(s.pos||s.done).sd<=6&&(s.pos||s.done).td>=2*(s.pos||s.done).sd)],['Step forward until the trade closes',!!s.done]],after:()=>{if(asked)return;asked=true;const P=st.done,q=document.createElement('div');el.appendChild(q);
  numQs(q,[['Gross result ($): (exit \u2212 entry) \u00d7 direction \u00d7 $5 \u00d7 contracts',`Entry ${fp(P.e)}, exit ${fp(P.x)}, ${P.qty} contract${P.qty>1?'s':''}, ${P.side}`,P.gross,'For a sell, direction is \u22121.'],['Commissions and fees ($)','$0.85 per contract per side, two sides',P.comm,''],['Net result ($)','Gross minus commissions',P.net,'']],done,`Net ${usd2(P.net)}. Costs and slippage come off every trade, even in simulation.`)}});
 if(!st.pos&&!st.done)$('#wsw').textContent='Choose a side, fill in the ticket and place the order.';
},
'ws-alert'(el,done){
 const st=wsState({idx:300});const cs=WSD['MES-SIM']['15m'].slice(301-20,301),RH=Math.max(...cs.map(c=>c[1]));
 WS(el,{st,show:['alert','replay'],task:s=>[[`Set an alert at the recent high of the last 20 candles, ${fp(RH)} (within 0.5 points)`,s.alert!=null&&Math.abs(s.alert-RH)<=.5],['Step forward until the alert fires',!!s.fired&&s.alert!=null&&Math.abs(s.alert-RH)<=.5]],after:()=>{const q=document.createElement('div');el.appendChild(q);picks(q,[{q:'The alert fired. What does the plan say to do now?',o:['Look closely: check the rest of the plan at this level','Buy immediately','Nothing, ever'],a:0,why:'An alert is a reason to look, not a trade signal.'}],done,'Alert set and fired.')}});
}
});

/* ---------- Bonus course round 2: prop firms and the investing simulator ---------- */
const PFD=(()=>{const p=[650,400,700,-350,500,-800,-600,300,-450,-700,200,400],S=50000,DD=2000;let b=S,hw=S;const rows=p.map((x,i)=>{b+=x;hw=Math.max(hw,b);const tr=Math.min(S,hw-DD);return{d:i+1,p:x,b,hw,tr,st:S-DD}});const br=rows.find(r=>r.b<r.tr);return{rows,br:br?br.d:null}})();
function lineSvg(series,o={}){const W=640,H=o.h||220,L=70,R=10,T=10,B=24,all=series.flatMap(s=>s.v),mn=Math.min(...all),mx=Math.max(...all),n=Math.max(...series.map(s=>s.v.length)),sx=i=>L+i*(W-L-R)/Math.max(1,n-1),sy=v=>T+(mx-v)*(H-T-B)/((mx-mn)||1);
 const tk=[mn,(mn+mx)/2,mx];return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria||'Line chart')}">${tk.map(v=>`<line x1="${L}" x2="${W-R}" y1="${sy(v)}" y2="${sy(v)}" stroke="var(--line)"/><text class="tk" x="${L-6}" y="${sy(v)+4}" text-anchor="end">${o.fmt?o.fmt(v):Math.round(v)}</text>`).join('')}${series.map(s=>`<polyline fill="none" stroke="${s.c}" stroke-width="2.5" ${s.dash?`stroke-dasharray="${s.dash}"`:''} points="${s.v.map((v,i)=>`${sx(i)},${sy(v)}`).join(' ')}"/>`).join('')}${o.xl?o.xl.map(([i,t])=>`<text class="tk" x="${sx(i)}" y="${H-6}" text-anchor="${i===0?'start':i>=n-1?'end':'middle'}">${t}</text>`).join(''):''}</svg>`}
const keyL=s=>`<p class="note">${s.map(x=>`<span style="display:inline-block;width:18px;border-top:3px ${x.dash?'dashed':'solid'} ${x.c};vertical-align:middle"></span> ${x.n}`).join(' &nbsp; ')}</p>`;
/* investing simulator: historical eras from the monthly S&P 500 and 10-year yield data */
const IVE=[['A recession and market crash','2007-10'],['A bull market','2013-01'],['High inflation','1976-01'],['A flat market','1966-01']];
function ivMonth(k){const M=MD.spm,i=M.d.indexOf(k);return{s:M.n[i+1]/M.n[i]-1+.02/12,b:M.i[i]/1200-7*(M.i[i+1]-M.i[i])/100,c:Math.max(0,M.i[i]-2)/1200,cpi:(M.n[i+1]/M.r[i+1])/(M.n[i]/M.r[i]),d:M.d[i+1]}}
Object.assign(LABS,{
'pf-cmp'(el,done){
 const F=[['Firm X','$150 a month','$3,000','$2,500 trailing (end of day)','$1,100','None','None','90% to you'],['Firm Y','$90 per attempt','$3,000','$2,000 static','None','No day above 30% of total profit','$140','80% to you'],['Firm Z','$49 a month','$1,000','\u201cFlexible\u201d','\u201cFlexible\u201d','Rules may change at any time without notice','None','\u201cUp to 100%, at our discretion\u201d']];
 el.innerHTML=`<p class="note">Three hypothetical firms with made-up terms, each a $50,000 evaluation. Not real firms.</p><div class="scroll"><table class="stack"><thead><tr><th>Firm</th><th>Fee</th><th>Profit target</th><th>Maximum drawdown</th><th>Daily loss limit</th><th>Consistency and other rules</th><th>Activation fee</th><th>Profit split</th></tr></thead><tbody>${F.map(f=>`<tr>${f.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div id="pcq"></div><div id="pcn"></div>`;
 picks($('#pcq'),[{q:'Which firm\u2019s terms are the biggest red flag?',o:['Firm X','Firm Y','Firm Z'],a:2,why:'Vague limits, rules that can change at any time and payouts \u201cat our discretion\u201d leave you with no clear rights.'},
  {q:'You make $1,500 in your first week. Which firm\u2019s floor stays where it was?',o:['Firm X','Firm Y'],a:1,why:'Y\u2019s drawdown is static; X\u2019s trails up behind your gains.'},
  {q:'You make $2,000 on day 1 and $1,000 over the rest of the evaluation. At Firm Y, can you take a payout?',o:['Not yet: one day is 67% of profit, over the 30% limit','Yes'],a:0,why:'2,000 \u00f7 3,000 = 67%.'}],()=>{
  numQs($('#pcn'),[['Firm X: total cost if you pass in month 3 ($)','Monthly fee \u00d7 months, plus activation',450,'150 \u00d7 3, and no activation fee.'],['Firm Y: total cost if you pass on your second attempt ($)','Fee \u00d7 attempts, plus activation',320,'90 \u00d7 2 + 140.']],done,'Compared. Clear rules, realistic attempts and the total cost matter more than the headline split.')});
},
'pf-trail'(el,done){
 const R=PFD.rows;let k=0;
 el.innerHTML=`<p class="mplan"><b>Hypothetical evaluation.</b> Starting balance $50,000. Trailing drawdown $2,000, measured at the end of each day from the highest end-of-day balance; it stops rising once the floor reaches $50,000. For comparison, a static drawdown would keep the floor at $48,000.</p><div id="ptc"></div><div class="presets"><button id="ptn">Next day</button><button class="btn ghost" id="pta">Show all days</button></div><div class="scroll"><table class="stack" id="ptt"></table></div><div id="ptq"></div>`;
 const draw=()=>{const r=R.slice(0,k),s=[{v:[50000,...r.map(x=>x.b)],c:'var(--accink)',n:'Balance'},{v:[48000,...r.map(x=>x.tr)],c:'var(--red)',dash:'6 4',n:'Trailing floor'},{v:[48000,...r.map(x=>x.st)],c:'#5b6670',dash:'2 4',n:'Static floor'}];
  $('#ptc').innerHTML=lineSvg(s,{fmt:v=>money(v),aria:'Balance with trailing and static drawdown floors, day by day',xl:[[0,'Start'],...r.map(x=>[x.d,'D'+x.d])]})+keyL(s);
  $('#ptt').innerHTML=`<thead><tr><th>Day</th><th>Result</th><th>Balance</th><th>Highest</th><th>Trailing floor</th><th>Status</th></tr></thead><tbody>${r.map(x=>`<tr><td>${x.d}</td><td>${x.p>0?'+'+money(x.p):'\u2212'+money(-x.p)}</td><td>${money(x.b)}</td><td>${money(x.hw)}</td><td>${money(x.tr)}</td><td>${PFD.br&&x.d>=PFD.br?(x.d===PFD.br?'<b>Below the trailing floor: account closed</b>':'(closed)'):'Open'}</td></tr>`).join('')}</tbody>`;
  if(k===R.length&&!$('#ptq').innerHTML){$('#ptn').disabled=$('#pta').disabled=true;const tot=R[PFD.br-1].b-50000;
   numQs($('#ptq'),[['Trailing floor after day 5 ($)','Highest balance \u2212 $2,000',R[4].tr,'Highest so far 51,900.'],['On which day did the balance close below the trailing floor?','Compare each balance with that day\u2019s floor',PFD.br,'',.5],['Room left above the trailing floor at the end of day 9 ($)','Balance \u2212 floor',R[8].b-R[8].tr,'']],()=>{
    const q=document.createElement('div');$('#ptq').appendChild(q);picks(q,[{q:`On day ${PFD.br}, the account was down only ${money(-tot)} from the start. Why did it fail?`,o:['The floor had trailed up behind earlier gains','The daily loss limit','A news rule'],a:0,why:'Gains moved the floor up, so a smaller pullback broke it.'},{q:'Would the static $48,000 floor have been broken?',o:['No','Yes'],a:0,why:`The lowest balance was ${money(Math.min(...R.map(x=>x.b)))}.`}],done,'Simulated. With a trailing drawdown, early gains shrink your room as well as growing your balance.')},'','$')}};
 $('#ptn').onclick=()=>{k=Math.min(R.length,k+1);draw()};$('#pta').onclick=()=>{k=R.length;draw()};draw();
},
'pf-avail'(el,done){
 el.innerHTML=`<p class="mplan"><b>Hypothetical $25,000 evaluation.</b> Trailing drawdown $1,500 from the highest end-of-day balance, which is $25,900. Current balance $25,600. Daily loss limit $500, and nothing lost today yet. Your own rule: risk at most a quarter of today\u2019s allowed loss on any one trade. You trade MES ($5 per point) with an 8-point stop.</p><div id="pan"></div>`;
 numQs($('#pan'),[['The drawdown floor ($)','Highest balance \u2212 drawdown',24400,'25,900 \u2212 1,500.'],['Room left above the floor ($)','Current balance \u2212 floor',1200,'25,600 \u2212 24,400.'],['The most you can lose today ($)','The smaller of the daily limit and the room left',500,''],['Your risk per trade ($)','A quarter of today\u2019s allowed loss',125,''],['MES contracts at an 8-point stop','Risk \u00f7 (8 \u00d7 $5), rounded down',3,'125 \u00f7 40 = 3.1.']],()=>{
  const q=document.createElement('div');el.appendChild(q);picks(q,[{q:'How much of the \u201c$25,000\u201d can you actually lose right now before the account closes?',o:['$1,200','$25,000','$25,600'],a:0,why:'The room above the floor is the real budget.'}],done,'Calculated. Size from the room and the daily limit, never from the account label.')},'All five correct.','contracts');
},
'pf-cost'(el,done){
 el.innerHTML=`<p class="mplan"><b>Jordan, at Firm X</b> ($150 a month, $100 reset fee, no activation fee, 90% split): fails in month 1 and resets, fails in month 2 and resets, passes in month 3.<br><b>Riley, at Firm Y</b> ($90 per attempt, $140 activation fee, 80% split): fails twice, passes on the third attempt, then pays activation.</p><div id="pkn"></div><p class="note">Hypothetical fees.</p>`;
 numQs($('#pkn'),[['Jordan\u2019s total cost ($)','3 months of fees + 2 resets',650,'450 + 200.'],['Profit Jordan must withdraw just to break even, to 2 decimals ($)','Cost \u00f7 0.90',722.22,'650 \u00f7 0.9.',.011],['Riley\u2019s total cost ($)','3 attempts + activation',410,'270 + 140.'],['Profit Riley must withdraw to break even, to 2 decimals ($)','Cost \u00f7 0.80',512.5,'410 \u00f7 0.8.',.011]],()=>{
  const q=document.createElement('div');el.appendChild(q);picks(q,[{q:'What should a budget for evaluations assume?',o:['Several attempts, and fees you may never get back','One attempt and a quick payout','Nothing: fees are refunded'],a:0,why:'Fees are spent whether you pass or not.'}],done,'Added up. The break-even profit comes before any real gain.')},'All four correct.');
},
'pf-viol'(el,done){
 const O=['Violation','Allowed'];
 el.innerHTML=`<p class="mplan"><b>Hypothetical firm rules.</b> Maximum 5 contracts. Daily loss limit $500. No trades from 2 minutes before to 2 minutes after major news. Flat by 4:10 p.m. ET. For a payout, no single day may exceed 40% of total profit. One account per person.</p><div id="pvq"></div>`;
 picks($('#pvq'),[{q:'Still holding a position at 4:30 p.m. ET.',o:O,a:0,why:'Must be flat by 4:10.'},{q:'Trading 3 contracts with a bracket order.',o:O,a:1,why:'Within the contract limit.'},{q:'Losing $450, then stopping for the day.',o:O,a:1,why:'Under the $500 daily limit.'},{q:'Opening a trade 1 minute before the jobs report.',o:O,a:0,why:'Inside the news window.'},{q:'Asking for a payout with $3,000 total profit, $1,500 of it on one day.',o:O,a:0,why:'50% from one day breaks the 40% consistency rule.'},{q:'Opening a second account in a sibling\u2019s name.',o:O,a:0,why:'One account per person; using someone else\u2019s identity can also be fraud.'},{q:'Taking a day off after two losses, as your own rule says.',o:O,a:1,why:'Your own limits can always be stricter.'}],done,'All seven judged. One broken rule can end an account, however profitable it is.');
},
'pf-plan'(el,done){
 S.pfplan=S.pfplan||{dd:'2000',type:'trailing',fdl:'1000',tgt:'3000'};const P=S.pfplan;
 const num=(k,l,ph)=>`<label class="pf" for="pp_${k}"><b>${l}</b><input id="pp_${k}" class="num" data-k="${k}" inputmode="decimal" placeholder="${ph}" value="${esc(P[k]||'')}"></label>`;
 el.innerHTML=`<p class="note">A plan for a hypothetical evaluation, for learning. Real evaluations are for adults only.</p><section class="pls"><h3>The firm\u2019s rules (hypothetical)</h3><div class="pf2">${num('dd','Maximum drawdown ($)','2000')}${num('fdl','Firm daily loss limit ($)','1000')}${num('tgt','Profit target ($)','3000')}</div>${SEG('type',[['trailing','Trailing drawdown'],['static','Static drawdown']],P.type)}</section>
 <section class="pls"><h3>My limits</h3><div class="pf2">${num('rpt','Risk per trade ($)','100')}${num('mds','My daily stop ($)','300')}${num('mxt','Maximum trades per day','2')}${num('att','Maximum attempts I will pay for','2')}${num('bud','Total fee budget ($)','300')}</div><label class="pf" for="pp_after"><b>What I will do if I fail my last attempt</b><textarea id="pp_after" data-k="after" rows="2" placeholder="Stop paying, return to simulation and review my journal">${esc(P.after||'')}</textarea></label><label class="pc"><input type="checkbox" data-k="ok"${P.ok?' checked':''}> I will treat this as a learning exercise until I am an adult with a tested plan, and I will only spend what I could afford to lose entirely</label></section><ul class="checks" id="ppk"></ul><p class="why" id="ppw" aria-live="polite"></p>`;
 const chk=()=>{const n=k=>+P[k]||0,c=[[`Risk per trade is at most a tenth of the drawdown (${money(n('dd')/10)})`,n('rpt')>0&&n('rpt')<=n('dd')/10],[`My daily stop is below the firm\u2019s daily limit${n('fdl')?` (${money(n('fdl'))})`:''} and at most half the drawdown`,n('mds')>0&&n('mds')<n('fdl')&&n('mds')<=n('dd')/2],['Maximum trades per day from 1 to 5',n('mxt')>=1&&n('mxt')<=5],['A cap of 1 to 3 attempts and a fee budget',n('att')>=1&&n('att')<=3&&n('bud')>0],['A written plan for failing the last attempt',String(P.after||'').trim().length>10],['The learning-exercise and affordability commitment',!!P.ok]];
  $('#ppk').innerHTML=c.map(x=>`<li class="${x[1]?'y':''}">${x[0]}</li>`).join('');const all=c.every(x=>x[1]);
  $('#ppw').textContent=n('rpt')&&n('dd')?`At ${money(n('rpt'))} per trade, about ${Math.floor(n('dd')/n('rpt'))} full losses in a row would reach the drawdown${P.type==='trailing'?', fewer after early gains, because the floor trails up':''}.${all?' Your plan is complete and saved.':''}`:'';save();return all};
 el.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){P[t.dataset.k]=t.type==='checkbox'?t.checked:t.value;if(chk())done()}});
 el.addEventListener('change',e=>{const t=e.target;if(t.dataset.k&&t.type==='checkbox'){P[t.dataset.k]=t.checked;if(chk())done()}});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(!b)return;P.type=b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(chk())done()});
 chk();
},
'iv-sim'(el,done){
 S.ivplan=S.ivplan||{};const P=S.ivplan;let ph='setup',e=0,y=0,pf,plan,hist,dec=[],res=[];
 el.innerHTML=`<p class="tag2">VIRTUAL MONEY \u00b7 historical prices</p><div id="ivs"></div><div id="ivr" aria-live="polite"></div><div id="ivd"></div><ol class="lslog" id="ivl"></ol><div id="ivf"></div><p class="note">Historical monthly S&amp;P 500 prices and 10-year Treasury yields (Robert Shiller). Simplifications: stocks earn the index price change plus an assumed 2% a year in dividends; bonds are estimated from the 10-year yield; cash earns the 10-year yield minus 2 points (never below 0). No fees or taxes. Past results do not predict future results.</p>`;
 const setup=()=>{$('#ivs').innerHTML=`<section class="pls"><h3>Your goal and account</h3><p class="k">Goal</p>${SEG('goal',[['ret','Retirement in 30+ years'],['house','A house deposit in 5 years'],['em','An emergency fund']],P.goal)}<p class="k">Account (hypothetical)</p>${SEG('acct',[['roth','Roth IRA'],['tax','Taxable brokerage account'],['sav','Savings account']],P.acct)}</section>
  <section class="pls"><h3>Your portfolio</h3><div class="ctl">${slider('ivst','Stock index fund (%)',0,100,5,P.st??60)}${slider('ivbd','Bond fund (%)',0,100,5,P.bd??30)}</div><p class="rd" id="ivca"></p><label class="pf" for="ivc"><b>Monthly contribution ($, virtual)</b><input id="ivc" class="num" inputmode="decimal" value="${esc(P.c??'200')}"></label><label class="pf" for="ivy"><b>Why this mix?</b><select id="ivy"><option value="">Choose</option><option value="plan">It matches my goal, time horizon and risk tolerance</option><option value="last">It made the most money last year</option><option value="friend">A friend recommended it</option></select></label><div class="presets"><button id="ivgo">Start the simulator</button></div><p class="why" id="ivw" aria-live="polite"></p></section>`;
  const cs=()=>{let s=+$('#ivst').value,b=+$('#ivbd').value;if(s+b>100){b=100-s;$('#ivbd').value=b}$('#ivstv').textContent=s;$('#ivbdv').textContent=b;$('#ivca').textContent=`Cash: ${100-s-b}%`};['ivst','ivbd'].forEach(id=>$('#'+id).oninput=cs);cs()};
 const tgt=()=>({s:P.st/100,b:P.bd/100,c:(100-P.st-P.bd)/100});
 const val=p=>p.s+p.b+p.c,wts=p=>{const v=val(p);return{s:p.s/v,b:p.b/v,c:p.c/v}};
 const startEra=()=>{const t=tgt();pf={s:10000*t.s,b:10000*t.b,c:10000*t.c};plan={...pf};hist={you:[10000],plan:[10000],cpi:1,contrib:10000,peak:10000,dd:0,m:IVE[e][1]};y=0;runYear()};
 const runYear=()=>{const t=tgt(),pause=dec.length&&dec[dec.length-1].e===e&&dec[dec.length-1].c==='pause';let k=hist.m;
  for(let m=0;m<12;m++){const r=ivMonth(k);[pf,plan].forEach((p,j)=>{p.s*=1+r.s;p.b*=1+r.b;p.c*=1+r.c;const amt=j===0&&pause?0:+P.c;p.s+=amt*t.s;p.b+=amt*t.b;p.c+=amt*t.c});if(!pause)hist.contrib+=+P.c;hist.cpi*=r.cpi;hist.you.push(val(pf));hist.plan.push(val(plan));hist.peak=Math.max(hist.peak,val(pf));hist.dd=Math.max(hist.dd,1-val(pf)/hist.peak);k=r.d}
  hist.m=k;const pt=val(plan),pw=wts(plan),dr=Math.max(Math.abs(pw.s-t.s),Math.abs(pw.b-t.b),Math.abs(pw.c-t.c));if(dr>.05)Object.assign(plan,{s:pt*t.s,b:pt*t.b,c:pt*t.c});y++;show()};
 const show=()=>{const w=wts(pf),t=tgt(),v=val(pf),dr=Math.max(Math.abs(w.s-t.s),Math.abs(w.b-t.b),Math.abs(w.c-t.c)),[nm,d0]=IVE[e];
  const s=[{v:hist.you,c:'var(--accink)',n:'Your portfolio'},{v:hist.plan,c:'#5b6670',dash:'6 4',n:'The plan alone (contribute and rebalance at 5 points)'}];
  $('#ivr').innerHTML=`<h3>Era ${e+1} of 4: ${nm} (from ${d0}) \u00b7 year ${y} of 4</h3>${lineSvg(s,{fmt:v=>money(v),aria:`Portfolio value through era ${e+1}`,xl:[[0,d0],[hist.you.length-1,hist.m]]})}${keyL(s)}<div class="scroll"><table class="stack"><tbody><tr><td>Value</td><td>${money(v)}</td></tr><tr><td>Total put in (start plus contributions)</td><td>${money(hist.contrib)}</td></tr><tr><td>Value in start-of-era dollars (after inflation)</td><td>${money(v/hist.cpi)}</td></tr><tr><td>Largest fall from a peak so far</td><td>${(hist.dd*100).toFixed(1)}%</td></tr><tr><td>Current mix (target)</td><td>Stocks ${(w.s*100).toFixed(0)}% (${P.st}%), bonds ${(w.b*100).toFixed(0)}% (${P.bd}%), cash ${(w.c*100).toFixed(0)}% (${100-P.st-P.bd}%)</td></tr><tr><td>Largest drift from target</td><td>${(dr*100).toFixed(1)} points</td></tr></tbody></table></div>`;
  if(y<4){$('#ivd').innerHTML=`<section class="pls"><h3>Your decision for next year</h3><p class="k">Contributions</p>${SEG('c',[['keep','Keep contributing'],['pause','Pause contributions']],'keep')}<p class="k">Rebalance to your target now?</p>${SEG('r',[['yes','Rebalance'],['no','Do not rebalance']],'')}<p class="k">Mix</p>${SEG('a',[['keep','Keep my target'],['cash','Sell everything to cash'],['stock','Move everything into stocks']],'keep')}<label class="pf" for="ivrs"><b>Reason</b><select id="ivrs"><option value="">Choose</option><option value="plan">Following my written plan</option><option value="fear">Prices fell and I am scared</option><option value="greed">Prices rose and I want more</option></select></label><div class="presets"><button id="ivnx">Run the next year</button></div><p class="why" id="ivdw" aria-live="polite"></p></section>`;$('#ivd').dataset.c='keep';$('#ivd').dataset.a='keep';$('#ivd').dataset.r='';$('#ivd').dataset.dr=dr}
  else{res.push({e,you:v,plan:val(plan),put:hist.contrib,real:v/hist.cpi});$('#ivd').innerHTML=e<3?'<div class="presets"><button id="ivne">Start the next era</button></div>':'';if(e===3)final()}};
 const final=()=>{const g=dec.filter(d=>d.ok).length,pc=Math.round(g/dec.length*100),pass=pc>=80;
  $('#ivf').innerHTML=`<div class="fres ${pass?'ok':''}"><b>Followed your plan in ${g} of ${dec.length} decisions (${pc}%)</b><p>${pass?'Passed: you stuck to your plan through every kind of market.':'Not yet: 80% is needed. Review the feedback in the log, then run the simulator again.'}</p><div class="scroll"><table class="stack"><thead><tr><th>Era</th><th>Put in</th><th>Your result</th><th>The plan alone</th><th>Yours after inflation</th></tr></thead><tbody>${res.map(r=>`<tr><td>${IVE[r.e][0]}</td><td>${money(r.put)}</td><td>${money(r.you)}</td><td>${money(r.plan)}</td><td>${money(r.real)}</td></tr>`).join('')}</tbody></table></div><p class="note">Results are shown for learning and are not graded. They depend heavily on the era.</p><div class="presets"><button id="ivag" class="btn ghost">Run the simulator again</button></div></div>`;if(pass)done()};
 el.addEventListener('click',ev=>{const t=ev.target,b=t.closest('[data-sg]');
  if(b){if(ph==='setup')P[b.dataset.sg]=b.dataset.v;else $('#ivd').dataset[b.dataset.sg]=b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));return}
  if(t.id==='ivgo'){P.st=+$('#ivst').value;P.bd=+$('#ivbd').value;P.c=$('#ivc').value;const w=$('#ivw'),c=pnum(P.c),cash=100-P.st-P.bd;
   if(!P.goal||!P.acct){w.textContent='Choose a goal and an account.';return}if(!(c>=0&&c<=2000)){w.textContent='Monthly contribution: $0 to $2,000.';return}
   if(P.acct==='sav'&&cash<100){w.textContent='A savings account holds cash only. Set stocks and bonds to 0, or choose another account.';return}
   if(P.goal==='em'&&P.acct==='roth'){w.textContent='An emergency fund needs quick access; a retirement account limits withdrawals.';return}
   if(P.goal==='em'&&cash<80){w.textContent='An emergency fund might be needed tomorrow: keep at least 80% in cash.';return}
   if(P.goal==='house'&&P.st>40){w.textContent='Five years is short: stocks can fall by half and take years to recover. Keep stocks at 40% or less.';return}
   if(P.goal==='ret'&&P.acct==='sav'){w.textContent='A 30-year goal in a savings account would barely keep up with inflation. Choose an investment account.';return}
   if($('#ivy').value!=='plan'){w.textContent=$('#ivy').value?'That is not a reason based on your goal. Last year\u2019s winner, or a friend\u2019s tip, says nothing about your time horizon.':'Choose a reason.';return}
   save();ph='run';$('#ivs').innerHTML=`<p class="mplan"><b>Your plan:</b> ${({ret:'retirement in 30+ years',house:'a house deposit in 5 years',em:'an emergency fund'})[P.goal]}; ${({roth:'Roth IRA',tax:'taxable brokerage account',sav:'savings account'})[P.acct]}; stocks ${P.st}%, bonds ${P.bd}%, cash ${cash}%; ${money(c)} a month. Rule: check once a year and rebalance when any part drifts more than 5 points. Each era starts again with $10,000 of virtual money.</p>`;e=0;dec=[];res=[];$('#ivl').innerHTML='';startEra();return}
  if(t.id==='ivnx'){const D=$('#ivd').dataset,rs=$('#ivrs').value,w=$('#ivdw');if(!D.r){w.textContent='Choose whether to rebalance.';return}if(!rs){w.textContent='Choose a reason.';return}
   const dr=+D.dr,need=dr>.05,iss=[];if(D.c==='pause')iss.push('pausing contributions breaks the plan, and in a falling market it means buying fewer shares when they are cheapest');if(D.a==='cash')iss.push('selling everything to cash after a move locks in losses and can miss the recovery');if(D.a==='stock')iss.push('moving everything into stocks after a rise raises your risk far beyond your plan');if(need&&D.r==='no')iss.push(`drift was ${(dr*100).toFixed(1)} points, over your 5-point rule, so the plan says rebalance`);if(rs!=='plan')iss.push(rs==='fear'?'the reason was fear, not the plan':'the reason was wanting more, not the plan');
   const ok=!iss.length;dec.push({e,c:D.c,ok});$('#ivl').insertAdjacentHTML('beforeend',`<li>Era ${e+1}, end of year ${y}: ${ok?'followed the plan.':'off-plan: '+iss.join('; ')+'.'}</li>`);
   const v=val(pf),T=tgt();if(D.a==='cash')Object.assign(pf,{s:0,b:0,c:v});else if(D.a==='stock')Object.assign(pf,{s:v,b:0,c:0});else if(D.r==='yes')Object.assign(pf,{s:v*T.s,b:v*T.b,c:v*T.c});runYear();return}
  if(t.id==='ivne'){e++;startEra();return}
  if(t.id==='ivag'){$('#ivf').innerHTML='';$('#ivr').innerHTML='';$('#ivd').innerHTML='';$('#ivl').innerHTML='';ph='setup';setup()}});
 setup();
}
});

/* ---------- Bonus course round 3: trading simulator and readiness plans ---------- */
function tsSession(mode,seed){const r=seeded(seed*104729+7);
 if(mode==='hist'){const A=MD.aapl,n=110,s=Math.floor(r()*(A.d.length-n));const sl=k=>A[k].slice(s,s+n);const o=sl('o'),h=sl('h'),l=sl('l'),c=sl('c');return{mode,cs:o.map((x,i)=>[x,h[i],l[i],c[i]]),vol:sl('v'),start:40,lab:`Historical: Apple Inc. (AAPL) daily prices, ${A.d[s+40]} to ${A.d[s+n-1]}`,inst:'AAPL',unit:'shares',pv:1,tick:.01,slip:.02,comm:1,commTxt:'$1 per order',qmax:500,tf:'daily'}}
 let p=4900+Math.floor(r()*300);const A=[[0,p]];for(let i=8;i<=78;i+=6+Math.floor(r()*5)){p+=(r()-.5)*22;A.push([Math.min(i,78),Math.round(p*4)/4])}if(A[A.length-1][0]<78)A.push([78,p]);
 const cs=bridgeCs(A,seed+900,1.3,.9);return{mode,cs,vol:synthVol(cs,seed,600,60),start:6,lab:'Synthetic: MES-SIM 5-minute session, made up, with no edge built in',inst:'MES-SIM',unit:'contracts',pv:5,tick:.25,slip:.25,comm:.85,commTxt:'$0.85 per contract per side',qmax:5,tf:'5-minute'}}
const tsT=(s,i)=>s.mode==='hist'?`Day ${i+1}`:(()=>{const m=9*60+30+5*i;return`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`})();
Object.assign(LABS,{
'ts-sim'(el,done){
 S.tsj=S.tsj||[];S.tsSeed=S.tsSeed||1;const J=S.tsj;let s,i,pos,ord,lv,ind={e:false,v:false},pend=null,acted=false;
 el.innerHTML=`<p class="tag2">SIMULATOR \u00b7 no real orders \u00b7 future candles hidden</p><p class="k">Data</p>${SEG('md',[['syn','Synthetic futures (5-minute)'],['hist','Historical stock (daily)']],'syn')}<div class="presets"><button id="tsn">Start a new session</button></div><p class="note" id="tsl"></p>
 <div class="seg" role="group" aria-label="Indicators"><button type="button" data-ti="e" aria-pressed="false">20 EMA</button><button type="button" data-ti="v" aria-pressed="false">Volume</button></div>
 <div id="tsc"></div><p class="rd" id="tsr" aria-live="polite"></p><div class="presets"><button id="tsx">Next candle</button><button class="btn ghost" id="ts5">Next 5 candles</button></div>
 <div class="lab"><section class="tdl"><h3>Order ticket</h3>${SEG('sd',[['buy','Buy'],['sell','Sell']],'')}${SEG('ty',[['mkt','Market'],['lmt','Limit']],'mkt')}<div class="pf2"><label class="pf" for="tsq"><b id="tsqu">Quantity</b><input id="tsq" class="num" inputmode="numeric" value="1"></label><label class="pf" for="tslp"><b>Limit price (limit orders)</b><input id="tslp" class="num" inputmode="decimal"></label><label class="pf" for="tsst"><b>Stop distance</b><input id="tsst" class="num" inputmode="decimal"></label><label class="pf" for="tstg"><b>Target distance</b><input id="tstg" class="num" inputmode="decimal"></label></div><p class="rd" id="tsrk"></p><div class="presets"><button id="tsgo">Place order</button><button class="btn ghost" id="tscx">Cancel order</button><button class="btn ghost" id="tsbe">Stop to break-even</button><button class="btn ghost" id="tscl">Close at market</button></div><p class="why" id="tsw" aria-live="polite"></p></section>
 <section class="tdl"><h3>Levels</h3><div class="presets"><label class="pf" for="tslv"><b>Price</b><input id="tslv" class="num" inputmode="decimal"></label><button id="tslb">Add level</button></div><p class="rd" id="tsll"></p></section></div>
 <ol class="lslog" id="tslog"></ol><div id="tsjf"></div><section class="tdl"><h3>Journal</h3><div class="scroll"><table class="stack" id="tsjt"></table></div><div class="presets"><button class="btn ghost" id="tscsv">Download journal (CSV)</button></div><div id="tsrv"></div></section>`;
 const w=t=>$('#tsw').textContent=t,log=t=>$('#tslog').insertAdjacentHTML('beforeend',`<li>${t}</li>`),fmt=v=>s.mode==='hist'?usd2(v):fp(v);
 const newS=mode=>{s=tsSession(mode,S.tsSeed++);save();i=s.start;pos=null;ord=null;lv=[];pend=null;acted=false;$('#tslog').innerHTML='';$('#tsjf').innerHTML='';$('#tsl').textContent=s.lab.replace(/, \d{4}-\d\d-\d\d to \d{4}-\d\d-\d\d/,', dates hidden until the end')+'. Costs: '+s.commTxt+', slippage '+fmt(s.slip)+(s.mode==='hist'?' per share':' points')+' on market and stop orders.';$('#tsqu').textContent=`Quantity (${s.unit}, 1 to ${s.qmax})`;draw()};
 const cost=q=>s.mode==='hist'?s.comm:s.comm*q;
 const draw=()=>{const a=Math.max(0,i-59),cs=s.cs.slice(a,i+1),cl=s.cs.slice(0,i+1).map(c=>c[3]),e=emaA(cl,20).slice(a),L=lv.map(v=>[v,'level '+fmt(v)]);if(pos)L.push([pos.e,'entry'],[pos.sl,'stop'],[pos.tg,'target']);if(ord&&ord.ty==='lmt')L.push([ord.lp,'limit']);
  const rg=ind.e?[Math.min(...e),Math.max(...e)]:[];if(ind.v){const lo=Math.min(...cs.map(c=>c[2])),hi=Math.max(...cs.map(c=>c[1]));rg.push(lo-(hi-lo)*.35)}
  const f=fchart(cs,{h:innerWidth<600?380:300,w:innerWidth<600?420:640,levels:L,rng:rg,aria:`${s.inst} ${s.tf} chart up to ${tsT(s,i)}`});let g='';if(ind.e)g+=`<polyline fill="none" stroke="#b8860b" stroke-width="2" points="${e.map((v,k)=>`${f.sx(k)},${f.sy(v)}`).join(' ')}"/>`;
  if(ind.v){const v=s.vol.slice(a,i+1),mx=Math.max(...v);g+=v.map((x,k)=>`<rect x="${f.sx(k)-f.cw*.3}" y="${f.H-14-x/mx*40}" width="${f.cw*.6}" height="${x/mx*40}" fill="var(--mute)" opacity=".45"/>`).join('')}
  $('#tsc').innerHTML=f.svg.replace('</svg>',g+'</svg>');const c=s.cs[i];$('#tsr').textContent=`${s.inst}, ${tsT(s,i)} (${i-s.start+1} of ${s.cs.length-s.start}): ${ohlc(c)}. ${pos?`Open ${pos.side} ${pos.q} from ${fmt(pos.e)}, stop ${fmt(pos.sl)}, target ${fmt(pos.tg)}.`:ord?`Working ${ord.ty==='lmt'?'limit':'market'} ${ord.side} order.`:'Flat.'}`;
  $('#tsll').textContent=lv.length?lv.map(fmt).join(', '):'No levels.';el.querySelectorAll('[data-ti]').forEach(b=>b.setAttribute('aria-pressed',String(ind[b.dataset.ti])));
  const q=pnum($('#tsq').value),sd=pnum($('#tsst').value);$('#tsrk').textContent=q>0&&sd>0?`Risk if stopped: about ${usd2(sd*s.pv*q+cost(q)*2+s.slip*s.pv*q*2)} including costs and slippage.`:'';
  const end=i>=s.cs.length-1;$('#tsx').disabled=$('#ts5').disabled=end||!!pend;jt()};
 const close=(x,why)=>{const d=pos.side==='buy'?1:-1,gross=(x-pos.e)*d*s.pv*pos.q,costs=cost(pos.q)*2,net=gross-costs,risk=pos.sd*s.pv*pos.q;
  log(`${tsT(s,i)}: exit at ${fmt(x)} (${why}). Gross ${usd2(gross)}, costs ${usd2(costs)}, net ${usd2(net)}.`);pend={kind:'Trade',side:pos.side==='buy'?'Long':'Short',q:pos.q,entry:pos.e,exit:x,gross:+gross.toFixed(2),costs:+costs.toFixed(2),net:+net.toFixed(2),R:+(net/risk).toFixed(2)};pos=null;acted=true;jform()};
 const jform=()=>{$('#tsjf').innerHTML=`<div class="tkt"><p><b>Journal this ${pend.kind==='Trade'?'trade':'session'} before continuing.</b></p><label class="pf" for="tjs"><b>Setup</b><select id="tjs"><option value="">Choose</option>${['ORB breakout and retest','Supply and demand entry model','Trend pullback','Range edge','No setup appeared','Other'].map(x=>`<option>${x}</option>`).join('')}</select></label><p class="k">Did you follow every rule of your plan?</p>${SEG('jr',[['Yes','Yes'],['No','No']],'')}<label class="pf" for="tjn"><b>Note (what happened, how you felt)</b><input id="tjn" maxlength="160"></label><div class="presets"><button id="tjb">Save to journal</button></div><p class="why" id="tjw" aria-live="polite"></p></div>`;draw()};
 const step=()=>{if(pend){w('Journal the last trade first.');return}if(i>=s.cs.length-1)return;i++;const c=s.cs[i];
  if(ord){const d=ord.side==='buy'?1:-1;let fx=null;if(ord.ty==='mkt')fx=c[0]+d*s.slip;else if(d>0?c[2]<=ord.lp:c[1]>=ord.lp)fx=d>0?Math.min(ord.lp,c[0]):Math.max(ord.lp,c[0]);
   if(fx!=null){fx=Math.round(fx/s.tick)*s.tick;pos={side:ord.side,q:ord.q,e:fx,sd:ord.sd,sl:fx-d*ord.sd,tg:fx+d*ord.td};log(`${tsT(s,i)}: filled ${ord.side} ${ord.q} at ${fmt(fx)}${ord.ty==='mkt'?' (with slippage)':''}.`);ord=null}}
  if(pos&&pos.closeNow){close(c[0]-(pos.side==='buy'?1:-1)*s.slip,'closed at market');}
  else if(pos){const d=pos.side==='buy'?1:-1;if(d>0?c[2]<=pos.sl:c[1]>=pos.sl)close(pos.sl-d*s.slip,'stop');else if(d>0?c[1]>=pos.tg:c[2]<=pos.tg)close(pos.tg,'target');}
  if(i>=s.cs.length-1){if(pos)close(c[3],'end of session');if(ord){ord=null;log('Unfilled order cancelled at the end of the session.')}$('#tsl').textContent=s.lab+'.';if(!pend&&!acted){pend={kind:'No trade',side:'',q:0,entry:'',exit:'',gross:0,costs:0,net:0,R:0};jform()}log('Session over.'+(s.mode==='hist'?' The dates are now shown above.':''))}
  draw()};
 const jt=()=>{$('#tsjt').innerHTML=`<thead><tr><th>#</th><th>Data</th><th>Kind</th><th>Side</th><th>Setup</th><th>Net</th><th>R</th><th>Rules followed</th></tr></thead><tbody>${J.map((j,k)=>`<tr><td>${k+1}</td><td>${esc(j.inst)}</td><td>${j.kind}</td><td>${j.side}</td><td>${esc(j.setup)}</td><td>${usd2(j.net)}</td><td>${j.R}</td><td>${j.rules}</td></tr>`).join('')||'<tr><td colspan="8">Nothing yet.</td></tr>'}</tbody>`;review()};
 const review=()=>{if(J.length<3||$('#tsrv').dataset.on)return;$('#tsrv').dataset.on=1;const T=J.filter(j=>j.kind==='Trade'),W=T.filter(j=>j.net>0),rf=J.filter(j=>j.rules==='Yes').length;
  $('#tsrv').innerHTML=`<h3>Review</h3><p class="rd">${J.length} entries: ${T.length} trade${T.length===1?'':'s'}, ${J.length-T.length} no-trade session${J.length-T.length===1?'':'s'}. Win rate ${T.length?Math.round(W.length/T.length*100):0}%. Net ${usd2(T.reduce((a,j)=>a+j.net,0))} after ${usd2(T.reduce((a,j)=>a+j.costs,0))} of costs. Average ${T.length?(T.reduce((a,j)=>a+j.R,0)/T.length).toFixed(2):'0.00'}R. Rules followed in ${rf} of ${J.length} (${Math.round(rf/J.length*100)}%).</p><label class="pf" for="trv1"><b>What matters most in this review?</b><select id="trv1"><option value="">Choose</option><option value="r">How often I followed my rules</option><option value="p">How much I made</option></select></label><label class="pf" for="trv2"><b>One specific thing I will practise next session</b><input id="trv2" maxlength="160" placeholder="Wait for the confirmation close"></label><div class="presets"><button id="trvb">Save my review</button></div><p class="why" id="trvw" aria-live="polite"></p>`};
 el.addEventListener('click',ev=>{const t=ev.target,b=t.closest('[data-sg]');
  if(b){b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));el.dataset[b.dataset.sg]=b.dataset.v;return}
  const ti=t.closest('[data-ti]');if(ti){ind[ti.dataset.ti]=!ind[ti.dataset.ti];draw();return}
  if(t.id==='tsn'){if(pend){w('Journal the last trade first.');return}newS(el.dataset.md||'syn');w('');return}
  if(t.id==='tsx'){step();return}if(t.id==='ts5'){for(let k=0;k<5&&!pend;k++)step();return}
  if(t.id==='tslb'){const v=pnum($('#tslv').value);if(isNaN(v)){w('Enter a price.');return}lv.push(v);draw();return}
  if(t.id==='tsgo'){if(pos||ord){w('One position or order at a time.');return}if(i>=s.cs.length-1){w('The session is over.');return}const side=el.dataset.sd,ty=el.dataset.ty||'mkt',q=pnum($('#tsq').value),sd=pnum($('#tsst').value),td=pnum($('#tstg').value),lp=pnum($('#tslp').value);
   if(!side){w('Choose buy or sell.');return}if(!(Number.isInteger(q)&&q>=1&&q<=s.qmax)){w(`Quantity: a whole number from 1 to ${s.qmax}.`);return}if(!(sd>0&&td>0)){w('Enter a stop and a target distance.');return}
   const c=s.cs[i][3];if(ty==='lmt'&&(isNaN(lp)||(side==='buy'?lp>=c:lp<=c))){w(`A ${side} limit must be ${side==='buy'?'below':'above'} the last price, ${fmt(c)}.`);return}
   ord={side,ty,q,sd,td,lp};log(`${tsT(s,i)}: ${ty==='lmt'?`limit ${side} at ${fmt(lp)}`:`market ${side}`}, ${q} ${q===1?s.unit.slice(0,-1):s.unit}, stop ${sd} and target ${td} away.`);w('Order working. Press Next candle.');draw();return}
  if(t.id==='tscx'){if(!ord){w('No working order.');return}ord=null;log(`${tsT(s,i)}: order cancelled.`);draw();return}
  if(t.id==='tsbe'){if(!pos){w('No open position.');return}pos.sl=pos.e;log(`${tsT(s,i)}: stop moved to break-even.`);draw();return}
  if(t.id==='tscl'){if(!pos){w('No open position.');return}pos.closeNow=true;w('Will close at the next candle\u2019s open.');return}
  if(t.id==='tjb'){const su=$('#tjs').value,ru=el.dataset.jr,n=$('#tjn').value.trim();if(!su||!ru){$('#tjw').textContent='Choose a setup and answer the rules question.';return}J.push({...pend,inst:s.inst,setup:su,rules:ru,note:n,date:today()});save();pend=null;el.dataset.jr='';$('#tsjf').innerHTML='';w('Saved to your journal.');draw();return}
  if(t.id==='tscsv'){const H=['date','inst','kind','side','q','entry','exit','gross','costs','net','R','setup','rules','note'],q=v=>`"${String(v??'').replace(/"/g,'""')}"`;const csv=[H.join(','),...J.map(j=>H.map(h=>q(j[h])).join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='simulator-journal.csv';document.body.appendChild(a);a.click();a.remove();return}
  if(t.id==='trvb'){const a=$('#trv1').value,x=$('#trv2').value.trim(),w2=$('#trvw');if(a!=='r'){w2.textContent=a?'Profit over a few trades is mostly luck. Rule-following is what you control.':'Choose an answer.';return}if(x.length<8){w2.textContent='Write one specific thing to practise.';return}S.tsReview={date:today(),next:x};save();w2.textContent='Review saved. Practise that one thing next session.';done()}});
 el.addEventListener('input',e=>{if(['tsq','tsst'].includes(e.target.id)&&s)draw()});
 el.dataset.md='syn';el.dataset.ty='mkt';newS('syn');
},
'rd-inv'(el,done){rdPlan(el,done,'inv')},
'rd-trd'(el,done){rdPlan(el,done,'trd')}
});
function rdPlan(el,done,kind){
 const K=kind==='inv'?'rdinv':'rdtrd';S[K]=S[K]||{};const P=S[K],ip=S.ivplan||{},tj=S.tsj||[],cj=S.journal||[],f2=(S.final2||{}).best,f3=(S.final3||{}).best;
 const rfT=tj.length?Math.round(tj.filter(j=>j.rules==='Yes').length/tj.length*100):null;
 const W=kind==='inv'?['I have no emergency fund yet','I have high-interest debt','I may need this money within my time horizon','Someone is pressuring me to start','I do not fully understand what I would buy']:['I have no emergency fund yet','I have high-interest debt','The money is not true risk capital','Someone is pressuring me to start','I broke my rules in simulation recently','I want to win back losses or cope with stress'];
 const txt=(k,l,ph)=>`<label class="pf" for="rd_${k}"><b>${l}</b><textarea id="rd_${k}" data-k="${k}" rows="2" placeholder="${ph}">${esc(P[k]||'')}</textarea></label>`;
 const num=(k,l,ph)=>`<label class="pf" for="rd_${k}"><b>${l}</b><input id="rd_${k}" class="num" data-k="${k}" inputmode="decimal" placeholder="${ph}" value="${esc(P[k]||'')}"></label>`;
 const cb=(k,l)=>`<label class="pc"><input type="checkbox" data-k="${k}"${P[k]?' checked':''}> ${l}</label>`;
 if(kind==='inv'&&P.goal==null&&ip.goal)P.goal={ret:'Retirement in 30+ years',house:'A house deposit in 5 years',em:'An emergency fund'}[ip.goal];
 if(kind==='inv'&&P.mix==null&&ip.st!=null)P.mix=`Stocks ${ip.st}%, bonds ${ip.bd}%, cash ${100-ip.st-ip.bd}%; rebalance when any part drifts more than 5 points`;
 const sec=(i,t,b)=>`<section class="pls" id="rds${i}"><h3><span class="pnum" aria-hidden="true">${i}</span>${t} <small class="pst" id="rdst${i}"></small></h3>${b}</section>`;
 const status=(ok,t)=>`<li class="${ok?'y':''}">${t}</li>`;
 const inv=()=>`${sec(1,'Age',`<p class="k">Are you 18 or older?</p>${SEG('adult',[['y','Yes'],['n','No, I am under 18']],P.adult)}<p class="note">No other personal details are asked for.</p>`)}
 ${sec(2,'Financial readiness',`${cb('ef','I have an emergency fund of 3 to 6 months of essential expenses (or a parent or guardian manages this)')}${cb('debt','I have no high-interest debt, such as credit card balances')}${cb('need','I will not need this money before my goal\u2019s time horizon')}`)}
 ${sec(3,'Goal and account',`${txt('goal','My goal and time horizon','Retirement in 30+ years')}<p class="k">Account</p><div id="rdacc"></div>`)}
 ${sec(4,'Written rules',`${txt('mix','My mix and rebalancing rule','Stocks 60%, bonds 30%, cash 10%; rebalance at 5 points')}${num('amt','Monthly amount ($)','100')}`)}
 ${sec(5,'Practice',`<ul class="checks">${status(S.labs['iv-sim'],'Investing simulator completed (Bonus Module 4)')}${status(S.labs['bx-check'],'Broker-selection checklist made (Bonus Module 1)')}</ul>${cb('explain','I can explain my plan, my account, its fees and my worst case to someone else')}`)}
 ${sec(6,'Review and learning',`${SEG('rev',[['q','Review every quarter'],['y','Review every year']],P.rev)}${txt('learn','What I will keep learning','One topic a month, for example index fund costs')}`)}
 ${sec(7,'Conditions that would make me wait',`<p class="k">Tick any that are true today.</p>${W.map((x,k)=>cb('w'+k,x)).join('')}${cb('wnone','None of these is true today')}`)}`;
 const trd=()=>`${sec(1,'Age',`<p class="k">Are you 18 or older?</p>${SEG('adult',[['y','Yes'],['n','No, I am under 18']],P.adult)}<p class="note">No other personal details are asked for. Under 18, this becomes a simulation-only practice plan.</p>`)}
 ${sec(2,'Financial readiness',`${cb('ef','I have an emergency fund, separate from any trading money')}${cb('debt','I have no high-interest debt')}${cb('rc','Any trading money would be risk capital: money I could lose entirely without harming my needs')}${num('cap','Maximum risk capital I would ever use ($, 0 if none)','0')}`)}
 ${sec(3,'Knowledge',`<ul class="checks">${status(f2>=80,`Course 2 final assessment: ${f2!=null?f2+'%':'not taken'} (80% needed)`)}${status(f3>=80,`Course 3 final assessment: ${f3!=null?f3+'%':'not taken'} (80% needed)`)}</ul>${cb('explain','I can explain my setup, my costs and my worst day to someone else')}`)}
 ${sec(4,'Written rules',`<ul class="checks">${status(S.labs['tp-plan'],'ORB trading plan written (Course 2)')}${status(S.labs['cp-play'],'Advanced playbook written (Course 3)')}</ul><div class="pf2">${num('rpt','Maximum risk per trade (% of risk capital)','1')}${num('dl','Daily loss limit (R)','2')}${num('stop','Total loss at which I stop and return to simulation (% of risk capital)','20')}</div>`)}
 ${sec(5,'Practice requirements',`<div class="pf2">${num('nt','Simulated trades I require before real money','50')}${num('rf','Rule-following I require (%)','90')}</div><p class="rd">So far: ${tj.length} simulator journal entries${rfT!=null?`, rules followed in ${rfT}%`:''}; ${cj.length} Course 2 journal entries.</p>`)}
 ${sec(6,'Review and learning',`${SEG('rev',[['w','Review every week'],['m','Review every month']],P.rev)}${txt('learn','What I will keep learning','One topic a month')}`)}
 ${sec(7,'Conditions that would make me wait or stop',`<p class="k">Tick any that are true today.</p>${W.map((x,k)=>cb('w'+k,x)).join('')}${cb('wnone','None of these is true today')}${txt('stopwhen','I will stop and return to simulation if\u2026','I hit my daily limit twice in a week, or break a rule')}`)}`;
 el.innerHTML=`<p class="note">A plan for learning and reflection. Not financial advice. Everything practical in this academy stays simulated.</p>${kind==='inv'?inv():trd()}<div class="plend"><div id="rdv" class="fres" aria-live="polite"></div><div class="presets"><button id="rdd">Download my readiness plan</button></div></div>`;
 const n=k=>+P[k]||0,t=k=>String(P[k]||'').trim();let minor,wt;const upd=()=>{minor=P.adult==='n';wt=W.map((x,k)=>P['w'+k]?x:null).filter(Boolean)};upd();
 const acc=()=>{upd();if(kind!=='inv')return;$('#rdacc').innerHTML=minor?`<p class="mplan">Under 18: a custodial account (UTMA or UGMA) managed by a parent or guardian, or a custodial Roth IRA if you have earned income. Talk it through with them.</p>${cb('cust','I will talk to a parent or guardian about a custodial account')}`:SEG('acct',[['roth','Roth or traditional IRA'],['tax','Taxable brokerage account'],['sav','Savings account (for an emergency fund)']],P.acct);el.querySelectorAll('#rdacc [data-k]').forEach(x=>{})};
 const st=()=>{const wOk=wt.length>0||!!P.wnone,wClash=wt.length>0&&P.wnone;
  if(kind==='inv')return[!!P.adult,true,t('goal').length>3&&(minor?!!P.cust:!!P.acct),t('mix').length>5&&n('amt')>=0&&P.amt!=null&&P.amt!=='',!!P.explain,!!P.rev&&t('learn').length>3,wOk&&!wClash];
  return[!!P.adult,P.cap!=null&&P.cap!==''&&n('cap')>=0,!!P.explain,n('rpt')>0&&n('dl')>0&&n('stop')>0,n('nt')>0&&n('rf')>0,!!P.rev&&t('learn').length>3,wOk&&!wClash&&t('stopwhen').length>5]};
 const gates=()=>{if(kind==='inv'){const g=[[P.ef,'an emergency fund'],[P.debt,'no high-interest debt'],[P.need,'money not needed before the time horizon'],[S.labs['iv-sim'],'the investing simulator completed']];return g.filter(x=>!x[0]).map(x=>x[1])}
  const g=[[P.ef,'an emergency fund'],[P.debt,'no high-interest debt'],[P.rc&&n('cap')>0,'risk capital you could lose entirely'],[f2>=80,'Course 2 assessment passed'],[f3>=80,'Course 3 assessment passed'],[S.labs['tp-plan']||S.labs['cp-play'],'a written trading plan'],[n('rpt')>0&&n('rpt')<=2,'risk per trade of 2% or less'],[n('nt')>0&&tj.length>=n('nt'),`${n('nt')||'your required number of'} simulated trades journaled (you have ${tj.length})`],[rfT!=null&&rfT>=n('rf')&&n('rf')>0,`rule-following of at least ${n('rf')||'your required'}% (you have ${rfT??0}%)`]];return g.filter(x=>!x[0]).map(x=>x[1])};
 const draw=user=>{upd();const s=st();s.forEach((v,k)=>{$('#rdst'+(k+1)).textContent=v?'\u2713 Complete':'';$('#rds'+(k+1)).classList.toggle('ok',v)});const all=s.every(Boolean),g=gates(),wait=wt.length>0;
  const V=$('#rdv');if(!all){V.className='fres';V.innerHTML=`<b>${s.filter(Boolean).length} of 7 sections complete.</b>${P.wnone&&wt.length?'<p>You ticked \u201cnone of these\u201d and some conditions. Untick one.</p>':''}`;}
  else if(minor){V.className='fres ok';V.innerHTML=kind==='inv'?'<b>Your path: learn, then a custodial account with a parent or guardian.</b><p>Keep practising in the simulators and revisit this plan with them.</p>':'<b>Your path: simulation only.</b><p>Real futures, margin, options, day trading and prop firm evaluations are for adults. Keep simulating, keep journaling, and revisit this plan when you are 18.</p>'}
  else if(wait||g.length){V.className='fres';V.innerHTML=`<b>Your plan says: wait.</b><p>${wait?'True today: '+wt.join('; ')+'. ':''}${g.length?'Not yet met: '+g.join('; ')+'.':''}</p><p>Waiting is a decision, and your plan is saved for when these change.</p>`}
  else{V.className='fres ok';V.innerHTML=`<b>You meet your own written conditions${kind==='trd'?' to consider a very small real start':''}.</b><p>That is not a recommendation or a promise of profit. ${kind==='trd'?'Most day traders lose money; keep risk tiny and follow your stop rule.':''} Consider talking to a licensed financial professional.</p>`}
  save();if(user&&all)done()};
 el.addEventListener('input',e=>{const x=e.target;if(x.dataset.k){P[x.dataset.k]=x.type==='checkbox'?x.checked:x.value;draw(true)}});
 el.addEventListener('change',e=>{const x=e.target;if(x.dataset.k&&x.type==='checkbox'){P[x.dataset.k]=x.checked;draw(true)}});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(b){P[b.dataset.sg]=b.dataset.v;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(b.dataset.sg==='adult'){acc()}draw(true);return}
  if(e.target.id==='rdd'){upd();const g=gates(),E=v=>esc(String(v??'')).replace(/\n/g,'<br>')||'<i>Not filled in</i>',yn=v=>v?'Yes':'No';
   const body=kind==='inv'?`<h2>Financial readiness</h2><p>Emergency fund: ${yn(P.ef)}<br>No high-interest debt: ${yn(P.debt)}<br>Money not needed before the horizon: ${yn(P.need)}</p><h2>Goal and account</h2><p>${E(P.goal)}<br>${minor?'Custodial account with a parent or guardian':E(({roth:'Roth or traditional IRA',tax:'Taxable brokerage account',sav:'Savings account'})[P.acct])}</p><h2>Written rules</h2><p>${E(P.mix)}<br>Monthly amount: ${P.amt?money(n('amt')):E('')}</p>`
    :`<h2>Financial readiness</h2><p>Emergency fund: ${yn(P.ef)}<br>No high-interest debt: ${yn(P.debt)}<br>Risk capital only: ${yn(P.rc)}<br>Maximum risk capital: ${money(n('cap'))}</p><h2>Knowledge</h2><p>Course 2 assessment: ${f2??'not taken'}${f2!=null?'%':''}<br>Course 3 assessment: ${f3??'not taken'}${f3!=null?'%':''}</p><h2>Limits</h2><p>Risk per trade: ${E(P.rpt)}%<br>Daily loss limit: ${E(P.dl)}R<br>Stop and return to simulation at a total loss of ${E(P.stop)}%</p><h2>Practice requirements</h2><p>${E(P.nt)} simulated trades with ${E(P.rf)}% rule-following. Current: ${tj.length} entries${rfT!=null?`, ${rfT}%`:''}.</p><h2>I will stop if</h2><p>${E(P.stopwhen)}</p>`;
   const verdict=minor?(kind==='inv'?'Learn, then a custodial account with a parent or guardian.':'Simulation only until I am an adult.'):(wt.length||g.length)?'Wait. '+[...wt,...g.map(x=>'not yet: '+x)].join('; ')+'.':'I meet my own written conditions. This is not a recommendation or a promise of profit.';
   const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>My ${kind==='inv'?'investing':'trading'} readiness plan</title><style>body{font:15px/1.6 system-ui,sans-serif;max-width:760px;margin:30px auto;padding:0 20px;color:#101010}h1{font-family:Georgia,serif}h2{font-size:18px;border-bottom:3px solid #005c45;padding-bottom:4px;margin-top:24px}.n{color:#5b6670;font-size:13px}.v{background:#f5f0e6;border-left:6px solid #d4af37;padding:10px 14px}</style></head><body><h1>My ${kind==='inv'?'Investing':'Trading'} Readiness Plan</h1><p class="n">Made in Prosperity Market Academy on ${new Date().toLocaleDateString()}. For learning and reflection; not financial advice.</p><p class="v"><b>My plan says:</b> ${esc(verdict)}</p>${body}<h2>Review and learning</h2><p>${E(({q:'Every quarter',y:'Every year',w:'Every week',m:'Every month'})[P.rev])}<br>${E(P.learn)}</p><h2>Conditions that would make me wait</h2><p>${wt.length?esc(wt.join('; ')):'None ticked today.'}</p></body></html>`;
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=`${kind==='inv'?'investing':'trading'}-readiness-plan.html`;document.body.appendChild(a);a.click();a.remove()}});
 acc();draw(false);
}
