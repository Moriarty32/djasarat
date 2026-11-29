/* Crown Barber — interactions */
(() => {
  const header = document.querySelector('#header');
  const nav = document.querySelector('#nav');
  const burger = document.querySelector('.burger');
  const modal = document.querySelector('#booking-modal');
  const form = document.querySelector('#booking-form');
  const success = document.querySelector('.modal__success');

  /* ---------- header state ---------- */
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const setMenu = (open) => {
    if (!nav || !burger) return;
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    document.body.classList.toggle('is-locked', open);
  };

  burger?.addEventListener('click', () => {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 820) setMenu(false);
  });

  /* ---------- scroll reveal ---------- */
  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -6% 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- works filter ---------- */
  const tabs = Array.from(document.querySelectorAll('.works__tabs button'));
  const works = Array.from(document.querySelectorAll('.work'));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      const filter = tab.dataset.filter;
      works.forEach((card) => {
        const show = filter === 'all' || card.dataset.category.includes(filter);
        card.hidden = !show;
      });
    });
  });

  /* ---------- booking modal ---------- */
  const openBooking = () => {
    if (!modal) return;
    if (form) {
      form.hidden = false;
      form.reset();
    }
    if (success) success.hidden = true;
    modal.showModal();
    const firstField = modal.querySelector('input');
    if (firstField) window.setTimeout(() => firstField.focus({ preventScroll: true }), 60);
  };

  document.querySelectorAll('.booking-trigger').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      setMenu(false);
      openBooking();
    });
  });

  modal?.querySelector('.modal__close')?.addEventListener('click', () => modal.close());
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
  modal?.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.hidden = true;
    if (success) success.hidden = false;
  });

  /* ---------- footer year ---------- */
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
