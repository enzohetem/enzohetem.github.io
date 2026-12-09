// A página e os links continuam acessíveis sem JavaScript.
(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const root = document.documentElement;
 const nav = [...document.querySelectorAll('.case-nav a[href^="#"], .main-nav a[href^="#"]')]
  .map(link => ({link, target: document.getElementById(link.hash.slice(1))}))
  .filter(({target}) => target);
 let scheduled = false;
 function update() {
   scheduled = false;
   const y = window.scrollY;
   root.classList.toggle("dock-floating",y > 52);
   const max = root.scrollHeight - root.clientHeight;
   root.style.setProperty('--read', String(max > 0 ? Math.min(1, Math.max(0,y / max)) : 0));
   const p = nav.filter(({target}) => target.getBoundingClientRect().top <= Math.min(200, innerHeight*.28));
   let current = p.at(-1);
   if (y+2 >= max && max > 1) current = nav.at(-1);
   if (y <= 0 && !document.querySelector('.case-nav')) current = nav[0];
   for (const item of nav) {
     if (item === current) item.link.setAttribute('aria-current','location');
     else item.link.removeAttribute('aria-current');
   }
 }
 function queue() {if (!scheduled) {scheduled = true; requestAnimationFrame(update);}}
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',queue,{passive:true});
 addEventListener('load',queue,{once:true});
 queue();
 if (!reduced.matches && 'IntersectionObserver' in window) {
   root.classList.add('ready');
   const observer = new IntersectionObserver(entries => {
      for (const {isIntersecting,target} of entries) {
         if (!isIntersecting) continue;
         if (target.getBoundingClientRect().top > 64) {
            target.classList.add('in-view');
            target.addEventListener('animationend',()=>target.classList.remove('in-view'),{once:true});
         }
         observer.unobserve(target);
      }
   }, {threshold: .14});
   document.querySelectorAll('.project, .case-section, .about-layout, .contact .wrap').forEach(x=>observer.observe(x));
 }
})();
