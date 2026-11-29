const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.16 });
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

const tabs = document.querySelectorAll('.work-tabs button');
const cards = document.querySelectorAll('.work-card');
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((item) => item.classList.toggle('active', item === tab));
  const filter = tab.dataset.filter;
  cards.forEach((card) => { card.hidden = filter !== 'all' && !card.dataset.category.includes(filter); });
}));

const gallery = document.querySelector('#gallery');
document.querySelector('.gallery-prev')?.addEventListener('click', () => gallery.scrollBy({ left: -300, behavior: 'smooth' }));
document.querySelector('.gallery-next')?.addEventListener('click', () => gallery.scrollBy({ left: 300, behavior: 'smooth' }));

const modal = document.querySelector('#booking-modal');
document.querySelectorAll('.booking-trigger').forEach((button) => button.addEventListener('click', () => modal.showModal()));
document.querySelector('.modal-close')?.addEventListener('click', () => modal.close());
modal?.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });
document.querySelector('#booking-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.hidden = true;
  document.querySelector('.form-success').hidden = false;
});
