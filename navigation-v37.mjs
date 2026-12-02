/* One navigation controller for every page. The CSS token owns the breakpoint. */
export function initNavigation({openMenu,closeMenu}={}){
 if(document.documentElement.dataset.navigationReady)return;
 document.documentElement.dataset.navigationReady='true';
 const token=getComputedStyle(document.documentElement).getPropertyValue('--nav-mobile-query').trim();
 const mobile=matchMedia(token||'(max-width:1024px)'),reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const motionValue=(name,fallback)=>getComputedStyle(document.documentElement).getPropertyValue(name).trim()||fallback;
 const milliseconds=(name,fallback)=>{const n=parseFloat(motionValue(name,''));return Number.isFinite(n)&&n>=0?n:fallback};
 const menu=document.querySelector('#menu-dialog'),toggle=document.querySelector('.menu-toggle'),disclosures=[...document.querySelectorAll('.nav-disclosure')],states=new WeakMap();
 function stop(el){const state=states.get(el);clearTimeout(state.timer);state.animation?.cancel();state.animation=null}
 function close(el,restore=false,immediate=false){
  if(!el.open)return;const state=states.get(el);if(state.phase==='closing'&&!restore&&!immediate)return;stop(el);state.phase='closing';
  const finish=()=>{state.animation?.cancel();state.animation=null;state.phase='closed';el.open=false;el.querySelector('summary').setAttribute('aria-expanded','false');if(restore)el.querySelector('summary').focus()};
  if(reduced()||immediate){finish();return}
  state.animation=el.querySelector('.nav-dropdown').animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-6px)'}],{duration:milliseconds('--motion-close',150),easing:motionValue('--motion-ease','ease-in')});state.animation.onfinish=finish;
 }
 function open(el){
  if(el.open&&states.get(el).phase==='open')return;
  disclosures.forEach(other=>{if(other!==el)close(other,false,true)});const state=states.get(el);stop(el);state.phase='open';el.open=true;el.querySelector('summary').setAttribute('aria-expanded','true');
  if(!reduced()){state.animation=el.querySelector('.nav-dropdown').animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0)'}],{duration:milliseconds('--motion-open',230),easing:motionValue('--motion-ease','cubic-bezier(.22,1,.36,1)')});state.animation.onfinish=()=>{state.animation=null}}
 }
 for(const el of disclosures){
  const summary=el.querySelector('summary'),state={phase:'closed',animation:null,timer:null};states.set(el,state);summary.setAttribute('aria-expanded',String(el.open));
  summary.addEventListener('click',event=>{event.preventDefault();clearTimeout(state.timer);if(!el.open||state.phase==='closing')open(el);else close(el)});
  el.addEventListener('pointerenter',event=>{if(event.pointerType!=='mouse'||mobile.matches)return;clearTimeout(state.timer);state.timer=setTimeout(()=>open(el),140)});
  el.addEventListener('pointerleave',event=>{if(event.pointerType!=='mouse'||mobile.matches)return;clearTimeout(state.timer);state.timer=setTimeout(()=>{if(!el.contains(document.activeElement))close(el)},180)});
  el.addEventListener('keydown',event=>{if(event.key==='Escape'&&el.open){event.preventDefault();event.stopPropagation();close(el,true)}if(event.key==='ArrowDown'&&event.target===summary){event.preventDefault();if(!el.open)open(el);el.querySelector('a').focus()}});
  el.addEventListener('focusout',()=>setTimeout(()=>{if(!el.contains(document.activeElement))close(el)},0));
  el.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>close(el,false,true)));
 }
 document.addEventListener('pointerdown',event=>disclosures.forEach(el=>{if(!el.contains(event.target))close(el)}));
 document.addEventListener('keydown',event=>{if(event.key!=='Escape'||document.querySelector('dialog[open]'))return;const opened=disclosures.filter(el=>el.open);if(opened.length){event.preventDefault();opened.forEach(el=>close(el,el.contains(document.activeElement)))}});
 if(toggle&&openMenu){toggle.hidden=false;toggle.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','true');openMenu(toggle)})}
 menu?.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.target==='_blank')return;
  // Replace the temporary dialog history entry with the destination. Calling
  // history.back() from native close would otherwise cancel this navigation.
  event.preventDefault();const replace=history.state?.djasaratDialog===menu.id;
  if(replace){const state={...history.state};delete state.djasaratDialog;history.replaceState(state,'')}
  closeMenu?.(true);if(replace)location.replace(a.href);else location.assign(a.href);
 }));
 menu?.addEventListener('close',()=>{toggle?.setAttribute('aria-expanded','false');disclosures.forEach(el=>close(el,false,true))});
 mobile.addEventListener('change',()=>{disclosures.forEach(el=>close(el,false,true));if(!mobile.matches&&menu?.open){closeMenu?.();document.querySelector('.desktop-nav summary')?.focus({preventScroll:true})}});
}
