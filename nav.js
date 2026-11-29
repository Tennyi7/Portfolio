// Navbar: scroll shadow and active-section highlight.
(()=>{
const header=document.querySelector('.site-header');
const onScroll=()=>header&&header.classList.toggle('is-scrolled',scrollY>12);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const links=[...document.querySelectorAll('#siteNav a[href^="#"]')];
const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.removeAttribute('aria-current'));map.get(e.target.id)?.setAttribute('aria-current','true')}}),{rootMargin:'-45% 0px -50% 0px'});
addEventListener('scroll',()=>{if(scrollY<160)links.forEach(a=>a.removeAttribute('aria-current'))},{passive:true});
map.forEach((_,id)=>{const s=document.getElementById(id);if(s)io.observe(s)});
})();
