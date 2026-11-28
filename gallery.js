// Band section: click-to-load YouTube clip + photo lightbox
(()=>{
const lang=()=>document.documentElement.lang==='en'?'en':'th';
const L={th:{close:'ปิด',prev:'ภาพก่อนหน้า',next:'ภาพถัดไป',play:'เล่นคลิปการแสดง'},en:{close:'Close',prev:'Previous photo',next:'Next photo',play:'Play performance clip'}};
// alt text follows the page language
const setAlts=()=>document.querySelectorAll('img[data-alt-th]').forEach(i=>{i.alt=i.dataset['alt'+(lang()==='en'?'En':'Th')]});
setAlts();new MutationObserver(setAlts).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
// YouTube: nothing from YouTube loads until the visitor presses play
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('.yt-play');if(!b)return;
  const box=b.closest('.yt-lite');const f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+box.dataset.yt+'?autoplay=1&rel=0';
  f.title=L[lang()].play;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
  box.replaceChildren(f);
});
// Lightbox
const items=[...document.querySelectorAll('.gallery-item')];if(!items.length)return;
const lb=document.createElement('div');lb.id='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.hidden=true;
lb.innerHTML='<button type="button" class="lb-close"></button><button type="button" class="lb-prev">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-next">›</button>';
document.body.appendChild(lb);
const img=lb.querySelector('img'),cap=lb.querySelector('figcaption'),cl=lb.querySelector('.lb-close'),pv=lb.querySelector('.lb-prev'),nx=lb.querySelector('.lb-next');
let cur=0,back=null;
function show(i){cur=(i+items.length)%items.length;const t=items[cur].querySelector('img');img.src=items[cur].dataset.full;img.alt=t.alt;cap.textContent=(cur+1)+' / '+items.length;
  cl.textContent='✕';cl.setAttribute('aria-label',L[lang()].close);pv.setAttribute('aria-label',L[lang()].prev);nx.setAttribute('aria-label',L[lang()].next)}
function open(i){back=document.activeElement;show(i);lb.hidden=false;document.body.style.overflow='hidden';cl.focus()}
function close(){lb.hidden=true;img.removeAttribute('src');document.body.style.overflow='';back&&back.focus&&back.focus()}
items.forEach((b,i)=>b.addEventListener('click',()=>open(i)));
cl.addEventListener('click',close);pv.addEventListener('click',()=>show(cur-1));nx.addEventListener('click',()=>show(cur+1));
lb.addEventListener('click',e=>{if(e.target===lb)close()});
document.addEventListener('keydown',e=>{if(lb.hidden)return;
  if(e.key==='Escape'){e.stopPropagation();close()}
  else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
  else if(e.key==='Tab'){const f=[pv,cl,nx];const i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}},true);
// swipe on phones
let x0=null;lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1));x0=null});
})();
