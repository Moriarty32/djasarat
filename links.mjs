export function contactUrl(channel, phone, message = '') {
  if (!/^\+[1-9]\d{7,14}$/.test(phone)) throw new Error('Invalid E.164 phone');
  const digits = phone.slice(1);
  if (channel === 'phone') return `tel:${phone}`;
  if (channel === 'whatsapp') return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  if (channel === 'telegram') return `https://t.me/+${digits}?text=${encodeURIComponent(message)}`;
  throw new Error('Unsupported contact channel');
}
export function mapUrl(address, map = { verification: 'address_only' }, mode = 'pedestrian') {
  if (map.verification !== 'entrance_verified' || !Number.isFinite(map.lat) || !Number.isFinite(map.lon)) {
    return `https://yandex.ru/maps/?text=${encodeURIComponent(address)}`;
  }
  if (!['pedestrian', 'auto', 'mt'].includes(mode)) throw new Error('Invalid route mode');
  return `https://yandex.ru/maps/?rtext=~${map.lat},${map.lon}&rtt=${mode}`;
}
export function priceText(evidence, mode) {
  if (!evidence || !['owner_confirmed', 'verified_external'].includes(evidence.status) || !Number.isFinite(evidence.value) || evidence.value <= 0) return 'Стоимость уточним при записи';
  return `${mode === 'from' ? 'от ' : ''}${new Intl.NumberFormat('ru-RU').format(evidence.value)} ₽`;
}
export function durationText(evidence) {
  if (!evidence || !['owner_confirmed', 'verified_external'].includes(evidence.status)) return 'Время согласуем заранее';
  const { min, max } = evidence.value || {};
  if (!(min > 0 && max >= min)) return 'Время согласуем заранее';
  return `${min === max ? min : `${min}–${max}`} минут`;
}
export function bookingMessage(service, style) {
  if (style) return `Здравствуйте, Джасарат! Хочу обсудить похожую стрижку: «${style}». Подскажите, пожалуйста, подойдёт ли мне такой вариант и когда можно записаться.`;
  if (service) return `Здравствуйте, Джасарат! Интересует услуга «${service}». Подскажите свободное время и стоимость.`;
  return 'Здравствуйте, Джасарат! Хочу записаться. Подскажите, пожалуйста, ближайшее свободное время.';
}
