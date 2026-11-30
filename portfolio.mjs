import {contactUrl} from './links.mjs';
import {allowedFilters,filterWorks,workMessage} from './portfolio-model.mjs';
export function initPortfolio(data,api){
 const {dialogOpen,close,copyText,toast,track}=api,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],dialog=$('#portfolio-dialog'),works=data.portfolio.works;
 const byId=new Map(works.map(w=>[w.id,w]));
 const routeOther=id=>{const path=data.portfolio.routes?.[id];if(!path||byId.has(id))return false;const base=new URL(data.portfolio.rootPrefix,location.href);location.replace(new URL(path+'#work-'+id,base).href);return true};let filter='all',work=null,angle=0,source=null,savedScroll=0,pushed=false,closingFromHistory=false,imageRequest=0;
 const hashId=()=>{const raw=location.hash.slice(1);return /^work-r\d{3,}$/.test(raw)?raw.slice(5):null};
 const notice=text=>{const el=$('.portfolio-notice');el.textContent=text;el.hidden=!text};
 const currentList=()=>filterWorks(works,filter);
 function applyFilter(value){
  filter=allowedFilters.includes(value)?value:'all';const shown=new Set(currentList().map(w=>w.id));
  $$('.portfolio-card').forEach(card=>card.hidden=!shown.has(card.dataset.workId));$$('.portfolio-filters button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.workFilter===filter)));
  const status=$('.portfolio-filter-status');if(status)status.textContent=works.length>3?`Показано работ: ${shown.size}`:'';
  const empty=$('.portfolio-filter-empty');if(empty)empty.hidden=shown.size>0;
 }
 const initialFilter=new URL(location.href).searchParams.get('filter');applyFilter(initialFilter||'all');
 if(data.portfolio.categories.length>1&&works.length>3)$('.portfolio-filters').hidden=false;
 $$('[data-work-filter]').forEach(button=>button.addEventListener('click',()=>{applyFilter(button.dataset.workFilter);track('portfolio_filter',{filter,count:currentList().length});}));
 const fullOf=img=>img.variants.find(v=>v.usage==='full'&&/\.jpe?g$/.test(v.file));
 const cardOf=img=>img.variants.find(v=>v.usage==='card'&&/\.jpe?g$/.test(v.file));
 function showImage(index){
  if(!work)return;angle=Math.max(0,Math.min(index,work.images.length-1));const selected=work.images[angle],full=fullOf(selected),viewer=$('#portfolio-image'),request=++imageRequest;
  viewer.hidden=false;$('.portfolio-image-error').hidden=true;viewer.alt=selected.alt;viewer.width=full.width;viewer.height=full.height;
  viewer.onload=()=>{if(request!==imageRequest)return;viewer.hidden=false;$('.portfolio-image-error').hidden=true;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)viewer.animate([{opacity:.8},{opacity:1}],{duration:160});};
  viewer.onerror=()=>{if(request!==imageRequest)return;viewer.hidden=true;$('.portfolio-image-error').hidden=false;$('#portfolio-available').hidden=work.images.length<2;};
  viewer.src=new URL(full.file,import.meta.url).href;$('#portfolio-full').href=viewer.src;
  $('#portfolio-angle-count').textContent=`Фото ${angle+1} / ${work.images.length} · ${selected.label}`;
  $('#portfolio-angle-prev').disabled=angle===0;$('#portfolio-angle-next').disabled=angle===work.images.length-1;
  $('.portfolio-angle-controls').hidden=work.images.length===1;$('.portfolio-thumbnails').hidden=work.images.length===1;
  $$('.portfolio-thumbnails button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.angle===selected.id)));
  track('portfolio_angle',{work_id:work.id,image_id:selected.id});
 }
 function renderCase(selected){
  work=selected;$('#portfolio-title').textContent=work.title;$('#portfolio-heading').textContent=work.title;$('#portfolio-service').textContent=work.serviceLabel;
  $('#portfolio-summary').textContent=work.summary;$('#portfolio-discussion').textContent=work.discussion;
  $('#portfolio-conditions').textContent=work.currentConditions?[work.currentConditions.price?`Текущая стоимость услуги — ${work.currentConditions.price}`:'',work.currentConditions.duration?`Обычно занимает — ${work.currentConditions.duration}`:''].filter(Boolean).join('. '):'Стоимость и время похожего образа обсудите с Джасаратом до визита.';
  $('#portfolio-service-link').href=new URL(work.serviceRoute,data.pageUrl.replace(/raboty\/.*/,'')).href;
  $('#portfolio-copy-fallback').hidden=true;$('#portfolio-copy-fallback').textContent='';$('#portfolio-detail').hidden=false;$('#portfolio-contact').hidden=true;
  $('.portfolio-thumbnails').replaceChildren();
  for(const img of work.images){const button=document.createElement('button'),thumb=document.createElement('img'),caption=document.createElement('span');button.type='button';button.dataset.angle=img.id;button.setAttribute('aria-pressed','false');button.setAttribute('aria-label','Показать: '+img.label);thumb.src=new URL(cardOf(img).file,import.meta.url).href;thumb.width=64;thumb.height=84;thumb.alt='';caption.textContent=img.label;button.append(thumb,caption);button.addEventListener('click',()=>showImage(work.images.findIndex(i=>i.id===img.id)));$('.portfolio-thumbnails').append(button)}
  const list=currentList(),index=list.findIndex(w=>w.id===work.id);$('#portfolio-case-prev').disabled=index<=0;$('#portfolio-case-next').disabled=index<0||index===list.length-1;
  showImage(work.images.findIndex(img=>img.id===work.coverId));
 }
 function openCase(id,trigger,{direct=false,fromHistory=false}={}){
  if(routeOther(id))return;const selected=byId.get(id);if(!selected){notice('Эта работа больше недоступна');return}
  notice('');if(!dialog.open){source=trigger||document.getElementById('work-'+id)?.querySelector('[data-work-open]');savedScroll=scrollY;pushed=!direct&&!fromHistory;
   if(pushed)history.pushState({...history.state,djasaratDialog:undefined,portfolioWork:id},'','#work-'+id);
   else history.replaceState({...history.state,djasaratDialog:undefined,portfolioWork:id},'','#work-'+id);
   renderCase(selected);dialogOpen(dialog,source,false);
  }else{renderCase(selected);history.replaceState({...history.state,portfolioWork:id},'','#work-'+id)}
  track('portfolio_open',{work_id:id,kind:selected.contentKind,source:direct?'direct':'gallery'});
 }
 $$('[data-work-open]').forEach(a=>a.addEventListener('click',event=>{event.preventDefault();openCase(a.dataset.workOpen,a)}));
 $('#portfolio-angle-prev').addEventListener('click',()=>showImage(angle-1));$('#portfolio-angle-next').addEventListener('click',()=>showImage(angle+1));
 const changeCase=delta=>{const list=currentList(),index=list.findIndex(w=>w.id===work?.id),next=list[index+delta];if(next)openCase(next.id,source)};
 $('#portfolio-case-prev').addEventListener('click',()=>changeCase(-1));$('#portfolio-case-next').addEventListener('click',()=>changeCase(1));
 dialog.addEventListener('keydown',event=>{if(event.target.closest('input,textarea,select'))return;if(event.key==='ArrowLeft'&&angle>0){event.preventDefault();showImage(angle-1)}if(event.key==='ArrowRight'&&angle<work.images.length-1){event.preventDefault();showImage(angle+1)}});
 $('#portfolio-retry').addEventListener('click',()=>{const viewer=$('#portfolio-image');viewer.removeAttribute('src');showImage(angle)});
 $('#portfolio-available').addEventListener('click',()=>showImage((angle+1)%work.images.length));
 $('#portfolio-discuss').addEventListener('click',()=>{
  $('#portfolio-detail').hidden=true;$('#portfolio-contact').hidden=false;$('#portfolio-selected').textContent=work.title;$('#portfolio-message').textContent=workMessage(work);$('#portfolio-whatsapp').href=contactUrl('whatsapp',data.phone,workMessage(work));$('#portfolio-back').focus();track('booking_open',{source_page:'works',work_id:work.id,service_id:work.bookingServiceId});
 });
 $('#portfolio-back').addEventListener('click',()=>{$('#portfolio-contact').hidden=true;$('#portfolio-detail').hidden=false;$('#portfolio-discuss').focus()});
 $('#portfolio-copy-link').addEventListener('click',async()=>{const ok=await copyText(work.url);if(ok)toast('Ссылка на работу скопирована');else{const fallback=$('#portfolio-copy-fallback');fallback.textContent=work.url;fallback.hidden=false}track('portfolio_copy_link',{work_id:work.id,result:ok?'success':'manual'})});
 $$('[data-portfolio-copy]').forEach(button=>button.addEventListener('click',async()=>{const message=button.dataset.portfolioCopy==='message',ok=await copyText(message?workMessage(work):data.phone);if(ok)toast(message?'Текст сообщения скопирован':'Номер скопирован')}));
 $$('[data-portfolio-channel]').forEach(button=>button.addEventListener('click',()=>track('contact_click',{channel:button.dataset.portfolioChannel,work_id:work.id,source:'portfolio'})));
 dialog.addEventListener('close',()=>{
  if(!closingFromHistory){if(pushed)history.back();else{const url=new URL(location.href);url.hash='';history.replaceState({...history.state,portfolioWork:undefined},'',url)}}
  closingFromHistory=false;pushed=false;imageRequest++;$('#portfolio-image').onerror=null;$('#portfolio-image').onload=null;
  requestAnimationFrame(()=>{window.scrollTo({top:savedScroll,behavior:'instant'});const trigger=source?.getClientRects().length?source:$('.portfolio-filters button[aria-pressed=true]')||$('.works-intro-links a');trigger?.focus({preventScroll:true})});
 });
 const followHash=()=>{const id=hashId();if(id&&routeOther(id))return;if(location.hash.startsWith('#work-')&&(!id||!byId.has(id))){notice('Эта работа больше недоступна');if(dialog.open){closingFromHistory=true;close(dialog,true)}return}notice('');if(dialog.open){if(id&&byId.has(id)){if(work.id!==id)renderCase(byId.get(id))}else{closingFromHistory=true;close(dialog,true)}}else if(id&&byId.has(id))openCase(id,null,{direct:true,fromHistory:true});};
 window.addEventListener('popstate',followHash);window.addEventListener('hashchange',followHash);
 if(location.hash.startsWith('#work-')){const id=hashId();if(id&&routeOther(id))return;if(id&&byId.has(id))requestAnimationFrame(()=>openCase(id,null,{direct:true}));else notice('Эта работа больше недоступна')}
}
