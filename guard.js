// Stability guards: broken images and missing downloadable files
(()=>{
const markBroken=img=>img.classList.add('img-failed');
const scanImgs=()=>document.querySelectorAll('img').forEach(i=>{if(i.complete&&i.naturalWidth===0&&i.getAttribute('src'))markBroken(i)});
document.addEventListener('error',e=>{if(e.target&&e.target.tagName==='IMG')markBroken(e.target)},true);
addEventListener('load',scanImgs);scanImgs();
// Missing files: only checked when served over http(s); skipped on file://
const web=/^https?:$/.test(location.protocol);
const cache=new Map();
const MSG={th:'ไฟล์นี้ยังไม่พร้อมให้เปิด',en:'This file is not available yet'};
function mark(a,missing){
  a.classList.toggle('is-unavailable',missing);
  if(missing){a.setAttribute('aria-disabled','true');a.title=MSG[document.documentElement.lang==='en'?'en':'th']}
  else{a.removeAttribute('aria-disabled');a.removeAttribute('title')}
}
function check(a){
  const href=a.getAttribute('href');
  if(!web||!href||!href.startsWith('assets/'))return;
  if(!cache.has(href))cache.set(href,fetch(href,{method:'HEAD'}).then(r=>r.status===404,()=>false));
  cache.get(href).then(m=>mark(a,m));
}
const scanLinks=()=>document.querySelectorAll('a[href^="assets/"]').forEach(check);
scanLinks();
// links whose href is set later (project popup, detail page)
new MutationObserver(ms=>ms.forEach(m=>{if(m.target.tagName==='A')check(m.target)})).observe(document.documentElement,{attributes:true,attributeFilter:['href'],subtree:true});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[aria-disabled="true"]');if(a)e.preventDefault()});
// Phone number: shown only after a click (reduces scraping/spam)
const pb=document.getElementById('phoneReveal');
if(pb)pb.addEventListener('click',()=>{const n=['062','581','1706'];const a=document.createElement('a');a.className='contact-phone';a.href='tel:+66'+n[0].slice(1)+n[1]+n[2];a.append(n.join('-')+' ');const s=document.createElement('span');s.textContent='☎';a.append(s);pb.replaceWith(a);a.focus()});
})();
