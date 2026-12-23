/* Shared helpers: DOM, dates, money formats, toasts, celebration burst, medal and ring SVGs. */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const today=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const money=v=>'$'+Math.round(v).toLocaleString('en-US');
const kfmt=v=>v>=1e6?'$'+(v/1e6).toFixed(1)+'M':v>=1e3?'$'+Math.round(v/1e3)+'k':'$'+Math.round(v);
let tq=[],tbusy=false;
function toast(h){tq.push(h);if(!tbusy)tnext()}
function tnext(){const h=tq.shift();if(!h){tbusy=false;return}tbusy=true;const t=$('#toast');t.innerHTML=h;t.classList.add('on');setTimeout(()=>{t.classList.remove('on');setTimeout(tnext,380)},2200)}
function burst(){if(RM)return;const b=document.createElement('div');b.className='burst';const cols=['#e8251a','#0b0d0f','#d5dbe0','#ffffff'];b.innerHTML=Array.from({length:28},(_,i)=>`<i style="background:${cols[i%4]};--x:${(Math.random()*2-1)*45}vw;--y:${-(Math.random()*55+10)}vh;--r:${Math.random()*720}deg"></i>`).join('');document.body.append(b);setTimeout(()=>b.remove(),1300)}
function medal(b,on){return `<svg viewBox="0 0 64 70" aria-hidden="true"><path d="M32 3l26 15v32L32 66 6 50V18z" fill="${on?'#0b0d0f':'#8a949c'}"/><path d="M32 10l20 11.5v25L32 58 12 46.5v-25z" fill="none" stroke="${on?'#e8251a':'#c3cad0'}" stroke-width="3"/><text x="32" y="39" text-anchor="middle" fill="#fff" font-family="Inter Tight,sans-serif" font-weight="800" font-size="${b.m.length>3?11:15}">${b.m}</text></svg>`}
function ring(p,cls){const L=326.7;return `<svg viewBox="0 0 120 120" class="ring ${cls||''}"><circle cx="60" cy="60" r="52" class="trk"/><circle cx="60" cy="60" r="52" class="fill" style="stroke-dasharray:${L};stroke-dashoffset:${L}" data-off="${(L*(1-p)).toFixed(1)}"/></svg>`}
/* stable shuffle: the same seed always gives the same order, so answers do not move on re-render */
function order(n,seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);const r=()=>(h=Math.imul(h^h>>>15,2246822507)^Math.imul(h^h>>>13,3266489909),(h>>>0)/4294967296);
 const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
