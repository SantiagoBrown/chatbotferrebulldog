(function () {
  'use strict';

  // Nav toggle (mobile)
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Chat demo
  const body = document.getElementById('chat-body');
  const opts = document.querySelectorAll('.chat-opt');
  let state = 'welcome';

  function addMsg(text, who) {
    if (!body) return;
    const div = document.createElement('div');
    div.className = 'msg msg--' + (who === 'user' ? 'user' : 'bot');
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  }

  function resetChat() {
    if (!body) return;
    body.innerHTML = '';
    state = 'welcome';
    addMsg('¡Hola! Bienvenido a Ferretería y Pinturas Bulldog. ¿En qué te podemos ayudar hoy?', 'bot');
    addMsg('1. Cotizaciones y pedidos (B2B / al por mayor)\n2. Información de pinturas y ferretería\n3. Horarios y puntos de venta\n4. Hablar con un asesor', 'bot');
  }

  function handle(choice) {
    addMsg(choice, 'user');
    if (state === 'welcome') {
      if (choice === '1') {
        state = 'cotiz_name';
        addMsg('Con gusto te ayudamos con tu cotización. ¿Cuál es tu nombre o empresa?', 'bot');
      } else if (choice === '2') {
        state = 'info';
        addMsg('Tenemos líneas de ferretería y pinturas. ¿Te interesa alguna línea en particular? Un asesor te amplía detalles.', 'bot');
      } else if (choice === '3') {
        state = 'sedes';
        addMsg('Nuestros puntos de venta atienden en horario comercial. Indica tu ciudad/zona para darte la sede más cercana.', 'bot');
      } else if (choice === '4') {
        state = 'humano';
        addMsg('Te conecto con un asesor. Por favor deja tu nombre y número de contacto.', 'bot');
      } else {
        addMsg('Opción no válida. Elige 1, 2, 3 o 4.', 'bot');
      }
      return;
    }
    if (state === 'cotiz_name') {
      state = 'cotiz_prod';
      addMsg('¿Qué productos o línea necesitas (por ejemplo, pinturas, herramientas, insumos de ferretería) y cantidades aproximadas?', 'bot');
      return;
    }
    if (state === 'cotiz_prod') {
      state = 'cotiz_zona';
      addMsg('¿En qué ciudad/zona o punto de venta estás?', 'bot');
      return;
    }
    if (state === 'cotiz_zona') {
      state = 'done';
      addMsg('¡Listo! Ya registramos tu solicitud. Un asesor te contactará en nuestro horario de atención con los detalles.', 'bot');
      return;
    }
    // generic follow-up
    addMsg('Gracias. Un asesor retomará tu caso. Escribe "reset" o usa Reiniciar para volver al menú.', 'bot');
  }

  opts.forEach(btn => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.msg;
      if (m === 'reset') { resetChat(); return; }
      handle(m);
    });
  });

  // Allow typing 1-4 via keyboard? optional: none

  // Animated counters
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 30));
    const t = setInterval(() => {
      cur = Math.min(target, cur + step);
      el.textContent = cur;
      if (cur >= target) clearInterval(t);
    }, 40);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { animateCounter(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => io.observe(c));
  } else {
    counters.forEach(animateCounter);
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.section, .card, .panel, .timeline__item, .chat-demo');
  reveals.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io2.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => io2.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // Init chat
  resetChat();
})();
