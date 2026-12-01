import {masterPreferences,masterMessage} from './master-model.mjs';
export {masterMessage};
export function initMaster(data,{track,dialogOpen}){
 const $=s=>document.querySelector(s),inputs=[...document.querySelectorAll('[name=master-preference]')],reset=$('#master-preference-reset');let selected=data.initialPreference||'';
 const render=()=>{$('#master-preference-message').textContent=masterMessage({preference:selected,fromPreferences:true});reset.hidden=!selected;inputs.forEach(i=>i.checked=i.value===selected)};
 $('.master-preference-list').disabled=false;
 inputs.forEach(input=>input.addEventListener('change',()=>{if(!masterPreferences.some(p=>p.id===input.value))return;selected=input.value;render();track('master_preference_select',{preference_id:selected})}));
 reset.addEventListener('click',()=>{selected='';render();inputs[0].focus();track('master_preference_select',{preference_id:'none'})});
 document.querySelectorAll('[data-master-work]').forEach(a=>a.addEventListener('click',()=>track('master_work_open',{work_id:a.dataset.masterWork})));
 document.querySelectorAll('[data-master-service]').forEach(a=>a.addEventListener('click',()=>track('master_service_click',{service_id:a.dataset.masterService})));
 const portrait=$('.master-hero-portrait img');let fallbackTried=false;
 const portraitError=()=>{if(!fallbackTried){fallbackTried=true;portrait.closest('picture').querySelectorAll('source').forEach(s=>s.remove());portrait.src=new URL(data.masterMedia?.heroFallback&&!matchMedia('(max-width:1100px)').matches?data.masterMedia.heroFallback:(data.masterMedia?.portrait||data.master.portrait).find(p=>p.file.endsWith('.jpg')&&p.width===768).file,import.meta.url).href}else{portrait.closest('figure').hidden=true;$('.master-hero-layout').classList.add('portrait-unavailable')}};portrait.addEventListener('error',portraitError);if(portrait.complete&&!portrait.naturalWidth)portraitError();
 document.querySelectorAll('.ma-apron img').forEach(img=>{const fallback=()=>img.closest('picture').querySelectorAll('source').forEach(s=>s.remove());img.addEventListener('error',fallback,{once:true});if(img.complete&&!img.naturalWidth)fallback()});
 const dialog=$('#master-document-dialog');
 document.querySelectorAll('[data-master-credential]').forEach(a=>a.addEventListener('click',e=>{
  const credential=data.master.credentials.find(c=>c.id===a.dataset.masterCredential);if(!credential||!dialog)return;e.preventDefault();if(document.querySelector('dialog[open]'))return;
  const img=$('#master-document-image');$('#master-document-title').textContent=credential.title;$('#master-document-error').hidden=true;img.hidden=false;img.alt=credential.full.alt;img.onerror=()=>{img.hidden=true;$('#master-document-error').hidden=false};img.src=new URL(credential.full.file,import.meta.url).href;$('#master-document-full').href=img.src;dialogOpen(dialog,a);track('master_credential_open',{credential_id:credential.id});
 }));
 render();return {getPreference:()=>selected,reset:()=>{selected='';render()}};
}
