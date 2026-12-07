/* Eventos de medição para o Google Analytics 4 (gtag.js).
   O GA4 já coleta origem de tráfego, páginas, rolagem e cliques de saída;
   aqui registramos, além disso, QUAL link/botão foi clicado e QUAIS seções
   foram realmente vistas. Se o GA não carregar (bloqueador, offline), nada quebra. */
(function () {
  'use strict';

  function track(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  }

  function sectionOf(el) {
    var host = el.closest('section[id], footer, aside, main');
    if (!host) { return 'pagina'; }
    var inner = el.closest('section[id]');
    return (inner && inner.id) || host.id || host.tagName.toLowerCase();
  }

  /* 1) Cliques em links e botões, com texto, destino e seção */
  document.addEventListener('click', function (event) {
    var el = event.target.closest ? event.target.closest('a, button') : null;
    if (!el || el.closest('.consent')) { return; }

    var href = el.getAttribute('href') || '';
    var label = (el.textContent || '').replace(/\s+/g, ' ').trim();
    var domain = '';
    try { domain = new URL(el.href, window.location.href).hostname; } catch (e) { /* href inválido */ }

    track('link_click', {
      link_text: label.slice(0, 100),
      link_url: href.slice(0, 200),
      link_domain: domain,
      outbound: domain !== '' && domain !== window.location.hostname,
      section: sectionOf(el)
    });
  }, { passive: true });

  /* 2) Seções vistas (uma vez por visita) */
  if (!('IntersectionObserver' in window)) { return; }

  var seen = Object.create(null);
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var id = entry.target.id;
      if (entry.isIntersecting && !seen[id]) {
        seen[id] = true;
        track('section_view', { section: id });
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  ['hero', 'apresentacao', 'trajetoria', 'tecnologias', 'projetos', 'contato'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { io.observe(el); }
  });
})();
