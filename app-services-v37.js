import {normalizeEvent} from './events-v35.mjs';
import {initNavigation} from './navigation-v37.mjs';
import {workMessage} from './portfolio-model.mjs';
import {initPortfolio} from './portfolio.mjs';
import {priceBookingMessage} from './pricing-v35.mjs';
import {setArrowLabel} from './icons.mjs';
import {contactUrl,bookingMessage} from './links.mjs';
const masterTools=document.body.dataset.page==='master'?await import('./master-reference-v27.mjs'):null;
const contactsTools=document.body.dataset.page==='contacts'?await import('./contacts-reference-v35.mjs'):null;
const data=await fetch(new URL(document.body.dataset.content||'content.json',import.meta.url),{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('Content unavailable');return r.json()}).catch(()=>null);
if(data){
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const booking=$('#booking-dialog'), menu=$('#menu-dialog'), lightbox=$('#lightbox');
 const isHaircut=data.page==='haircut',isBeard=data.page==='beard',isCombo=data.page==='combo',isPrices=data.page==='prices',isWorks=data.page==='works',isMaster=data.page==='master',isContacts=data.page==='contacts',isService=isHaircut||isBeard||isCombo,galleryLimit=data.galleryLimit||6;
 let selectedBeardIntent='';let masterUI=null,contactsUI=null;
 let currentIntent='';
 let currentService='',currentStyle='',currentMessage=bookingMessage(),activeImage=0,expanded=data.galleryInitiallyExpanded===true||(!isHaircut&&!isWorks)||innerWidth>700||data.styles.some(s=>'#'+s.anchor===location.hash),filter='all',toastTimer,returnFocus=null;
 const allowed=new Set(['service_id','style_id','placement','channel','device_category','page','intent','offer_status','type','page_id','source_block','provider','point_verified','price_revision','work_id','image_id','kind','source','filter','count','result','source_page','content_kind','destination_verified','preference_id','credential_id','master_id','mode','point_level','photo_id','intent_type','action_kind','question_id','result']);
 const track=(name,parameters={})=>{const beardEvents={booking_open:'beard_booking_open',contact_click:'beard_contact_click',example_view:'beard_style_view',example_choose:'beard_style_contact',intent_select:'beard_intent_select',map_open:'beard_address_open',address_copy:'beard_address_copy'};const detail={name:isContacts?({booking_open:'contacts_booking_open',contact_click:parameters.channel==='phone'?'contacts_call_click':'contacts_message_open'}[name]||name):isMaster?({booking_open:'master_booking_open',contact_click:'master_contact_click'}[name]||name):isPrices?({map_open:'route_click',copy_address:'address_copy_success'}[name]||name):isCombo?({example_view:'combo_look_open',example_choose:'combo_look_choose',intent_select:'combo_preference_select',contact_click:'contact_channel_click',map_open:'route_click'}[name]||name):isBeard?(beardEvents[name]||name):name,parameters:Object.fromEntries(Object.entries({page:data.page||'home',...(isMaster?{master_id:'djasarat'}:{}),...parameters}).filter(([key])=>allowed.has(key)))};const normalized=normalizeEvent(detail);document.dispatchEvent(new CustomEvent('djasarat:analytics',{detail:normalized}));};
 const toast=message=>{clearTimeout(toastTimer);$('.toast').textContent=message;toastTimer=setTimeout(()=>$('.toast').textContent='',4500)};
 const dialogOpen=(dialog,trigger,withHistory=true)=>{if(!dialog)return;returnFocus=trigger||document.activeElement;dialog._returnFocus=returnFocus;if(withHistory){if(history.state?.djasaratDialog)history.replaceState({...history.state,djasaratDialog:dialog.id},'');else history.pushState({...history.state,djasaratDialog:dialog.id},'');}dialog.showModal();document.body.classList.add('dialog-open');updateSticky();};
 const close=(dialog,fromHistory=false)=>{if(!dialog?.open)return;dialog._fromHistory=fromHistory;dialog.close();};
 for(const dialog of $$('dialog')){
  dialog.querySelector('.close-dialog').addEventListener('click',()=>close(dialog));
  dialog.addEventListener('cancel',event=>{event.preventDefault();close(dialog)});
  dialog.addEventListener('keydown',event=>{
   if(event.key!=='Tab')return;
   const controls=[...dialog.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex]')].filter(el=>{const closed=el.closest('details:not([open])');return (!closed||el===closed.querySelector(':scope > summary'))&&el.tabIndex>=0&&!el.matches(':disabled')&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden'});
   const first=controls[0],last=controls.at(-1);
   if(!first){event.preventDefault();return}
   if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last.focus()}
   else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first.focus()}
  });
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close(dialog)});
  dialog.addEventListener('close',()=>{document.body.classList.toggle('dialog-open',!!$('dialog[open]'));if(dialog===menu)$('.menu-toggle').setAttribute('aria-expanded','false');const target=dialog._returnFocus,back=!dialog._fromHistory&&history.state?.djasaratDialog===dialog.id;dialog._fromHistory=false;const restore=()=>setTimeout(()=>{if(target?.isConnected&&!document.querySelector('dialog[open]'))target.focus({preventScroll:true})},0);if(back){window.addEventListener('popstate',restore,{once:true});history.back()}else restore();updateSticky()});
 }
 window.addEventListener('popstate',()=>{for(const d of $$('dialog[open]'))if(d.id!=='portfolio-dialog')close(d,true)});
 function updateBooking(){
  const service=data.services.find(s=>s.id===currentService), style=data.styles.find(s=>s.id===currentStyle);
  if(isHaircut)$('#booking-title').textContent=currentService==='beard'?'Записаться на оформление бороды':'Записаться на мужскую стрижку';
  currentMessage=isHaircut?(currentService==='beard'?bookingMessage(service?.name):style?`Здравствуйте, Джасарат! Хочу записаться на мужскую стрижку. Понравился вариант «${style.name}» на сайте. Подскажите, подойдёт ли он для моих волос, сколько стоит и когда можно записаться? ${new URL('#'+style.anchor,data.pageUrl).href}`:data.messages[currentIntent]||data.messages.default):bookingMessage(service?.name,style?.name);
  if(isBeard){
   $('#booking-title').textContent='Запись к Джасарату';
   currentMessage=style?`Здравствуйте, Джасарат! Хочу обсудить оформление бороды. Мне понравился вариант «${style.name}» на вашем сайте. Подскажите, подойдёт ли похожая форма для моей бороды, сколько это стоит и когда можно записаться. ${new URL('#'+style.anchor,data.pageUrl).href}`:data.messages[currentIntent]||data.messages.default;
  }
  if(isCombo){
   $('#booking-title').textContent='Запись к Джасарату';
   currentMessage=style?`Здравствуйте, Джасарат! Хочу обсудить стрижку и бороду. На сайте понравился образ «${style.name}». Подскажите, подойдёт ли похожее сочетание, сколько будут стоить обе услуги и сколько времени потребуется. ${new URL('#'+style.anchor,data.pageUrl).href}`:data.messages[currentIntent]||data.messages.default;
  }
  $('#booking-context').textContent=style?`Обсудить образ: ${style.name}`:service?service.name:'';
  $('#booking-context').hidden=!style;const choice=booking.querySelector(`input[name=service][value="${currentService||'mens-haircut'}"]`);if(choice)choice.checked=true;
  if(isBeard||isCombo){
   const intentName=data.intentLabels[currentIntent]||({advice:'Обсудить форму',combo:'Стрижка и борода',entrance:'Помощь со входом'})[currentIntent];
   if(isBeard&&style&&data.intentLabels[currentIntent])currentMessage+=' Пожелание: '+data.intentLabels[currentIntent].toLowerCase()+'.';
   $('#booking-context').textContent=style?`Выбранный пример: ${style.name}${isBeard&&data.intentLabels[currentIntent]?' · '+data.intentLabels[currentIntent]:''}`:intentName||'';
   $('#booking-context').hidden=!style&&!intentName;$('#booking-clear').hidden=!style&&!intentName;
  }
  if(service?.priceKnown&&!style&&!currentIntent)currentMessage=priceBookingMessage(service);
  if(isWorks){$('#booking-context').hidden=!service&&!style;$('#booking-clear').hidden=!service&&!style;if(data.editorialGallery&&style)currentMessage=workMessage({contentKind:style.contentKind,title:style.name,url:new URL('#'+style.anchor,data.pageUrl).href})+(service?' Услуга: '+service.name+'.':'');}
  if(isPrices){
   currentMessage=priceBookingMessage(service);
   $('#booking-service').value=service?.id||'';
   $('#booking-context').textContent=service?service.name:'';$('#booking-context').hidden=!service;
   $('#booking-clear').hidden=!service;
   $('#booking-offer').textContent=service?`${service.priceText} · ${service.durationText}${service.condition?'. '+service.condition:''}`:'';$('#booking-offer').hidden=!service;
  }
  if(isMaster){currentMessage=masterTools.masterMessage({serviceName:service?.name,preference:currentIntent,fromPreferences:currentIntent!==''||booking.dataset.fromPreferences==='true'});$('#booking-context').textContent=service?.name||(currentIntent?masterPreferencesLabel(currentIntent):'');$('#booking-context').hidden=!service&&!currentIntent;$('#booking-clear').hidden=!service&&!currentIntent;}
  if(isContacts){currentMessage=contactsTools.contactMessage(currentIntent,data.address,data.contacts.name);$('#booking-context').textContent=({booking:'Записаться',entrance:'Уточнить вход',onsite:'Я у здания',reschedule:'Перенести визит'})[currentIntent]||'Записаться';$('#booking-context').hidden=false;$('#booking-clear').hidden=currentIntent==='booking';}
  if(service?.id==='haircut-beard'&&!currentMessage.includes('Экономия'))currentMessage+=' Стрижка и борода — 500 ₽ по акции, по отдельности — 600 ₽. Экономия — 100 ₽.';
  if(isContacts&&service)currentMessage+=' Услуга: '+service.name+' · '+service.priceText+'.';
  $('#booking-title').textContent='Связаться с Джасаратом';
  $('#booking-service').value=service?.id||'';
  const offer=$('#booking-offer');offer.hidden=!service;offer.textContent=service?service.name+' · '+service.priceText+(service.id==='haircut-beard'?' по акции. По отдельности — 600 ₽. Экономия — 100 ₽.':'') :'';
  $('#booking-action-note').textContent='';
  $('#booking-clear').hidden=!currentService&&!currentStyle&&(!currentIntent||currentIntent==='booking');
  $('#booking-message').textContent=currentMessage;
  $('#booking-whatsapp').href=contactUrl('whatsapp',data.phone,currentMessage);

  if(isContacts)contactsUI.updateLinks(currentMessage);
 }
 function masterPreferencesLabel(id){return data.masterPreferences.find(p=>p.id===id)?.label||''}
 function openBooking(trigger){

  if(menu.open)close(menu,true);
  currentIntent=trigger.dataset.intent||(isBeard?selectedBeardIntent:'');currentService=trigger.dataset.service||data.defaultService||'';currentStyle=data.styles.some(s=>s.id===trigger.dataset.style)?trigger.dataset.style:'';if(isCombo&&!Object.hasOwn(data.intentLabels,currentIntent)&&currentIntent!=='entrance')currentIntent='';if($('#booking-form')){$('#booking-form').reset();$('#booking-form-status').textContent='';$('#booking-phone').setCustomValidity('');$('#booking-wish').hidden=true;$('#booking-wish-toggle').setAttribute('aria-expanded','false');$('#booking-wish-toggle').lastElementChild.textContent='Добавить пожелание';$('#booking-consent-note').hidden=true;$('.booking-consent-info').setAttribute('aria-expanded','false');}
  if(isMaster){booking.dataset.fromPreferences=String(trigger.dataset.usePreference==='true');currentIntent=trigger.dataset.usePreference==='true'?masterUI.getPreference():'';}
  if(isContacts){currentService='';currentIntent=trigger.dataset.useContactIntent==='true'?contactsUI.getIntent():trigger.dataset.contactIntent||'booking';}
  if(isPrices&&!data.services.some(s=>s.id===currentService))currentService='';
  booking.querySelectorAll('.contact-copy-fallback,.contacts-copy-fallback').forEach(el=>el.remove());
  updateBooking();
  if(trigger.dataset.intent==='entrance'){
   currentMessage='Я у дома на Верхнем переулке, 2. Подскажите, пожалуйста, как пройти.';
   $('#booking-context').hidden=false;$('#booking-context').textContent='Помощь с входом';$('#booking-message').textContent=currentMessage;
   $('#booking-whatsapp').href=contactUrl('whatsapp',data.phone,currentMessage);
  }
  if(trigger.dataset.intent==='works'){currentMessage='Здравствуйте, Джасарат! Покажите, пожалуйста, примеры ваших реальных работ по стрижкам и оформлению бороды.';$('#booking-context').hidden=false;$('#booking-context').textContent='Примеры реальных работ';$('#booking-message').textContent=currentMessage;$('#booking-whatsapp').href=contactUrl('whatsapp',data.phone,currentMessage);}
  if(currentService)track('service_select',{service_id:currentService,placement:trigger.dataset.placement});
  if(isCombo&&currentIntent)track('intent_select',{service_id:currentService,intent:currentIntent,placement:trigger.dataset.placement});
  if(currentStyle)track(isService?'example_choose':'style_select',{style_id:currentStyle,placement:trigger.dataset.placement});
  track('booking_open',{service_id:currentService,style_id:currentStyle,placement:trigger.dataset.placement,...(isContacts?{intent_type:currentIntent}:{})});
  dialogOpen(booking,trigger);
 }
 $('.booking-location').addEventListener('click',event=>{event.preventDefault();close(booking);setTimeout(()=>document.getElementById(data.locationId||'contacts')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}),80);});
 const picker=$('#booking-service');
 for(const service of data.services){const option=document.createElement('option');option.value=service.id;option.textContent=service.name+' · '+service.priceText+(service.id==='haircut-beard'?' по акции':'');picker.append(option)}
 picker.addEventListener('change',()=>{currentService=data.services.some(s=>s.id===picker.value)?picker.value:'';currentStyle='';if(!isContacts)currentIntent='';updateBooking();track('service_select',{service_id:currentService,placement:'booking'})});
 $('#booking-clear').addEventListener('click',()=>{currentService='';currentStyle='';currentIntent=isContacts?'booking':'';selectedBeardIntent='';if(isMaster){masterUI.reset();booking.dataset.fromPreferences='false'}if(isContacts)contactsUI.resetIntent();updateBooking();picker.focus()});
 if(isPrices){
  $$('.prices-direction img').forEach(img=>img.addEventListener('error',()=>{if(img.closest('picture').querySelector('source'))img.closest('picture').querySelectorAll('source').forEach(s=>s.remove());else{img.closest('.prices-direction-image').hidden=true;img.closest('.prices-direction').classList.add('image-unavailable')}}));
  $$('[data-scope]').forEach(details=>details.addEventListener('toggle',()=>{if(details.open)track('price_details_open',{service_id:details.dataset.scope})}));
  $$('[data-service-link]').forEach(a=>a.addEventListener('click',()=>track('service_details_click',{service_id:a.dataset.serviceLink})));
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){track('prices_view',{page_id:'prices'});observer.disconnect()}},{threshold:.1});observer.observe($('#price-list'));}
 }
 if(isBeard||isCombo||data.editorialGallery)$$('.image-open picture img').forEach(img=>{const fallback=()=>img.closest('picture').querySelectorAll('source').forEach(s=>s.remove());img.addEventListener('error',fallback,{once:true});if(img.complete&&!img.naturalWidth)fallback()});
 if(isBeard||isCombo){
  const resetIntents=()=>{$$('[data-beard-intent]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.beardIntent===selectedBeardIntent));button.querySelector('.intent-check').textContent=button.dataset.beardIntent===selectedBeardIntent?'✓':'+'})};
  $$('[data-beard-intent]').forEach(button=>{button.hidden=false;button.addEventListener('click',()=>{selectedBeardIntent=selectedBeardIntent===button.dataset.beardIntent?'':button.dataset.beardIntent;resetIntents();if(selectedBeardIntent)track('intent_select',{service_id:'beard',intent:selectedBeardIntent,placement:'price'})})});
  $$('[data-detail]').forEach(button=>button.addEventListener('click',()=>{$$('[data-detail]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$$('[data-marker]').forEach(marker=>marker.classList.toggle('is-active',marker.dataset.marker===button.dataset.detail))}));
 }
 if(isCombo&&'IntersectionObserver'in window){const offerObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){track('combo_offer_view',{offer_status:data.offerStatus});offerObserver.disconnect()}},{threshold:.2});offerObserver.observe($('#offer'));}
 if(isWorks&&!data.editorialGallery)initPortfolio(data,{dialogOpen,close,copyText,toast,track});
 $$('.booking-trigger').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openBooking(a)}));
 initNavigation({openMenu:trigger=>dialogOpen(menu,trigger),closeMenu:(forNavigation=false)=>close(menu,forNavigation)});
 const heroCTA=$(data.stickyTrigger||'[data-placement="hero"]');let heroVisible=true;
 const sticky=$('.sticky-bar');
 function updateSticky(){sticky.hidden=heroVisible||!!$('dialog[open]');}
 if(heroCTA){const refreshSticky=()=>{heroVisible=heroCTA.getBoundingClientRect().bottom>0;updateSticky()};refreshSticky();window.addEventListener('scroll',refreshSticky,{passive:true});window.addEventListener('resize',refreshSticky);}
 if(lightbox&&$('.gallery-grid')){
 const filtered=()=>data.styles.map((s,i)=>({...s,index:i})).filter(s=>filter==='all'||s.category===filter);
 function renderGallery(){const list=filtered(),shown=new Set((expanded?list:list.slice(0,galleryLimit)).map(s=>s.id));$$('.style-card').forEach(card=>card.hidden=!shown.has(card.dataset.styleId));$('.gallery-more').hidden=list.length<=galleryLimit;setArrowLabel($('.gallery-more'),expanded?'Свернуть':`Показать ещё ${Math.max(0,list.length-galleryLimit)}`,expanded?'up':'diagonal');$('.gallery-status').textContent=expanded?`Показаны все ${list.length} ${data.editorialGallery?({one:'пример',few:'примера',many:'примеров',other:'примера'})[new Intl.PluralRules('ru').select(list.length)]:'образов'}`:`Показаны ${Math.min(galleryLimit,list.length)} из ${list.length} ${data.editorialGallery?({one:'пример',few:'примера',many:'примеров',other:'примера'})[new Intl.PluralRules('ru').select(list.length)]:'образов'}`;}
 if($('.filters')&&data.showFilters!==false)$('.filters').hidden=false;
 $$('.filters button').forEach(button=>button.addEventListener('click',()=>{filter=button.dataset.filter;expanded=true;$$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderGallery()}));
 $('.gallery-more').addEventListener('click',()=>{expanded=!expanded;renderGallery();const cards=$$('.style-card:not([hidden])');if(expanded)cards[galleryLimit]?.querySelector('button')?.focus();else document.getElementById(data.galleryId||'styles').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})});renderGallery();
 if(isService&&data.styles.some(s=>'#'+s.anchor===location.hash))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant',block:'start'}));
 function showImage(index){activeImage=index;const s=data.styles[index];if(isService)track('example_view',{service_id:data.defaultService,style_id:s.id,placement:'gallery'});const viewer=$('#lightbox-image');viewer.onerror=s.fallbackFile?()=>{viewer.onerror=null;viewer.src=new URL(s.fallbackFile,import.meta.url).href}:null;viewer.src=new URL(s.file,import.meta.url).href;$('#lightbox-image').alt=`Визуальный пример: ${s.name}`;$('#lightbox-title').textContent=s.name;$('#lightbox-description').textContent=s.description;const list=filtered();$('#lightbox-count').textContent=`${list.findIndex(s=>s.index===index)+1} / ${list.length}`;}
 $$('.image-open').forEach(button=>button.addEventListener('click',()=>{showImage(Number(button.dataset.index));dialogOpen(lightbox,button)}));
 const stepImage=delta=>{const list=filtered();let i=list.findIndex(s=>s.index===activeImage);showImage(list[(i+delta+list.length)%list.length].index)};
 $('#lightbox-prev').addEventListener('click',()=>stepImage(-1));$('#lightbox-next').addEventListener('click',()=>stepImage(1));
 lightbox.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();stepImage(-1)}if(event.key==='ArrowRight'){event.preventDefault();stepImage(1)}});
 $('#lightbox-booking').addEventListener('click',event=>{event.preventDefault();const card=$(`.style-card[data-style-id="${data.styles[activeImage].id}"]`);const trigger=card.querySelector('.booking-trigger')||card.querySelector('.image-open');const original=lightbox._returnFocus;close(lightbox,true);openBooking(trigger);booking._returnFocus=original});
 }
 async function copyText(value,button){
  try{if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');await navigator.clipboard.writeText(value);return true}catch{
   const parent=button.closest('dialog')?.querySelector('.booking-surface')||button.parentElement;parent.querySelector('.contact-copy-fallback')?.remove();const box=document.createElement('div');box.className='contact-copy-fallback';box.setAttribute('role','status');const label=document.createElement('label');label.textContent='Выделите и скопируйте текст вручную';const area=document.createElement('textarea');area.value=value;area.readOnly=true;area.rows=value.length>80?4:2;area.setAttribute('aria-label','Текст для ручного копирования');label.append(area);box.append(label);parent.append(box);area.focus();area.select();return false;
  }
 }
 if(!isContacts)$$('[data-copy]').forEach(button=>{button.hidden=false;button.addEventListener('click',async()=>{const key=button.dataset.copy,value=key==='address'?data.address:key==='message'?currentMessage:data.phone;const success=await copyText(value,button),channel=button.dataset.channel||'';const notice=success?(key==='address'?'Адрес скопирован':key==='message'?'Текст сообщения скопирован':`Номер скопирован${channel?' для '+({telegram:'Telegram',max:'MAX'})[channel]:''}. Откройте приложение и найдите контакт по номеру.`):'Автоматическое копирование недоступно. Скопируйте текст вручную.';toast(notice);if(button.closest('#booking-dialog'))$('#booking-action-note').textContent=notice;if(success)button.focus({preventScroll:true});track(key==='address'?'address_copy':key==='message'?'message_copy':'contact_copy',{channel,result:success?'success':'manual',type:key,placement:button.closest('dialog')?'booking':'page'})})});
 $$('a[data-channel],a[href^="tel:"]:not(.booking-trigger):not([data-channel])').forEach(a=>a.addEventListener('click',()=>{const channel=a.dataset.channel||(a.href.startsWith('tel:')?'phone':''),inside=!!a.closest('#booking-dialog');track(channel==='phone'?'phone_click':'messenger_open',{channel,service_id:inside?currentService:'',style_id:inside?currentStyle:'',placement:inside?'booking':a.closest('footer')?'footer':'page',action_kind:channel==='phone'?'call':'open'});if(inside&&channel!=='phone')$('#booking-action-note').textContent='Откроется чат. Отправьте сообщение в приложении — время подтвердит мастер.'}));
 if(isContacts)contactsUI=contactsTools.initContacts(data,{track,dialogOpen,toast,getCurrentMessage:()=>currentMessage});
 if(isMaster)masterUI=masterTools.initMaster(data,{track,dialogOpen});
 $$('.faq-list details').forEach((el,i)=>el.querySelector('summary')?.addEventListener('click',()=>{if(!el.open)track('faq_open',{question_id:'faq-'+(i+1)})}));
 $$('.filters button').forEach(el=>el.addEventListener('click',()=>track('filter_select',{filter:el.dataset.filter})));
 $$('[data-event]').forEach(a=>a.addEventListener('click',()=>track(a.dataset.event,((isWorks&&a.dataset.event==='route_click')||(isMaster&&a.dataset.event==='master_route_click'))?{provider:a.dataset.provider,destination_verified:a.dataset.destinationVerified==='true',mode:'address_search'}:{})));
}

if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('reveal-ready');observer.unobserve(entry.target)}},{threshold:.08});document.querySelectorAll('.section-intro,.service,.ui-service-card,.gallery-head,.hc-gallery-head,.style-card,.master-copy,.contact-details,.map-panel,.faq-list,.closing-inner').forEach(el=>observer.observe(el));}
