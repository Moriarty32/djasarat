// Demo only: inputs stay in the current DOM. No transport, persistence or lead event.
export function validPhone(value){
 const text=value.trim();
 if(!/^[+\d\s()\-]+$/.test(text))return false;
 const digits=text.replace(/\D/g,'');
 return /^[78]\d{10}$/.test(digits)&&!/^([78])(\d)\2{9}$/.test(digits);
}
export function resetLegalForm(dialog){
 const form=dialog?.querySelector('[data-demo-booking-form]');if(!form)return;
 form.reset();
 form.querySelector('[data-consent]').checked=false;
 form.querySelector('[type=submit]').disabled=true;
 form.querySelector('[data-form-status]').textContent='';
 form.querySelector('[data-phone-error]').textContent='';
 const phone=form.querySelector('[data-phone]');phone.setCustomValidity('');phone.removeAttribute('aria-invalid');
 const details=form.querySelector('details');if(details)details.open=false;
}
export function initLegalForms(root=document){
 for(const form of root.querySelectorAll('[data-demo-booking-form]')){
  if(form.dataset.ready)return;
  form.dataset.ready='true';
  const consent=form.querySelector('[data-consent]'),submit=form.querySelector('[type=submit]'),phone=form.querySelector('[data-phone]'),status=form.querySelector('[data-form-status]'),error=form.querySelector('[data-phone-error]');
  consent.checked=false;submit.disabled=true;
  const consentState=()=>{submit.disabled=!consent.checked;status.textContent=''};
  consent.addEventListener('change',consentState);
  phone.addEventListener('input',()=>{phone.setCustomValidity('');phone.removeAttribute('aria-invalid');error.textContent='';status.textContent=''});
  const checkPhone=()=>{
   const valid=validPhone(phone.value);
   const message=valid?'':'Укажите российский номер: +7 и ещё 10 цифр.';
   phone.setCustomValidity(message);phone.setAttribute('aria-invalid',String(!valid));error.textContent=message;
   return valid;
  };
  phone.addEventListener('blur',()=>{
   if(!phone.value.trim())return;
   // Format on blur; show errors on submit so a new error cannot move the consent target during a tap.
   if(validPhone(phone.value)){
    const digits=phone.value.replace(/\D/g,'');phone.value=`+7 (${digits.slice(1,4)}) ${digits.slice(4,7)}-${digits.slice(7,9)}-${digits.slice(9)}`;
   }
  });
  // Capture before the browser's dialog-method fallback; even synthetic submits cannot send.
  form.addEventListener('submit',event=>{
   event.preventDefault();
   if(!consent.checked){submit.disabled=true;status.textContent='Поставьте отметку согласия перед проверкой формы.';consent.focus();return}
   if(!checkPhone()||!form.reportValidity()){phone.focus();return}
   status.textContent='Форма заполнена верно. Это демонстрация: заявка не отправлена. Для записи позвоните Джасарату или напишите ему напрямую.';
  });
  form.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.target.tagName==='INPUT'&&!consent.checked){event.preventDefault();status.textContent='Сначала ознакомьтесь с согласием и поставьте отметку.';consent.focus()}});
  form.addEventListener('reset',()=>{submit.disabled=true;status.textContent='';error.textContent='';phone.setCustomValidity('');phone.removeAttribute('aria-invalid')});
  form.closest('dialog')?.addEventListener('close',()=>resetLegalForm(form.closest('dialog')));
 }
}
