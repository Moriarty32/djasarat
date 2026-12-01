import {workMessage} from './portfolio-model.mjs';
import {initPortfolio} from './portfolio.mjs';
import {priceBookingMessage} from './pricing.mjs';
import {setArrowLabel} from './icons.mjs';
import {contactUrl,bookingMessage} from './links.mjs';
const masterTools=document.body.dataset.page==='master'?await import('./master-reference-v27.mjs'):null;
const contactsTools=document.body.dataset.page==='contacts'?await import('./contacts-reference-v28.mjs'):null;
const data=await fetch(new URL(document.body.dataset.content||'content.json',import.meta.url),{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('Content unavailable');return r.json()}).catch(()=>null);
if(data){
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const booking=$('#booking-dialog'), menu=$('#menu-dialog'), lightbox=$('#lightbox');
 const isHaircut=data.page==='haircut',isBeard=data.page==='beard',isCombo=data.page==='combo',isPrices=data.page==='prices',isWorks=data.page==='works',isMaster=data.page==='master',isContacts=data.page==='contacts',isService=isHaircut||isBeard||isCombo,galleryLimit=data.galleryLimit||6;
 let selectedBeardIntent='';let masterUI=null,contactsUI=null;
 let currentIntent='';
 let currentService='',currentStyle='',currentMessage=bookingMessage(),activeImage=0,expanded=data.galleryInitiallyExpanded===true||!isHaircut||innerWidth>700||data.styles.some(s=>'#'+s.anchor===location.hash),filter='all',toastTimer,returnFocus=null;
 const allowed=new Set(['service_id','style_id','placement','channel','device_category','page','intent','offer_status','type','page_id','source_block','provider','point_verified','price_revision','work_id','image_id','kind','source','filter','count','result','source_page','content_kind','destination_verified','preference_id','credential_id','master_id','mode','point_level','photo_id','intent_type']);
 const track=(name,parameters={})=>{const beardEvents={booking_open:'beard_booking_open',contact_click:'beard_contact_click',example_view:'beard_style_view',example_choose:'beard_style_contact',intent_select:'beard_intent_select',map_open:'beard_address_open',address_copy:'beard_address_copy'};const detail={name:isContacts?({booking_open:'contacts_booking_open',contact_click:parameters.channel==='phone'?'contacts_call_click':'contacts_message_open'}[name]||name):isMaster?({booking_open:'master_booking_open',contact_click:'master_contact_click'}[name]||name):isPrices?({map_open:'route_click',copy_address:'address_copy_success'}[name]||name):isCombo?({example_view:'combo_look_open',example_choose:'combo_look_choose',intent_select:'combo_preference_select',contact_click:'contact_channel_click',map_open:'route_click'}[name]||name):isBeard?(beardEvents[name]||name):name,parameters:Object.fromEntries(Object.entries({page:data.page||'home',...(isMaster?{master_id:'djasarat'}:{}),...parameters}).filter(([key])=>allowed.has(key)))};document.dispatchEvent(new CustomEvent('djasarat:analytics',{detail}));};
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
  dialog.addEventListener('close',()=>{document.body.classList.toggle('dialog-open',!!$('dialog[open]'));if(dialog===menu)$('.menu-toggle').setAttribute('aria-expanded','false');if(!dialog._fromHistory&&history.state?.djasaratDialog===dialog.id)history.back();dialog._fromHistory=false;dialog._returnFocus?.focus({preventScroll:true});updateSticky()});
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
  $('#booking-message').textContent=currentMessage;
  $('#booking-whatsapp').href=contactUrl('whatsapp',data.phone,currentMessage);
  $('#booking-telegram').href=contactUrl('telegram',data.phone,currentMessage);
  if(isContacts)contactsUI.updateLinks(currentMessage);
 }
 function masterPreferencesLabel(id){return data.masterPreferences.find(p=>p.id===id)?.label||''}
 function openBooking(trigger){
  if(isHaircut)booking.querySelector('.haircut-demo').open=false;
  if(menu.open)close(menu,true);
  currentIntent=trigger.dataset.intent||(isBeard?selectedBeardIntent:'');currentService=trigger.dataset.service||data.defaultService||'';currentStyle=data.styles.some(s=>s.id===trigger.dataset.style)?trigger.dataset.style:'';if(isCombo&&!Object.hasOwn(data.intentLabels,currentIntent)&&currentIntent!=='entrance')currentIntent='';if($('#booking-form')){$('#booking-form').reset();$('#booking-form-status').textContent='';$('#booking-phone').setCustomValidity('');$('#booking-wish').hidden=true;$('#booking-wish-toggle').setAttribute('aria-expanded','false');$('#booking-wish-toggle').lastElementChild.textContent='Добавить пожелание';$('#booking-consent-note').hidden=true;$('.booking-consent-info').setAttribute('aria-expanded','false');}
  if(isMaster){booking.dataset.fromPreferences=String(trigger.dataset.usePreference==='true');currentIntent=trigger.dataset.usePreference==='true'?masterUI.getPreference():'';}
  if(isContacts){currentService='';currentIntent=trigger.dataset.useContactIntent==='true'?contactsUI.getIntent():trigger.dataset.contactIntent||'booking';}
  if(isPrices&&!data.services.some(s=>s.id===currentService))currentService='';
  updateBooking();
  if(trigger.dataset.intent==='entrance'){
   currentMessage='Я у дома на Верхнем переулке, 2. Подскажите, пожалуйста, как пройти.';
   $('#booking-context').hidden=false;$('#booking-context').textContent='Помощь с входом';$('#booking-message').textContent=currentMessage;
   $('#booking-whatsapp').href=contactUrl('whatsapp',data.phone,currentMessage);$('#booking-telegram').href=contactUrl('telegram',data.phone,currentMessage);
  }
  if(trigger.dataset.intent==='works'){currentMessage='Здравствуйте, Джасарат! Покажите, пожалуйста, примеры ваших реальных работ по стрижкам и оформлению бороды.';$('#booking-context').hidden=false;$('#booking-context').textContent='Примеры реальных работ';$('#booking-message').textContent=currentMessage;$('#booking-whatsapp').href=contactUrl('whatsapp',data.phone,currentMessage);$('#booking-telegram').href=contactUrl('telegram',data.phone,currentMessage);}
  if(currentService)track('service_select',{service_id:currentService,placement:trigger.dataset.placement});
  if(isCombo&&currentIntent)track('intent_select',{service_id:currentService,intent:currentIntent,placement:trigger.dataset.placement});
  if(currentStyle)track(isService?'example_choose':'style_select',{style_id:currentStyle,placement:trigger.dataset.placement});
  track('booking_open',{service_id:currentService,style_id:currentStyle,placement:trigger.dataset.placement,...(isContacts?{intent_type:currentIntent}:{})});
  dialogOpen(booking,trigger);
 }
 const bookingForm=$('#booking-form');
 bookingForm?.addEventListener('submit',event=>{event.preventDefault();if(!bookingForm.reportValidity())return;$('#booking-form-status').textContent='Демонстрация: данные не отправлены. Для записи свяжитесь с мастером напрямую ниже.';});
 $('#booking-phone')?.addEventListener('input',event=>{let digits=event.target.value.replace(/\D/g,'');if(digits.startsWith('8'))digits='7'+digits.slice(1);if(digits&&!digits.startsWith('7'))digits='7'+digits;digits=digits.slice(0,11);const n=digits.slice(1);let value=digits?'+7':'';if(n.length)value+=' ('+n.slice(0,3);if(n.length>=3)value+=')';if(n.length>3)value+=' '+n.slice(3,6);if(n.length>6)value+='-'+n.slice(6,8);if(n.length>8)value+='-'+n.slice(8,10);event.target.value=value;event.target.setCustomValidity(digits.length===11?'':'Введите полный номер телефона: 11 цифр.');$('#booking-form-status').textContent='';});
 $('#booking-wish-toggle')?.addEventListener('click',event=>{const open=$('#booking-wish').hidden;$('#booking-wish').hidden=!open;event.currentTarget.setAttribute('aria-expanded',String(open));event.currentTarget.lastElementChild.textContent=open?'Скрыть пожелание':'Добавить пожелание';if(open)$('#booking-note').focus();});
 $('.booking-consent-info')?.addEventListener('click',event=>{const open=$('#booking-consent-note').hidden;$('#booking-consent-note').hidden=!open;event.currentTarget.setAttribute('aria-expanded',String(open));});
 booking.querySelectorAll('input[name=service]').forEach(input=>input.addEventListener('change',()=>{currentService=input.value==='advice'?'':input.value;currentStyle='';currentIntent='';updateBooking();if(input.value==='advice'){currentMessage='Здравствуйте, Джасарат! Нужен совет по выбору стрижки или оформлению бороды. Подскажите, пожалуйста, когда можно записаться.';$('#booking-message').textContent=currentMessage;$('#booking-whatsapp').href=contactUrl('whatsapp',data.phone,currentMessage);$('#booking-telegram').href=contactUrl('telegram',data.phone,currentMessage);input.checked=true;}}));
 $('.booking-location').addEventListener('click',event=>{event.preventDefault();close(booking);setTimeout(()=>document.getElementById(data.locationId||'contacts')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}),80);});
 if(isContacts)$('#booking-clear').addEventListener('click',()=>{currentIntent='booking';contactsUI.resetIntent();updateBooking()});
 if(isMaster)$('#booking-clear').addEventListener('click',()=>{currentService='';currentStyle='';currentIntent='';booking.dataset.fromPreferences='false';masterUI.reset();updateBooking()});
 if(isWorks)$('#booking-clear').addEventListener('click',()=>{currentService='';currentStyle='';currentIntent='';updateBooking()});
 if(isPrices){
  const picker=$('#booking-service');for(const service of data.services){const option=document.createElement('option');option.value=service.id;option.textContent=service.name;picker.append(option)}
  picker.addEventListener('change',()=>{currentService=data.services.some(s=>s.id===picker.value)?picker.value:'';currentIntent='';currentStyle='';updateBooking()});
  $('#booking-clear').addEventListener('click',()=>{currentService='';currentIntent='';currentStyle='';updateBooking();picker.focus()});
  $$('.prices-direction img').forEach(img=>img.addEventListener('error',()=>{if(img.closest('picture').querySelector('source'))img.closest('picture').querySelectorAll('source').forEach(s=>s.remove());else{img.closest('.prices-direction-image').hidden=true;img.closest('.prices-direction').classList.add('image-unavailable')}}));
  $$('[data-scope]').forEach(details=>details.addEventListener('toggle',()=>{if(details.open)track('price_details_open',{service_id:details.dataset.scope})}));
  $$('[data-service-link]').forEach(a=>a.addEventListener('click',()=>track('service_details_click',{service_id:a.dataset.serviceLink})));
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){track('prices_view',{page_id:'prices'});observer.disconnect()}},{threshold:.1});observer.observe($('#price-list'));}
 }
 if(isBeard||isCombo||data.editorialGallery)$$('.image-open picture img').forEach(img=>{const fallback=()=>img.closest('picture').querySelectorAll('source').forEach(s=>s.remove());img.addEventListener('error',fallback,{once:true});if(img.complete&&!img.naturalWidth)fallback()});
 if(isBeard||isCombo){
  const resetIntents=()=>{$$('[data-beard-intent]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.beardIntent===selectedBeardIntent));button.querySelector('.intent-check').textContent=button.dataset.beardIntent===selectedBeardIntent?'✓':'+'})};
  $$('[data-beard-intent]').forEach(button=>{button.hidden=false;button.addEventListener('click',()=>{selectedBeardIntent=selectedBeardIntent===button.dataset.beardIntent?'':button.dataset.beardIntent;resetIntents();if(selectedBeardIntent)track('intent_select',{service_id:'beard',intent:selectedBeardIntent,placement:'price'})})});
  $('#booking-clear').addEventListener('click',()=>{currentStyle='';currentIntent='';selectedBeardIntent='';resetIntents();updateBooking();$('#booking-whatsapp').focus()});
  $$('[data-detail]').forEach(button=>button.addEventListener('click',()=>{$$('[data-detail]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$$('[data-marker]').forEach(marker=>marker.classList.toggle('is-active',marker.dataset.marker===button.dataset.detail))}));
 }
 if(isCombo&&'IntersectionObserver'in window){const offerObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){track('combo_offer_view',{offer_status:data.offerStatus});offerObserver.disconnect()}},{threshold:.2});offerObserver.observe($('#offer'));}
 if(isWorks&&!data.editorialGallery)initPortfolio(data,{dialogOpen,close,copyText,toast,track});
 $$('.booking-trigger').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openBooking(a)}));
 $('.menu-toggle').hidden=false;
 $('.menu-toggle').addEventListener('click',e=>{e.currentTarget.setAttribute('aria-expanded','true');dialogOpen(menu,e.currentTarget)});
 menu.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>close(menu)));
 window.addEventListener('resize',()=>{if(innerWidth>1024&&menu.open)close(menu)});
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
 async function copyText(value){
  try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(value);return true}catch{
   const area=document.createElement('textarea');area.value=value;area.setAttribute('aria-label','Текст для копирования');area.style.cssText='position:fixed;left:16px;top:16px;width:calc(100% - 32px);height:110px;z-index:9999';const parent=$('dialog[open]')||document.body;parent.append(area);area.focus();area.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(ok)area.remove();else{toast('Выделите и скопируйте текст вручную');area.addEventListener('blur',()=>area.remove(),{once:true})}return ok;
  }
 }
 if(!isContacts)$$('[data-copy]').forEach(button=>{button.hidden=false;button.addEventListener('click',async()=>{const key=button.dataset.copy;const value=key==='address'?data.address:key==='message'?currentMessage:data.phone;const focused=document.activeElement;if(await copyText(value)){toast(key==='address'?'Адрес скопирован':key==='message'?'Текст сообщения скопирован':'Номер скопирован');focused?.focus({preventScroll:true});if(isCombo)track('contact_copy',{type:key});if(key!=='message')track(key==='address'?(isService?'address_copy':'copy_address'):'copy_phone',{channel:button.dataset.channel})}})});
 $$('[data-channel]').forEach(a=>a.addEventListener('click',()=>{if(isContacts&&a.tagName!=='A')return;const inBooking=!!a.closest('#booking-dialog');const parameters={channel:a.dataset.channel,service_id:inBooking?currentService:'',style_id:inBooking?currentStyle:'',placement:inBooking?'booking':a.closest('footer')?'footer':'page'};track('contact_click',parameters);if(isHaircut&&a.dataset.channel==='phone')track('phone_click',parameters);if(isMaster&&a.dataset.channel==='phone')track('master_phone_click',{placement:parameters.placement})}));
 $$('a[href^="tel:"]:not(.booking-trigger):not([data-channel])').forEach(a=>a.addEventListener('click',()=>{track('contact_click',{channel:'phone'});if(isHaircut)track('phone_click',{service_id:'mens-haircut'});if(isMaster)track('master_phone_click',{placement:'page'})}));
 if(isContacts)contactsUI=contactsTools.initContacts(data,{track,dialogOpen,toast,getCurrentMessage:()=>currentMessage});
 if(isMaster)masterUI=masterTools.initMaster(data,{track,dialogOpen});
 $$('[data-event]').forEach(a=>a.addEventListener('click',()=>track(a.dataset.event,((isWorks&&a.dataset.event==='route_click')||(isMaster&&a.dataset.event==='master_route_click'))?{provider:a.dataset.provider,destination_verified:a.dataset.destinationVerified==='true',mode:'address_search'}:{})));
}

