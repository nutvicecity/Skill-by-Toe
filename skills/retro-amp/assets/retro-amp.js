/* Retro Amp theme — drawing helpers (no dependencies).
   RA.vu(o)        -> SVG string of a backlit VU meter (200x140 box)
   RA.swing(root)  -> animates every needle inside root to its value (call after inserting vu() HTML)
   RA.dial(o)      -> SVG string of a backlit tuning-dial scale with a red pointer
   RA.spark(vals)  -> SVG string of an amber trace strip (values 0..100)
   RA.age(rId,sId) -> draws rust, pitting and scratches into the two <svg class="age"> layers (once)
   RA.knob(btn,cap,select,angles) -> round knob that steps through a <select>
   RA.finish(name) -> 'silver' | 'black' (stored in localStorage 'ra_finish')
   RA.tables()     -> on phones, stacked table cells get their column name (data-l)
   Scales: RA.PCT (0-100 % with red zone from 80), RA.log10(max) for traffic, RA.FUEL (red zone below 20 %). */
(function(){
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CX=100,CY=122,R=84,SW=48;
const ang=p=>-SW+2*SW*Math.max(0,Math.min(1.04,p));
const pt=(p,r)=>{const a=ang(p)*Math.PI/180;return [CX+r*Math.sin(a),CY-r*Math.cos(a)]};
const arc=(p0,p1,r)=>{const [x0,y0]=pt(p0,r),[x1,y1]=pt(p1,r);return `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 0 1 ${x1.toFixed(1)},${y1.toFixed(1)}`};
let vuN=0;

/* o = {name, read, read2, ticks:[[p,label]], minor:[p], red:p (red arc from p to 1), redLo:p (red arc from 0 to p),
        needles:[{p:0..1, color}]}  p is the needle position 0..1 */
function vu(o){
  const tk=(o.ticks||[]).map(([p,l])=>{const [x0,y0]=pt(p,R-2),[x1,y1]=pt(p,R+8),[lx,ly]=pt(p,R+18);return `<line class="tk m" x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}"/><text class="tl" x="${lx.toFixed(1)}" y="${(ly+4).toFixed(1)}">${esc(l)}</text>`}).join('');
  const mn=(o.minor||[]).map(p=>{const [x0,y0]=pt(p,R),[x1,y1]=pt(p,R+5);return `<line class="tk" x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}"/>`}).join('');
  const one=(n,shadow)=>`<g class="ndl" data-a="${n.p==null?-SW:ang(n.p).toFixed(1)}" style="transform-origin:${CX}px ${CY}px;transform:rotate(${-SW}deg)"><line x1="${CX}" y1="${CY}" x2="${CX}" y2="${CY-R-6}" stroke="${shadow?'#000':(n.color||'#1a120a')}"${shadow?' style="filter:blur(.6px)"':''}/></g>`;
  const sh=(o.needles||[]).map(n=>`<g transform="translate(2.5 3.5)" opacity=".28">${one(n,true)}</g>`).join('');
  const nd=(o.needles||[]).map(n=>one(n,false)).join('');
  return `<svg class="vu" viewBox="0 0 200 140" role="img" aria-label="${esc(o.name)} ${esc(o.read)}">
   <rect class="face" x="2" y="2" width="196" height="136" rx="5"/><rect class="fox" x="2" y="2" width="196" height="98" filter="url(#foxF${(vuN++)%4})"/>
   <path class="arc" d="${arc(0,1,R)}"/>${o.red!=null?`<path class="red" d="${arc(o.red,1,R+3)}"/>`:''}${o.redLo!=null?`<path class="red" d="${arc(0,o.redLo,R+3)}"/>`:''}${mn}${tk}
   <text class="nm" x="${CX}" y="86">${esc(o.name)}</text>
   ${sh}${nd}
   <rect x="2" y="2" width="196" height="16" fill="url(#vuTopShade)"/><rect class="gl" x="2" y="2" width="196" height="98"/><rect class="hood" x="2" y="100" width="196" height="38"/><rect x="2" y="101" width="196" height="37" fill="url(#mesh)" opacity=".9"/><rect x="2" y="100" width="196" height="2" fill="#000" opacity=".6"/>
   <text class="rd" x="12" y="126">${esc(o.read)}</text><text class="rd2" x="188" y="124">${esc(o.read2||'')}</text>
  </svg>`;
}
function swing(root){requestAnimationFrame(()=>requestAnimationFrame(()=>(root||document).querySelectorAll('.ndl').forEach(g=>g.style.transform=`rotate(${g.dataset.a}deg)`)))}
const PCT={ticks:[[0,'0'],[.2,'20'],[.4,'40'],[.6,'60'],[.8,'80'],[1,'100']],minor:[.1,.3,.5,.7,.9],red:.8};
const FUEL={ticks:[[0,'E'],[.25,'¼'],[.5,'½'],[.75,'¾'],[1,'F']],minor:[.125,.375,.625,.875],redLo:.2};
/* log scale 0..max for traffic-like values; returns {scale, p(v)} */
function log10(max,labels){const p=v=>v==null?null:Math.log10(1+v)/Math.log10(1+max);
  const ls=labels||[0,max/20,max/10,max/5,max/2,max];
  return {p,scale:{ticks:ls.map(v=>[p(v),String(v)]),red:p(max/2)}}}

/* o = {top:{max, step, label:'USD'}, bottom:{count, mark, label:'DAY'}, pointer:value|null, mark:value (green), now:index (amber), caption} */
function dial(o){
  const W=360,L=18,Rr=W-18,top=24,bot=52,max=o.top.max,step=o.top.step||1,lab=o.top.every||step*5;
  const x=v=>L+(Rr-L)*Math.max(0,Math.min(1,v/max));let t='';
  for(let v=0;v<=max+1e-9;v+=step){const X=x(v).toFixed(1),maj=Math.abs(v%lab)<1e-9;t+=`<line class="sc" x1="${X}" y1="${top}" x2="${X}" y2="${top-(maj?8:4)}"/>`;if(maj)t+=`<text class="lb" x="${X}" y="${top-11}">${+v.toFixed(2)}</text>`}
  const n=o.bottom.count,dx=d=>L+(Rr-L)*((d-1)/Math.max(1,n-1));
  for(let d=1;d<=n;d++){const X=dx(d).toFixed(1),maj=d===1||d%(o.bottom.every||5)===0;t+=`<line class="sc" x1="${X}" y1="${bot}" x2="${X}" y2="${bot+(maj?6:3)}"/>`;if(maj)t+=`<text class="lb" style="font-size:9px" x="${X}" y="${bot+15}">${d}</text>`}
  const px=o.pointer==null?null:x(o.pointer);
  return `<svg viewBox="0 0 ${W} 72" role="img" aria-label="${esc(o.caption||'')}">
   <defs><linearGradient id="dialLight" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffb84d" stop-opacity="0"/><stop offset=".5" stop-color="#ffb84d" stop-opacity=".22"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></linearGradient></defs>
   <rect x="0" y="${top+2}" width="${W}" height="${bot-top-4}" fill="url(#dialLight)"/>
   <line class="sc" x1="${L}" y1="${top}" x2="${Rr}" y2="${top}"/><line class="sc" x1="${L}" y1="${bot}" x2="${Rr}" y2="${bot}"/>
   ${t}
   <text class="cap" x="${L}" y="${(top+bot)/2+2}">${esc(o.top.label||'')}</text><text class="cap" x="${Rr}" y="${(top+bot)/2+2}" text-anchor="end">${esc(o.bottom.label||'')}</text>
   ${o.mark==null?'':`<path d="M${x(o.mark).toFixed(1)} ${top+1} l-3.5 0 l3.5 6 l3.5 -6z" fill="#7dff9a" filter="url(#glow)"/>`}
   ${o.now==null?'':`<path d="M${dx(o.now).toFixed(1)} ${bot-1} l-3.5 0 l3.5 -6 l3.5 6z" fill="#f0c278"/>`}
   ${px==null?'':`<rect x="${(px-0.2).toFixed(1)}" y="${top-17}" width="2.4" height="${bot-top+25}" fill="#000" opacity=".5"/><rect x="${(px-1.2).toFixed(1)}" y="${top-18}" width="2.4" height="${bot-top+25}" fill="#ff3b1f" filter="url(#glow)"/>
   <text class="cap" x="${(px<W/2?px+6:px-6).toFixed(1)}" y="${(top+bot)/2+2}" text-anchor="${px<W/2?'start':'end'}" style="fill:#ff8a6a;font-size:7px">${esc(o.pointerLabel||'')}</text>`}
  </svg>`;
}
function spark(vals,label){
  if(!vals||vals.length<2)return '';const W=300,H=34;
  const pts=vals.map((v,i)=>[(i/(vals.length-1))*W,H-2-(Math.max(0,Math.min(100,v))/100)*(H-4)]);
  const line=pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(label||'')}"><polygon points="0,${H} ${line} ${W},${H}"/><polyline points="${line}"/></svg>`;
}
/* rust at the corners and bottom edge, a few small scattered spots, pitting, run marks, hairline scratches */
function age(rId,sId){
  const $=id=>document.getElementById(id);let sd=7;const rnd=()=>((sd=(sd*16807)%2147483647)/2147483647);
  const spots=[[0,0,120],['100%',0,95],[0,'100%',150],['100%','100%',130],['50%','100%',70],['22%','100%',60],['78%','100%',55],['3%','26%',16],['97%','34%',14],['46%','29%',11],['2%','55%',18],['98%','61%',15],['60%','47%',9],['4%','80%',14],['96%','86%',17],['38%','72%',10],['71%','6%',12],['30%','4%',10]]
    .map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#rg)"/>`).join('');
  const runs=[[12,18],[18,30]].map(([x,h])=>`<ellipse cx="${x}" cy="${40+h}" rx="5" ry="${40+h}" fill="url(#rg)"/>`).join('')
    +`<svg x="100%" overflow="visible"><ellipse cx="-14" cy="70" rx="5" ry="60" fill="url(#rg)"/></svg>`;
  $(rId).innerHTML=`<defs>
   <filter id="rustF" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".045 .06" numOctaves="5" seed="7"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .2  0 0 0 0 .05  9 0 0 0 -4.3"/></filter>
   <filter id="pitF" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".003 .7" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .2  0 0 0 0 .2  3 0 0 0 -1.45"/></filter><filter id="coreF" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="12"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .12  0 0 0 0 .03  10 0 0 0 -5.6"/></filter>
   <radialGradient id="rg"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
   <mask id="rustM" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">${spots}${runs}</mask>
  </defs>
  <rect width="100%" height="100%" filter="url(#rustF)" mask="url(#rustM)"/>
  <rect width="100%" height="100%" filter="url(#coreF)" mask="url(#rustM)"/><rect width="100%" height="100%" filter="url(#pitF)" opacity=".18"/>
  ${Array.from({length:14},()=>{const a=rnd()*Math.PI,l=20+rnd()*90;return `<svg x="${(rnd()*100).toFixed(1)}%" y="${(rnd()*100).toFixed(1)}%" overflow="visible"><line x2="${(Math.cos(a)*l).toFixed(1)}" y2="${(Math.sin(a)*l).toFixed(1)}" stroke="#3a3530" stroke-opacity=".28" stroke-width=".7"/></svg>`}).join('')}`;
  $(sId).innerHTML=Array.from({length:42},()=>{const l=8+rnd()*32,a=(rnd()-.5)*1.4,bx=(Math.cos(a)*l).toFixed(1),by=(Math.sin(a)*l).toFixed(1),cx=(Math.cos(a)*l/2-Math.sin(a)*l*.15).toFixed(1),cy=(Math.sin(a)*l/2+Math.cos(a)*l*.15).toFixed(1),o=(.18+rnd()*.25).toFixed(2);
    return `<svg x="${(rnd()*100).toFixed(1)}%" y="${(rnd()*100).toFixed(1)}%" overflow="visible"><path d="M0 0Q${cx} ${cy} ${bx} ${by}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width=".8"/></svg>`}).join('');
}
/* knob: angles per option, e.g. [-120,-45,45,120] for 4 detents */
function knob(btn,cap,sel,angles){
  const A=angles||[-120,-45,45,120];
  const sync=()=>{cap.style.transform=`rotate(${A[sel.selectedIndex]||0}deg)`;btn.setAttribute('aria-label',(btn.dataset.name||'')+' '+sel.options[sel.selectedIndex].text)};
  btn.addEventListener('click',()=>{sel.selectedIndex=(sel.selectedIndex+1)%sel.options.length;sync();sel.dispatchEvent(new Event('change'))});
  sync();return sync;
}
function finish(name){
  const root=document.documentElement;
  if(name){try{localStorage.setItem('ra_finish',name)}catch{}}
  else{try{name=localStorage.getItem('ra_finish')}catch{}}
  name=name==='black'?'black':'silver';
  if(name==='black')root.dataset.finish='black';else delete root.dataset.finish;
  /* in the Android app, dark icons on silver, light icons on black (see references/android-webview.md) */
  try{window.DOBridge?.setLightBars?.(name!=='black')}catch{}
  return name;
}
function tables(){new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})}
window.RA={vu,swing,dial,spark,age,knob,finish,tables,PCT,FUEL,log10,esc};
})();
