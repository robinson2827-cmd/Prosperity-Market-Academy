/* Chart engine: plot() for labs, pchart() for interactive price charts with hover, picking, overlays. */
function plot(svg,o){
 const W=svg.clientWidth||600,H=svg.clientHeight||300,L=68,R=18,T=18,Bm=46;
 const sx=x=>L+(x-o.x[0])/(o.x[1]-o.x[0])*(W-L-R),sy=y=>T+(1-(y-o.y[0])/(o.y[1]-o.y[0]))*(H-T-Bm);
 let g='';
 o.yt.forEach(v=>g+=`<line class="grid" x1="${L}" x2="${W-R}" y1="${sy(v)}" y2="${sy(v)}"/><text class="tk" x="${L-8}" y="${sy(v)+4}" text-anchor="end">${o.fy(v)}</text>`);
 const xt=W<420?o.xt.filter((v,i)=>i%2===0):o.xt;
 xt.forEach(v=>g+=`<text class="tk" x="${sx(v)}" y="${H-Bm+18}" text-anchor="middle">${o.fx(v)}</text>`);
 g+=`<text class="ax" x="${(L+W-R)/2}" y="${H-6}" text-anchor="middle">${o.xl}</text><text class="ax" transform="translate(14 ${T+(H-T-Bm)/2}) rotate(-90)" text-anchor="middle">${o.yl}</text>`;
 if(o.extra)g+=o.extra(sx,sy);
 o.lines.forEach(l=>{g+=`<path class="ln ${l.c}" d="${l.p.map((p,i)=>(i?'L':'M')+sx(p[0]).toFixed(1)+' '+sy(p[1]).toFixed(1)).join('')}"/>`;
  if(l.label){const p=l.p[l.lp??l.p.length-1];g+=`<text class="ll ${l.c}" x="${sx(p[0])+(l.dx||0)}" y="${sy(p[1])+(l.dy??-10)}" text-anchor="${l.a||'end'}">${l.label}</text>`}});
 if(o.after)g+=o.after(sx,sy);
 svg.innerHTML=g;
}
const axis=v=>{const r=Math.max(v,1)/4,p=10**Math.floor(Math.log10(r)),st=[1,2,5,10].find(k=>k*p>=r)*p,top=st*Math.ceil(v/st);return{top,t:Array.from({length:Math.round(top/st)+1},(_,i)=>i*st)}};
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const slider=(id,label,min,max,step,val)=>`<label for="${id}">${label}<span id="${id}v"></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const MD=window.MD;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd=d=>{const p=d.split('-');return p[2]?`${MON.at(p[1]-1)} ${+p[2]}, ${p[0]}`:`${MON.at(p[1]-1)} ${p[0]}`};
const span=(arr,a,b)=>{const i0=arr.findIndex(d=>d>=a);let i1=arr.length-1;while(arr[i1]>b)i1--;return[i0,i1]};
const pct=x=>(x>0?'+':x<0?'\u2212':'')+Math.abs(x*100).toFixed(1)+'%';
const stepOf=r=>{const p=10**Math.floor(Math.log10(r));return[1,2,2.5,5,10].find(k=>k*p>=r)*p};
const maOf=(c,n)=>c.map((_,i)=>i<n-1?null:c.slice(i-n+1,i+1).reduce((a,b)=>a+b,0)/n);

function pchart(el,o){
 el.innerHTML=`<div class="rd" aria-live="polite">${o.hint||'Hover the chart to read each point.'}</div><svg class="pc" role="application" aria-label="${o.label}. Use the left and right arrow keys to move through the chart${o.pick?', and Enter to choose':''}."></svg>`;
 const svg=el.querySelector('svg'),rd=el.querySelector('.rd');let sc=null;
 const y2of=i=>o.y2&&o.y2.y[i]!=null?` · ${o.y2.name} ${o.y2.y[i].toFixed(2)}%`:'';
 function read(i){const d=fd(o.d[i]);return o.line?`${d} · ${o.name} ${o.fmt(o.line[i])}${y2of(i)}`:`${d} · Open ${o.fmt(o.o[i])} · High ${o.fmt(o.h[i])} · Low ${o.fmt(o.l[i])} · Close ${o.fmt(o.c[i])}${o.v?` · ${o.v[i]}M shares`:''}`}
 function draw(){
  if(!svg.isConnected)return;
  const W=svg.clientWidth||600,vh=o.v?60:0,ph=W<480?240:300,T=14,B=30,L=W<480?46:58,R=o.y2?48:14,H=T+ph+(vh?vh+12:0)+B;
  svg.setAttribute('height',H);svg.style.height=H+'px';
  const i0=o.i0,i1=o.i1,n=i1-i0+1,pw=W-L-R,line=o.line;
  let lo=Infinity,hi=-Infinity;const see=v=>{if(v!=null&&isFinite(v)){if(v<lo)lo=v;if(v>hi)hi=v}};
  for(let i=i0;i<=i1;i++){if(line)see(line[i]);else{see(o.l[i]);see(o.h[i])}(o.over||[]).forEach(s=>see(s.y[i]))}
  (o.hl||[]).forEach(h=>see(h.v));
  if(o.log){lo/=1.06;hi*=1.06}else{const p=(hi-lo)*.07;lo-=p;hi+=p}
  const f=v=>o.log?Math.log(v):v,Y=v=>T+(1-(f(v)-f(lo))/(f(hi)-f(lo)))*ph,X=i=>L+(i-i0+.5)/n*pw;
  const IV=y=>{const z=f(lo)+(1-(y-T)/ph)*(f(hi)-f(lo));return o.log?Math.exp(z):z};
  let g='';
  let yt=[];if(o.log){for(let e=Math.floor(Math.log10(lo));e<=Math.ceil(Math.log10(hi));e++)[1,2,5].forEach(k=>{const v=k*10**e;if(v>=lo&&v<=hi)yt.push(v)})}else{const s=stepOf((hi-lo)/5);for(let v=Math.ceil(lo/s)*s;v<=hi;v+=s)yt.push(v)}
  yt.forEach(v=>g+=`<line class="grid" x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}"/><text class="tk" x="${L-6}" y="${Y(v)+4}" text-anchor="end">${o.fmt(v,true)}</text>`);
  const nx=Math.max(2,Math.floor(pw/(W<480?80:105)));let prevT='';for(let k=0;k<nx;k++){const i=Math.round(i0+(k+.5)*n/nx),d=o.d[i],t=o.years?d.slice(0,4):n<140&&d.length>7?MON.at(d.slice(5,7)-1)+' '+(+d.slice(8,10)):MON.at(d.slice(5,7)-1)+' \u2019'+d.slice(2,4);if(t===prevT)continue;prevT=t;g+=`<text class="tk" x="${X(i)}" y="${T+ph+(vh?vh+12:0)+20}" text-anchor="middle">${t}</text>`}
  (o.shade||[]).forEach(s=>g+=`<rect class="shade" x="${X(s[0])-pw/n/2}" y="${T}" width="${X(s[1])-X(s[0])+pw/n}" height="${ph}"/>${s[2]?`<text class="ll mut" x="${X(s[0])+6}" y="${T+16}">${s[2]}</text>`:''}`);
  (o.band||[]).forEach(b=>g+=`<rect class="band2" x="${L}" y="${Y(b.v1)}" width="${pw}" height="${Math.max(2,Y(b.v0)-Y(b.v1))}"/>`);
  if(o.y2){const ys=o.y2.y.slice(i0,i1+1).filter(v=>v!=null),a=0,b=Math.ceil(Math.max(...ys)/4)*4,Y2=v=>T+(1-(v-a)/(b-a))*ph;
   for(let v=a;v<=b;v+=4)g+=`<text class="tk" x="${W-R+6}" y="${Y2(v)+4}">${v}%</text>`;
   let d='';for(let i=i0;i<=i1;i++){const v=o.y2.y[i];if(v!=null)d+=(d?'L':'M')+X(i).toFixed(1)+' '+Y2(v).toFixed(1)}
   g+=`<path class="ln y2" d="${d}"/>`;const im=o.y2.y.indexOf(Math.max(...ys),i0);g+=`<text class="ll red" x="${X(im)}" y="${Y2(o.y2.y[im])-10}" text-anchor="middle">${o.y2.name}</text>`}
  if(line){let d='';for(let i=i0;i<=i1;i++)d+=(i>i0?'L':'M')+X(i).toFixed(1)+' '+Y(line[i]).toFixed(1);g+=`<path class="ln ink" d="${d}"/>`}
  else{const cw=Math.max(1,pw/n*.62);for(let i=i0;i<=i1;i++){const up=o.c[i]>=o.o[i],x=X(i),a=Y(Math.max(o.o[i],o.c[i])),b=Y(Math.min(o.o[i],o.c[i]));g+=`<line class="${up?'wu':'wd'}" x1="${x}" x2="${x}" y1="${Y(o.h[i])}" y2="${Y(o.l[i])}"/><rect class="${up?'cu':'cd'}" x="${x-cw/2}" y="${a}" width="${cw}" height="${Math.max(1,b-a)}"/>`}}
  (o.over||[]).forEach(s=>{let d='',last=null;for(let i=i0;i<=i1;i++){const v=s.y[i];if(v==null)continue;d+=(d?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1);last=i}if(d){g+=`<path class="ln ${s.cls}" d="${d}"/>`;if(s.label)g+=`<text class="ll ${s.lc||'ink'}" x="${X(last)-4}" y="${Y(s.y[last])+(s.dy||-10)}" text-anchor="end">${s.label}</text>`}});
  (o.hl||[]).forEach(h=>g+=`<line class="hl ${h.cls}" x1="${L}" x2="${W-R}" y1="${Y(h.v)}" y2="${Y(h.v)}"/><text class="ll ${h.cls}" x="${L+8}" y="${Y(h.v)-7}">${h.label||""}</text>`);
  (o.segs||[]).forEach(s=>g+=`<line class="sg ${s.cls||''}" x1="${X(s.a)}" y1="${Y(s.va)}" x2="${X(s.b)}" y2="${Y(s.vb)}"/>`);
  (o.marks||[]).forEach(m=>{const x=X(m.i),y=Y(m.v),right=x<L+pw*.6;g+=`<circle class="mk" cx="${x}" cy="${y}" r="6"/>${m.label?`<text class="ll ink" x="${x+(right?10:-10)}" y="${y+(m.dy||-10)}" text-anchor="${right?'start':'end'}">${m.label}</text>`:''}`});
  if(vh){const vy=T+ph+12,mv=Math.max(...o.v.slice(i0,i1+1)),bw=Math.max(1,pw/n*.62);g+=`<text class="tk" x="${L-6}" y="${vy+12}" text-anchor="end">Vol</text>`;for(let i=i0;i<=i1;i++){const hh=o.v[i]/mv*vh;g+=`<rect class="${o.vhl===i?'vbh':'vb'}" x="${X(i)-bw/2}" y="${vy+vh-hh}" width="${bw}" height="${hh}"/>`}}
  g+=`<g class="xh" visibility="hidden"><line id="xv" y1="${T}" y2="${T+ph+(vh?vh+12:0)}"/><line id="xhz" x1="${L}" x2="${W-R}"/></g>`;
  svg.innerHTML=g;sc={L,R,T,ph,pw,n,i0,i1,X,Y,IV,W,vh};if(kb.i!=null)kshow();
 }
 const at=e=>{if(!sc)return null;const r=svg.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(x<sc.L||x>sc.W-sc.R||y<sc.T||y>sc.T+sc.ph+(sc.vh?sc.vh+12:0))return null;const i=Math.min(sc.i1,Math.max(sc.i0,Math.round((x-sc.L)/sc.pw*sc.n-.5+sc.i0)));return{i,x,y,v:sc.IV(Math.min(y,sc.T+sc.ph))}};
 svg.addEventListener('pointermove',e=>{const p=at(e),xh=svg.querySelector('.xh');if(!xh)return;if(!p){xh.setAttribute('visibility','hidden');return}xh.setAttribute('visibility','visible');const xv=svg.querySelector('#xv'),hz=svg.querySelector('#xhz');xv.setAttribute('x1',sc.X(p.i));xv.setAttribute('x2',sc.X(p.i));hz.setAttribute('y1',Math.min(p.y,sc.T+sc.ph));hz.setAttribute('y2',Math.min(p.y,sc.T+sc.ph));rd.textContent=read(p.i)+(o.pick&&o.cursor?` · cursor ${o.fmt(p.v)}`:'')});
 svg.addEventListener('pointerleave',()=>{svg.querySelector('.xh')?.setAttribute('visibility','hidden')});
 svg.addEventListener('click',e=>{const p=at(e);if(p&&o.pick)o.pick(p.i,p.v)});
 /* keyboard: arrows move a cursor (Shift for bigger steps), Up and Down set a price where a price is asked for, Enter or Space selects */
 const kb={i:null,v:null};svg.tabIndex=0;
 const kval=i=>o.line?o.line[i]:o.c[i];
 function kshow(){const xh=svg.querySelector('.xh');if(!xh||!sc)return;kb.i=Math.min(sc.i1,Math.max(sc.i0,kb.i));if(kb.v==null)kb.v=kval(kb.i);xh.setAttribute('visibility','visible');
  const xv=svg.querySelector('#xv'),hz=svg.querySelector('#xhz'),y=o.cursor?sc.Y(kb.v):sc.Y(kval(kb.i));xv.setAttribute('x1',sc.X(kb.i));xv.setAttribute('x2',sc.X(kb.i));hz.setAttribute('y1',y);hz.setAttribute('y2',y);
  rd.textContent=read(kb.i)+(o.pick&&o.cursor?` · cursor ${o.fmt(kb.v)}`:'')+(o.pick?' · Enter to choose':'')}
 svg.addEventListener('keydown',e=>{if(!sc)return;const big=e.shiftKey?10:1,k=e.key;
  if(k==='ArrowLeft'||k==='ArrowRight'){kb.i=(kb.i??sc.i0)+(k==='ArrowRight'?big:-big);if(!o.cursor)kb.v=null;kshow();e.preventDefault()}
  else if(o.cursor&&(k==='ArrowUp'||k==='ArrowDown')){kb.i=kb.i??sc.i0;const st=(sc.IV(sc.T)-sc.IV(sc.T+sc.ph))/100*big;kb.v=(kb.v??kval(kb.i))+(k==='ArrowUp'?st:-st);kshow();e.preventDefault()}
  else if((k==='Enter'||k===' ')&&o.pick&&kb.i!=null){o.pick(kb.i,o.cursor?kb.v:kval(kb.i));e.preventDefault()}});
 svg.addEventListener('focus',()=>{if(kb.i==null&&sc){kb.i=sc.i0;kshow()}});
 svg.addEventListener('pointerdown',()=>{kb.i=null;kb.v=null});
 const ro=new ResizeObserver(draw);ro.observe(svg);
 return{draw,o,rd};
}
const usd=(v,ax)=>'$'+(ax&&v>=1000?Math.round(v).toLocaleString('en-US'):v.toFixed(ax?0:2));
const idx=(v,ax)=>ax?Math.round(v).toLocaleString('en-US'):v.toLocaleString('en-US',{maximumFractionDigits:2});
const checks=(items)=>`<ul class="checks">${items.map((t,i)=>`<li id="xk${i}">${t}</li>`).join('')}</ul>`;
const tick=(i,on)=>{const e=$('#xk'+i);if(e)e.className=on?'y':''};
const note=t=>`<p class="note">${t}</p>`;
const SRC='Real historical prices, for education. Past patterns do not predict future prices.';
