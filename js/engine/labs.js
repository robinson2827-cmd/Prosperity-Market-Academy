/* Interactive labs. Each takes (el, done) and calls done() when its challenge is met. Keyed by lab id. */
const LABS={
markets(el,done){
 el.innerHTML=`<div class="lab"><div><svg class="ch2" id="sd" role="img" aria-label="Supply and demand chart"></svg></div>
  <div class="ctl">${slider('ld','Demand: buyers\u2019 income and tastes',60,160,1,100)}${slider('ls','Supply: cheaper inputs push right',-40,40,1,0)}
  <div class="presets"><button data-p="-30,100">Drought hits growers</button><button data-p="0,140">Product goes viral</button><button data-p="25,100">New technology</button><button data-p="0,100">Reset</button></div>
  <div class="big"><div><small>Price</small><b id="sdP"></b></div><div><small>Units traded</small><b id="sdQ"></b></div></div>
  <ul class="checks"><li id="c1">Price above $9</li><li id="c2">50 or more units traded</li></ul><p class="note" id="sdN"></p></div></div>`;
 const svg=$('#sd'),ld=$('#ld'),ls=$('#ls');
 const draw=(user)=>{if(!svg.isConnected)return;const D=+ld.value,Sv=+ls.value,P=(D-Sv)/14,Q=D-8*P;
  $('#ldv').textContent=D-100>0?'+'+(D-100):D-100;$('#lsv').textContent=Sv>0?'+'+Sv:Sv;
  const dem=D/8>16?[[D-128,16],[D,0]]:[[0,D/8],[D,0]],sup=Sv<0?[[0,-Sv/6],[Sv+96,16]]:[[Sv,0],[Sv+96,16]];
  plot(svg,{x:[0,160],y:[0,16],xt:[0,40,80,120,160],yt:[0,4,8,12,16],fx:v=>v,fy:v=>'$'+v,xl:'Units traded',yl:'Price',
   lines:[{p:[[0,12.5],[100,0]],c:'ghost'},{p:[[0,0],[96,16]],c:'ghost'},{p:dem,c:'ink',label:'Demand',lp:1,dy:-10,a:'end'},{p:sup,c:'red',label:'Supply',lp:1,dy:16,a:'end',dx:-6}],
   after:(sx,sy)=>`<line class="dash" x1="${sx(Q)}" x2="${sx(Q)}" y1="${sy(P)}" y2="${sy(0)}"/><line class="dash" x1="${sx(0)}" x2="${sx(Q)}" y1="${sy(P)}" y2="${sy(P)}"/><circle class="eq" cx="${sx(Q)}" cy="${sy(P)}" r="8"/><text class="ll ink" x="${sx(Q)+12}" y="${sy(P)+4}">Equilibrium</text>`});
  $('#sdP').textContent='$'+P.toFixed(2);$('#sdQ').textContent=Q.toFixed(0);
  const a=P>9,b=Q>=50;$('#c1').className=a?'y':'';$('#c2').className=b?'y':'';
  const dP=P-100/14,dQ=Q-300/7,e=.05;
  $('#sdN').textContent=Math.abs(dP)<e&&Math.abs(dQ)<e?'This is where the market started. Move a slider.':(dP>e&&dQ>e)||(dP<-e&&dQ<-e)?'Price and quantity moved together: the demand story dominates.':(dP>e&&dQ<-e)||(dP<-e&&dQ>e)?'Price and quantity moved in opposite directions: the supply story dominates.':'Small change: the shifts are offsetting each other.';
  if(user&&a&&b)done()};
 ld.oninput=ls.oninput=()=>draw(true);
 el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const[s,d]=b.dataset.p.split(',');ls.value=s;ld.value=d;draw(true)});
 const ro=new ResizeObserver(()=>draw(false));ro.observe(svg);
},
money(el,done){
 el.innerHTML=`<div class="lab"><div><svg class="ch2" id="cg" role="img" aria-label="Savings growth chart"></svg></div>
  <div class="ctl">${slider('mm','Saved each month',50,1000,25,200)}${slider('mr','Annual return',0,10,.5,7)}${slider('my','Years',5,45,1,25)}${slider('mi','Inflation',0,6,.5,3)}
  <div class="big"><div><small>Balance</small><b id="cgN"></b></div><div><small>In today\u2019s money</small><b id="cgR"></b></div><div><small>You paid in</small><b id="cgC"></b></div></div>
  <ul class="checks"><li id="m1">$100,000 or more in today\u2019s money</li><li id="m2">$250 a month or less</li></ul><p class="note" id="cg72"></p></div></div>`;
 const svg=$('#cg'),ins=['mm','mr','my','mi'].map(i=>$('#'+i));
 const draw=(user)=>{if(!svg.isConnected)return;const[m,r,n,inf]=ins.map(i=>+i.value),i=r/1200;
  $('#mmv').textContent=money(m);$('#mrv').textContent=r+'%';$('#myv').textContent=n;$('#miv').textContent=inf+'%';
  const nom=[],real=[],con=[];for(let y=0;y<=n;y++){const k=12*y,fv=i?m*((1+i)**k-1)/i:m*k;nom.push([y,fv]);real.push([y,fv/(1+inf/100)**y]);con.push([y,m*k])}
  const{top,t:ty}=axis(nom[n][1]*1.05),step=n>30?10:5,xt=[];for(let y=0;y<=n;y+=step)xt.push(y);
  plot(svg,{x:[0,n],y:[0,top],xt,yt:ty,fx:v=>v,fy:kfmt,xl:'Years from now',yl:'Value',
   lines:[{p:con,c:'mut',label:'You paid in',dy:18},{p:real,c:'ink',label:'Today\u2019s money'},{p:nom,c:'red',label:'Balance'}],
   after:(sx,sy)=>`<circle class="eq" cx="${sx(n)}" cy="${sy(nom[n][1])}" r="6"/>`});
  $('#cgN').textContent=kfmt(nom[n][1]);$('#cgR').textContent=kfmt(real[n][1]);$('#cgC').textContent=kfmt(con[n][1]);
  const a=real[n][1]>=1e5,b=m<=250;$('#m1').className=a?'y':'';$('#m2').className=b?'y':'';
  $('#cg72').textContent=r>0?`Rule of 72: at ${r}%, money doubles about every ${(72/r).toFixed(1)} years. Inflation of ${inf}% halves purchasing power in about ${inf>0?(72/inf).toFixed(0)+' years':'never'}.`:'At 0% return, only your contributions remain, and inflation erodes them.';
  if(user&&a&&b)done()};
 ins.forEach(x=>x.oninput=()=>draw(true));
 const ro=new ResizeObserver(()=>draw(false));ro.observe(svg);
},
reading(el,done){
 el.innerHTML=`<div class="lab"><div><p class="k">Northwind Coffee Co. · annual income statement, $ millions</p><div class="wf" id="wf"></div>
  <div class="big" style="margin-top:16px"><div><small>Gross margin</small><b id="rG"></b></div><div><small>Operating margin</small><b id="rO"></b></div><div><small>EPS</small><b id="rE"></b></div><div><small>P/E</small><b id="rP"></b></div><div><small>Market cap</small><b id="rM"></b></div></div>
  <p class="note" id="rN"></p></div>
  <div class="ctl">${slider('rg','Revenue growth',0,30,1,0)}${slider('rc','Cut in operating costs',0,30,1,0)}${slider('rp','Share price',10,60,1,30)}
  <ul class="checks"><li id="r1">Operating margin of 20% or more</li></ul>
  <p class="note">Cost of goods stays at 60% of revenue. Tax is 21% of operating profit; the company has no debt and 40 million shares. Northwind is fictional.</p></div></div>`;
 const ins=['rg','rc','rp'].map(i=>$('#'+i));
 const draw=(user)=>{const[g,c,pr]=ins.map(i=>+i.value);$('#rgv').textContent=g+'%';$('#rcv').textContent=c+'%';$('#rpv').textContent='$'+pr;
  const rev=500*(1+g/100),cogs=.6*rev,opx=120*(1-c/100),oi=rev-cogs-opx,tax=.21*Math.max(oi,0),ni=oi-tax,eps=ni/40,pe=pr/eps,om=oi/rev;
  const rows=[['Revenue',rev,''],['Cost of goods',-cogs,'neg'],['Operating costs',-opx,'neg'],['Operating profit',oi,'tot'],['Tax',-tax,'neg'],['Net profit',ni,'tot']];
  $('#wf').innerHTML=rows.map(r=>`<div class="${r[2]}"><span>${r[0]}</span><i style="width:${(Math.abs(r[1])/rev*100).toFixed(1)}%"></i><span>${r[1]<0?'\u2212':''}${Math.abs(r[1]).toFixed(0)}</span></div>`).join('');
  $('#rG').textContent='40%';$('#rO').textContent=(om*100).toFixed(1)+'%';$('#rE').textContent='$'+eps.toFixed(2);$('#rP').textContent=pe.toFixed(1)+'\u00d7';$('#rM').textContent='$'+(pr*40/1000).toFixed(2)+'B';
  $('#rN').textContent=pe>25?`At ${pe.toFixed(0)}\u00d7 earnings, the price assumes strong growth ahead.`:pe<12?`At ${pe.toFixed(0)}\u00d7 earnings, the market is sceptical about this business.`:`At ${pe.toFixed(0)}\u00d7 earnings, the price sits in a middle range for a steady business.`;
  const a=om>=.2;$('#r1').className=a?'y':'';if(user&&a)done()};
 ins.forEach(x=>x.oninput=()=>draw(true));draw(false);
},
risk(el,done){
 el.innerHTML=`<div class="lab"><div><svg class="ch2" id="pf" role="img" aria-label="Portfolio value over twenty years"></svg><p class="k" style="margin-top:12px">Return each year</p><div class="rets" id="rets"></div></div>
  <div class="ctl">${slider('pw','Stocks in the mix (the rest is bonds)',0,100,10,60)}
  <button class="btn" id="run">Run 20 years</button>
  <div class="big"><div><small>Ending value</small><b id="pE"></b></div><div><small>Worst year</small><b id="pW"></b></div><div><small>Largest drawdown</small><b id="pD"></b></div></div>
  <ul class="checks"><li id="p1">$25,000 or more at the end</li><li id="p2">No year worse than \u221220%</li></ul></div></div>
  <h3>Your runs</h3><div class="scroll"><table class="stack"><thead><tr><th>Stocks</th><th>Ending value</th><th>Worst year</th><th>Drawdown</th><th>Goal</th></tr></thead><tbody id="runs"></tbody></table></div>
  <p class="note">Illustrative assumptions: stocks average 8% a year with 16% volatility, bonds 4% with 6%, rebalanced yearly. Not a forecast.</p>`;
 const svg=$('#pf'),pw=$('#pw');let last=null;
 const sim=w=>{const r=rng(Math.floor(Math.random()*1e9)),z=()=>Math.sqrt(-2*Math.log(r()||1e-9))*Math.cos(2*Math.PI*r());const v=[10000],ret=[];let pk=1e4,dd=0;
  for(let y=1;y<=20;y++){const x=w*(.08+.16*z())+(1-w)*(.04+.06*z());ret.push(x);v.push(v[y-1]*(1+x));pk=Math.max(pk,v[y]);dd=Math.max(dd,1-v[y]/pk)}
  return{w,v,ret,end:v[20],worst:Math.min(...ret),dd}};
 const draw=()=>{if(!last||!svg.isConnected)return;const{top,t:yt}=axis(Math.max(...last.v,26000)*1.05);
  plot(svg,{x:[0,20],y:[0,top],xt:[0,5,10,15,20],yt,fx:v=>v,fy:kfmt,xl:'Year',yl:'Portfolio value',
   extra:(sx,sy)=>`<line class="dash" x1="${sx(0)}" x2="${sx(20)}" y1="${sy(25000)}" y2="${sy(25000)}"/><text class="ll mut" x="${sx(0)+6}" y="${sy(25000)-6}">$25k goal</text>`,
   lines:[{p:last.v.map((v,i)=>[i,v]),c:'ink'}],after:(sx,sy)=>`<circle class="eq" cx="${sx(20)}" cy="${sy(last.end)}" r="7"/>`})};
 const show=(user)=>{const w=+pw.value/100;last=sim(w);draw();
  const m=Math.max(.3,...last.ret.map(Math.abs));
  $('#rets').innerHTML=last.ret.map(x=>`<div title="${(x*100).toFixed(1)}%"><i class="${x<0?'n':''}" style="${x<0?'top:50%':'bottom:50%'};height:${(Math.abs(x)/m*50).toFixed(1)}%"></i></div>`).join('');
  $('#pE').textContent=money(last.end);$('#pW').textContent=(last.worst*100).toFixed(1)+'%';$('#pD').textContent='\u2212'+(last.dd*100).toFixed(0)+'%';
  const a=last.end>=25000,b=last.worst>-.2;$('#p1').className=a?'y':'';$('#p2').className=b?'y':'';
  if(user){S.runs=[{w:pw.value,e:last.end,x:last.worst,d:last.dd,ok:a&&b},...(S.runs||[])].slice(0,6);save();if(a&&b)done()}
  $('#runs').innerHTML=(S.runs||[]).length?S.runs.map(r=>`<tr><td>${r.w}%</td><td>${money(r.e)}</td><td>${(r.x*100).toFixed(1)}%</td><td>\u2212${(r.d*100).toFixed(0)}%</td><td>${r.ok?'Met':'Missed'}</td></tr>`).join(''):'<tr><td colspan="5">Press Run to log your first simulation.</td></tr>'};
 pw.oninput=()=>{$('#pwv').textContent=pw.value+'%'};pw.oninput();
 $('#run').onclick=()=>show(true);
 const ro=new ResizeObserver(draw);ro.observe(svg);show(false);
}};

