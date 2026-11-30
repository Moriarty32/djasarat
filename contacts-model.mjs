export const contactIntents=Object.freeze([
 {id:'booking',label:'Записаться'}, {id:'entrance',label:'Уточнить вход'}, {id:'reschedule',label:'Перенести визит'}
]);
export function contactMessage(intent='booking',address='Брянск, Верхний переулок, 2',name='Джасарат'){
 const greeting=`Здравствуйте, ${name}!`;
 if(intent==='entrance')return `${greeting} Подскажите, пожалуйста, как найти вход по адресу: ${address}.`;
 if(intent==='onsite')return `${greeting} Я у здания по адресу: ${address}. Подскажите, пожалуйста, где вход.`;
 if(intent==='reschedule')return `${greeting} Хочу обсудить перенос моей записи. Подскажите, пожалуйста, как удобнее согласовать другое время.`;
 return `${greeting} Хочу записаться. Подскажите, пожалуйста, ближайшее удобное время, стоимость и длительность услуги.`;
}
export function coordinates(point){return point&&Number.isFinite(point.lat)&&Number.isFinite(point.lon)&&Math.abs(point.lat)<=90&&Math.abs(point.lon)<=180&&(point.lat!==0||point.lon!==0)?{lat:point.lat,lon:point.lon}:null}
export function mapSearchUrl(address){const u=new URL('https://yandex.ru/maps/');u.searchParams.set('text',address);return u.href}
export function mapLinks(address,points={},mode='pedestrian'){
 if(!['pedestrian','auto','mt'].includes(mode))throw Error('Unknown route mode');
 const building=coordinates(points.buildingPoint),entrance=coordinates(points.entrancePoint),arrival=coordinates(points.arrivalPoint);
 const target=mode==='auto'?(arrival||building):mode==='mt'?(building||entrance):(entrance||building);
 if(!target)return {mode:'address_search',level:'address_only',label:'Найти адрес на карте',url:mapSearchUrl(address),viewUrl:mapSearchUrl(address),point:null};
 const level=mode==='auto'&&arrival?'arrival':mode!=='auto'&&entrance&&target===entrance?'entrance':'building';
 const view=new URL('https://yandex.ru/maps/');view.searchParams.set('ll',`${target.lon},${target.lat}`);view.searchParams.set('pt',`${target.lon},${target.lat}`);view.searchParams.set('z','17');
 const route=new URL('https://yandex.ru/maps/');route.searchParams.set('rtext',`~${target.lat},${target.lon}`);route.searchParams.set('rtt',mode);
 return {mode,level,label:'Построить маршрут',url:route.href,viewUrl:view.href,point:target};
}
export function channelDraft(channel,message){if(!channel.url)return null;const u=new URL(channel.url);if(channel.id==='whatsapp'||channel.id==='telegram')u.searchParams.set('text',message);return u.href}
export function sharePayload({name,address,phone,url}){return {title:`${name} — контакты`,text:`${name}\n${address}\n${phone}`,url}}
