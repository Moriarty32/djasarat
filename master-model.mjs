export const masterPreferences=Object.freeze([
 {id:'keep-length',label:'Сохранить длину',description:'Хочу убрать только то, что мешает форме.',phrase:'Для меня важно сохранить длину.'},
 {id:'refresh',label:'Обновить привычное',description:'Нужна знакомая стрижка или оформление бороды.',phrase:'Хочу обновить привычную форму.'},
 {id:'new-look',label:'Попробовать новый образ',description:'Хочу обсудить заметные изменения.',phrase:'Хочу обсудить новый образ.'},
 {id:'advice',label:'Пока не определился',description:'Нужна помощь с выбором направления.',phrase:'Пока не определился с формой, хочу обсудить варианты.'}
]);
export function masterMessage({serviceName='',preference='',fromPreferences=false}={}){
 const selected=masterPreferences.find(p=>p.id===preference);
 if(fromPreferences)return `Здравствуйте, Джасарат! Хочу обсудить стрижку или оформление бороды.${selected?' '+selected.phrase:''} Подскажите, пожалуйста, условия и ближайшее удобное время.`;
 if(serviceName)return `Здравствуйте, Джасарат! Хочу обсудить услугу «${serviceName}». Подскажите, пожалуйста, стоимость, сколько времени выделить и когда можно прийти.`;
 return 'Здравствуйте, Джасарат! Хочу записаться к вам. Подскажите, пожалуйста, стоимость выбранной услуги, сколько времени выделить и когда можно прийти.';
}
