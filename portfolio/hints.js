(()=>{
const TARGETS=[
 ['.language-switch',{th:'สลับภาษา',en:'Switch language'}],
 ['.band-summary',{th:'กดดูคลิปและภาพ',en:'Tap for clip & photos'}],
 ['.gallery-item',{th:'กดดูภาพขยาย',en:'Tap to enlarge'}],
 ['.yt-play',{th:'กดเล่นคลิป',en:'Tap to play'}],
 ['#siteNav a',{th:'เมนูนำทาง',en:'Navigation link'}],
 ['.project-open',{th:'กดดูสรุปโปรเจกต์',en:'Tap for project summary'}],
 ['.experience-trigger',{th:'กดเพื่อขยาย',en:'Tap to expand'}],
 ['.skill-trigger',{th:'กดดูรายละเอียด',en:'Tap for details'}],
 ['.detail-back',{th:'กลับไปโปรเจกต์ทั้งหมด',en:'Back to all projects'}],
 ['.detail-resource',{th:'เปิดเอกสารประกอบ',en:'Open supporting document'}],
 ['a[href$="Ten_CV.pdf"]',{th:'ดาวน์โหลด CV',en:'Download CV'}],
 ['a[href="#top"]',{th:'กลับขึ้นด้านบน',en:'Back to top'}],
 ['.contact-email',{th:'ติดต่อ',en:'Get in touch'}]
];
const PULSE=['.project-open','.experience-trigger','.skill-trigger']; // first of each pulses until used
const KEY='portfolio-hints-seen';
let seen=[];try{seen=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
const lang=()=>document.documentElement.lang==='en'?'en':'th';
const layer=document.createElement('div');layer.id='hintLayer';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);
const btn=document.createElement('button');btn.id='hintToggle';btn.type='button';btn.setAttribute('aria-pressed','false');document.body.appendChild(btn);
const TXT={th:['💡 ชี้จุดที่กดได้','✕ ซ่อนคำแนะนำ'],en:['💡 Show where to click','✕ Hide hints']};
let on=false;
function label(){btn.textContent=TXT[lang()][on?1:0];btn.setAttribute('aria-label',TXT[lang()][on?1:0])}
function draw(){
  layer.textContent='';layer.style.height='0px';
  if(!on)return;
  const cw=document.documentElement.clientWidth;layer.style.height=document.documentElement.scrollHeight+'px';
  let n=0;
  TARGETS.forEach(([sel,text])=>document.querySelectorAll(sel).forEach(el=>{
    const r=el.getBoundingClientRect();if(!r.width||!r.height)return;
    const x=r.left+scrollX,y=r.top+scrollY;n++;
    const ring=document.createElement('div');ring.className='hint-ring';const rl=Math.max(2,x-4);ring.style.cssText=`left:${rl}px;top:${y-4}px;width:${Math.min(r.width+8,cw-rl-2)}px;height:${r.height+8}px`;
    const tag=document.createElement('div');tag.className='hint-tag';tag.style.cssText=`left:${Math.max(4,x)}px;top:${y-8}px`;
    const b=document.createElement('b');b.textContent=n;tag.append(b,text[lang()]);
    layer.append(ring,tag);tag.style.left=Math.max(4,Math.min(x,cw-tag.offsetWidth-6))+'px';
  }));
}
btn.addEventListener('click',()=>{on=!on;btn.setAttribute('aria-pressed',String(on));label();draw()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&on){on=false;btn.setAttribute('aria-pressed','false');label();draw()}});
// first-visit pulse
PULSE.forEach(sel=>{
  if(seen.includes(sel))return;
  const el=document.querySelector(sel);if(!el)return;
  el.classList.add('hint-pulse');
  el.addEventListener('click',()=>{el.classList.remove('hint-pulse');seen.push(sel);try{localStorage.setItem(KEY,JSON.stringify(seen))}catch(e){}},{once:true});
});
new MutationObserver(()=>{label();draw()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
new ResizeObserver(draw).observe(document.body);
let raf=0;addEventListener('scroll',()=>{if(on&&!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})},{passive:true});
addEventListener('resize',draw);addEventListener('load',draw);document.addEventListener('toggle',draw,true);
label();
})();
