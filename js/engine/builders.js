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
