(()=>{
  const motion=matchMedia('(prefers-reduced-motion: no-preference)');
  const pointer=matchMedia('(hover:hover) and (pointer:fine)');
  const items=document.querySelectorAll('.j-item');
  if(motion.matches && 'IntersectionObserver' in window && Element.prototype.animate){
    const observer=new IntersectionObserver(entries=>{
      entries.filter(e=>e.isIntersecting).forEach(({target},i)=>{
        observer.unobserve(target);
        if(!motion.matches || target.matches(':focus-within'))return;
        const intro=target.animate([{opacity:0,transform:'translateY(35px) rotateX(-8deg)'},{opacity:1,transform:'none'}],
          {duration:580,delay:i*125,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'});
        target.addEventListener('focusin',()=>intro.cancel(),{once:true});
      });
    });
    items.forEach(item=>observer.observe(item));
  }
  items.forEach(item=>{
    const card=item.querySelector('.j-card');
    item.addEventListener('pointermove',e=>{
      if(!motion.matches || !pointer.matches || e.pointerType==='touch')return;
      const r=item.getBoundingClientRect();
      card.style.setProperty('--rx',(0.5-(e.clientY-r.top)/r.height)*11+'deg');
      card.style.setProperty('--ry',((e.clientX-r.left)/r.width-0.5)*14+'deg');
    });
    item.addEventListener('pointerleave',()=>['--rx','--ry'].forEach(k=>card.style.removeProperty(k)));
  });
})();
