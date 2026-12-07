(function () {
  'use strict';

  var root = document.documentElement;
  var started = false;

  function start() {
    if (started) { return; }
    started = true;
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        root.classList.add('is-ready');
      });
    });
  }

  /* Inicia a entrada assim que a Inter estiver pronta (evita salto de fonte);
     o temporizador garante que o conteúdo apareça mesmo se a fonte falhar. */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
  }
  window.setTimeout(start, 1200);

  /* Revela elementos [data-inview] quando entram na viewport (uma única vez). */
  var items = document.querySelectorAll('[data-inview]');
  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < items.length; i++) { items[i].classList.add('is-in'); }
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  for (var k = 0; k < items.length; k++) { io.observe(items[k]); }
})();
