// One evidence-aware model for static HTML, messages and structured data.
export const isVerified=e=>!!e&&['owner_confirmed','verified_external'].includes(e.status);
const positive=n=>Number.isFinite(n)&&n>0;
const money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(n);
const dateOk=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
export function priceInfo(evidence,mode='fixed'){
 const unknown={known:false,kind:null,text:'Уточнить стоимость',condition:null,verifiedAt:null};
 if(!isVerified(evidence))return unknown;
 const kind=mode||'fixed',value=evidence.value;
 if(!dateOk(evidence.verifiedAt)||typeof evidence.sourceRef!=='string'||!evidence.sourceRef.trim())throw Error('Confirmed price needs verifiedAt and sourceRef');
 if(!['fixed','range','from'].includes(kind))throw Error('Invalid price kind');
 let min,max;
 if(kind==='range'){
  if(!value||typeof value!=='object'||Object.keys(value).some(k=>!['min','max'].includes(k))||!positive(value.min)||!positive(value.max)||value.max<value.min||!evidence.condition?.trim())throw Error('Range price needs valid bounds and visible condition');
  min=value.min;max=value.max;
 }else{
  if(!positive(value))throw Error('Price must be a finite positive number');
  min=max=value;
  if(kind==='from'&&(!evidence.condition?.trim()||!Array.isArray(evidence.baseScope)||!evidence.baseScope.length||evidence.baseScope.some(x=>typeof x!=='string'||!x.trim())))throw Error('From price needs a confirmed base scope and visible condition');
 }
 return {known:true,kind,text:(kind==='from'?'от ':'')+(kind==='range'&&min!==max?`${money(min)}–${money(max)}`:money(min))+'\u00a0₽',condition:evidence.condition?.trim()||null,verifiedAt:evidence.verifiedAt,min,max};
}
export function durationInfo(evidence){
 if(!isVerified(evidence))return {known:false,text:'Время согласуем при записи'};
 const {min,max}=evidence.value||{};
 if(!positive(min)||!positive(max)||max<min)throw Error('Duration must have finite positive ordered bounds');
 return {known:true,min,max,text:`${min===max?min:`${min}–${max}`} минут`};
}
export function priceOffer(service,url){
 const p=priceInfo(service.priceRub,service.priceMode);
 if(!p.known||p.kind==='from')return null;
 return p.kind==='fixed'?{'@type':'Offer',price:p.min,priceCurrency:'RUB',url}:{'@type':'Offer',priceSpecification:{'@type':'PriceSpecification',minPrice:p.min,maxPrice:p.max,priceCurrency:'RUB'},url};
}
export function publicService(service,{available=true}={}){
 const isCombo=service.id==='haircut-beard';
 const p=available&&(!isCombo||service.priceConfirmed===true)?priceInfo(service.priceRub,service.priceMode):{known:false,text:'Уточнить стоимость'},d=available&&(!isCombo||service.durationConfirmed===true)?durationInfo(service.durationMinutes):{known:false,text:'Время согласуем при записи'};
 return {id:service.id,name:service.name,priceKnown:p.known,priceText:p.text,durationKnown:d.known,durationText:d.text,condition:p.condition||null};
}
export function priceBookingMessage(service){
 if(!service)return 'Здравствуйте, Джасарат! Хочу уточнить стоимость и подобрать услугу. Подскажите, пожалуйста, как лучше записаться.';
 if(service.id==='haircut-beard'&&service.consultation)return 'Здравствуйте, Джасарат! Хочу обсудить стрижку и оформление бороды за один визит. Подскажите, пожалуйста, возможно ли это, какова общая стоимость и сколько времени нужно выделить.';
 const servicePhrase=({'mens-haircut':'мужскую стрижку',beard:'оформление бороды','haircut-beard':'стрижку и оформление бороды'})[service.id]||service.name;
 return service.priceKnown?`Здравствуйте, Джасарат! Хочу записаться на ${servicePhrase}. На странице цен указаны ${service.priceText}${service.condition?` (${service.condition})`:''}${service.durationKnown?`, продолжительность — ${service.durationText}`:''}. Подскажите, пожалуйста, ближайшее удобное время.`:`Здравствуйте, Джасарат! Интересует ${service.name}. Подскажите, пожалуйста, стоимость, продолжительность и когда можно записаться.`;
}
