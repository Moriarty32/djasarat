/* Layout observations do not depend on content JSON or send analytics. */
const header=document.querySelector('.header'),sticky=document.querySelector('.sticky-bar'),footer=document.querySelector('.footer');
if(header&&'ResizeObserver'in window){new ResizeObserver(()=>document.documentElement.style.setProperty('--header-block-size',`${header.getBoundingClientRect().height}px`)).observe(header)}
if(sticky&&'ResizeObserver'in window){new ResizeObserver(()=>document.documentElement.style.setProperty('--sticky-block-size',`${sticky.getBoundingClientRect().height}px`)).observe(sticky)}
if(footer&&'IntersectionObserver'in window){new IntersectionObserver(es=>document.documentElement.classList.toggle('footer-in-view',es.some(e=>e.isIntersecting)),{threshold:0}).observe(footer)}
// Fixed/sticky surfaces must not obscure the newly focused page control.
document.addEventListener('focusin',event=>{
 const target=event.target;if(!(target instanceof HTMLElement)||target.closest('dialog,.header,.sticky-bar')||target.classList.contains('skip-link'))return;
 requestAnimationFrame(()=>{if(document.activeElement!==target)return;const r=target.getBoundingClientRect(),h=header?.getBoundingClientRect(),s=sticky&&!sticky.hidden&&getComputedStyle(sticky).visibility!=='hidden'?sticky.getBoundingClientRect():null;
 const top=h&&getComputedStyle(header).position==='sticky'&&h.top<=0?h.bottom+12:12,bottom=s&&s.top<innerHeight?s.top-12:innerHeight-12;
 if(r.top<top)scrollBy({top:r.top-top,behavior:'instant'});else if(r.bottom>bottom&&r.height<bottom-top)scrollBy({top:r.bottom-bottom,behavior:'instant'});
 });
});