if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('reveal-ready');observer.unobserve(entry.target)}},{threshold:.08});document.querySelectorAll('.section-intro,.service,.gallery-head,.style-card,.master-copy,.contact-details,.map-panel,.faq-list,.closing-inner').forEach(el=>observer.observe(el));}

// Native disclosure navigation, with click, keyboard and touch parity.
{
 const disclosures=[...document.querySelectorAll('.nav-disclosure')];
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const closeDisclosure=(el,restore=false)=>{
  if(!el.open)return;
  el._motion?.cancel();
  const panel=el.querySelector('.nav-dropdown');
  const finish=()=>{el.open=false;el.querySelector('summary').setAttribute('aria-expanded','false');if(restore)el.querySelector('summary').focus()};
  if(reduced()){finish();return}
  el._motion=panel.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-6px)'}],{duration:150,easing:'ease-in',fill:'none'});
  el._motion.onfinish=finish;
 };
 for(const el of disclosures){
  const summary=el.querySelector('summary');summary.setAttribute('aria-expanded','false');
  let hoverTimer;
  el.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse'||innerWidth<=1024)return;clearTimeout(hoverTimer);hoverTimer=setTimeout(()=>{if(!el.open)summary.click()},140)});
  el.addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse'||innerWidth<=1024)return;hoverTimer=setTimeout(()=>{if(!el.contains(document.activeElement))closeDisclosure(el)},180)});
  summary.addEventListener('click',e=>{
   clearTimeout(hoverTimer);e.preventDefault();
   if(el.open){closeDisclosure(el);return}
   disclosures.forEach(other=>{if(other!==el)closeDisclosure(other)});
   el._motion?.cancel();el.open=true;summary.setAttribute('aria-expanded','true');
   if(!reduced())el._motion=el.querySelector('.nav-dropdown').animate([{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0)'}],{duration:230,easing:'cubic-bezier(.22,1,.36,1)'});
  });
  el.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{el._motion?.cancel();el.open=false;summary.setAttribute('aria-expanded','false')}));
  el.addEventListener('keydown',e=>{if(e.key==='Escape'&&el.open){e.preventDefault();e.stopPropagation();closeDisclosure(el,true)}if(e.key==='ArrowDown'&&e.target===summary){e.preventDefault();if(!el.open)summary.click();el.querySelector('a').focus()}});
  el.addEventListener('focusout',()=>setTimeout(()=>{if(!el.contains(document.activeElement))closeDisclosure(el)},0));
 }
 document.addEventListener('pointerdown',e=>disclosures.forEach(el=>{if(!el.contains(e.target))closeDisclosure(el)}));
 document.querySelector('#menu-dialog')?.addEventListener('close',()=>disclosures.forEach(el=>{el._motion?.cancel();el.open=false;el.querySelector('summary').setAttribute('aria-expanded','false')}));
}
