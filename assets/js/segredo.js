(() => {
 const card=document.querySelector('.secret');
 if(!card) return;
 const button=card.querySelector('.secret-hit');
 const layer=card.querySelector('.secret-fx');
 const live=card.querySelector('.secret-live');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const colors=['#d8bbff','#c5a3ff','#c4b5ff','#f3c6ff','#ebdbff'];
 let feedbackTimer;
 button.hidden=false;
 function spark(point, full) {
   if(full) {
     live.textContent=live.textContent==='Ainda é segredo.'?'O projeto continua sob sigilo.':'Ainda é segredo.';
   }
   if(motion.matches) {
     card.classList.add('is-acknowledged');
     clearTimeout(feedbackTimer);
     feedbackTimer=setTimeout(()=>card.classList.remove('is-acknowledged'),650);
     return;
   }
   while(layer.childElementCount>=4) layer.firstElementChild.remove();
   const rect=card.getBoundingClientRect();
   const burst=document.createElement('div');
   burst.className='magic-burst';
   const maxTravel=Math.min(118,rect.width*.31);
   burst.style.left=(point ? Math.min(rect.width,Math.max(0,point.clientX-rect.left)) : rect.width*.72)+'px';
   burst.style.top=(point ? Math.min(rect.height,Math.max(0,point.clientY-rect.top)) : rect.height*.45)+'px';
   const ring=document.createElement('i');
   ring.className='magic-ring';
   burst.append(ring);
   const count=full ? 22 : 13;
   const angleOffset=Math.random()*Math.PI*2;
   for(let i=0;i<count;i++) {
     const angle=angleOffset+(i/count)*Math.PI*2;
     const dist=(.33+Math.random()*.67)*maxTravel;
     const particle=document.createElement('i');
     particle.className=i%3===0?'magic-spark dot':'magic-spark';
     const props={'--dx':(Math.cos(angle)*dist).toFixed(1)+'px','--dy':(Math.sin(angle)*dist-13).toFixed(1)+'px','--spin':(i%2?-1:1)*(75+i*9)+'deg','--size':(.41+Math.random()*.46).toFixed(2)+'rem','--time':(.63+Math.random()*.37).toFixed(2)+'s','--delay':(i%5)*18+'ms','--spark':colors[i%colors.length]};
     for(const [key,val] of Object.entries(props))particle.style.setProperty(key,val);
     burst.append(particle);
   }
   layer.append(burst);
   setTimeout(()=>burst.remove(),1180);
 }
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen') spark(e,false);});
 button.addEventListener('click',e=>spark(e.detail ? e : null,true));
})();
