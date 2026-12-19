(() => {
  'use strict';

  // ---- WhatsApp ----
  // Sin número por ahora. Para activarlo, escribir acá solo dígitos con código de país.
  const WHATSAPP_NUMBER = '';
  const MENSAJES = {
    general: 'Hola, llegué desde la web de Raíz Presente y quiero consultar por sesiones individuales de coaching.',
    vocacional: 'Hola, llegué desde la web de Raíz Presente y quiero consultar por un proceso de coaching vocacional. Estoy buscando mayor claridad sobre mis estudios, intereses o próximos pasos.',
    ocupacional: 'Hola, llegué desde la web de Raíz Presente y quiero consultar por un proceso de coaching ocupacional. Estoy pensando en mi trabajo, rumbo profesional o una posible transición laboral.',
    ontologico: 'Hola, llegué desde la web de Raíz Presente y quiero consultar por sesiones individuales de coaching ontológico. Estoy atravesando una situación personal que me gustaría trabajar.'
  };
  const aviso = document.getElementById('aviso');
  let avisoTimer;
  document.querySelectorAll('[data-wa]').forEach((link) => {
    if (WHATSAPP_NUMBER) {
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MENSAJES[link.dataset.wa])}`;
      link.target = '_blank';
      link.rel = 'noopener';
      return;
    }
    link.addEventListener('click', (e) => {
      e.preventDefault();
      aviso.textContent = 'El WhatsApp todavía no está disponible. Muy pronto vas a poder escribir desde acá.';
      aviso.classList.add('is-visible');
      clearTimeout(avisoTimer);
      avisoTimer = setTimeout(() => aviso.classList.remove('is-visible'), 4500);
    });
  });

  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Carrusel de testimonios ----
  const carrusel = document.querySelector('[data-carousel]');
  if (carrusel) {
    const pista = carrusel.querySelector('.quotes');
    const puntos = carrusel.querySelector('.carousel__dots');
    const botones = carrusel.querySelectorAll('[data-dir]');
    const paso = () => pista.clientWidth + parseFloat(getComputedStyle(pista).columnGap || 0);
    const paginas = () => Math.max(1, Math.round((pista.scrollWidth - pista.clientWidth) / paso()) + 1);
    const actual = () => Math.round(pista.scrollLeft / paso());
    const irA = (i) => pista.scrollTo({ left: i * paso(), behavior: sinMovimiento.matches ? 'auto' : 'smooth' });

    const marcar = () => {
      const i = actual();
      [...puntos.children].forEach((p, n) => p.setAttribute('aria-current', String(n === i)));
      botones[0].disabled = i <= 0;
      botones[1].disabled = i >= paginas() - 1;
    };
    const armar = () => {
      puntos.replaceChildren(...Array.from({ length: paginas() }, (_, n) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'carousel__dot';
        b.setAttribute('aria-label', `Ver grupo ${n + 1} de testimonios`);
        b.addEventListener('click', () => irA(n));
        return b;
      }));
      marcar();
    };
    botones.forEach((b) => b.addEventListener('click', () => irA(actual() + Number(b.dataset.dir))));
    pista.addEventListener('scroll', marcar, { passive: true });
    window.addEventListener('resize', armar);
    armar();
  }

  // ---- Navegación: sombra al hacer scroll y menú mobile ----
  const nav = document.getElementById('nav');
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));

  // ---- Aparición suave al hacer scroll ----
  const items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !sinMovimiento.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }
})();
