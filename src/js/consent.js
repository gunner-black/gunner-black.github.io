/* Aviso de cookies com Google Consent Mode v2.
   - Por padrão, nada de medição é gravado (definido no <head> de cada página).
   - "Aceitar" libera analytics_storage; "Recusar" mantém tudo bloqueado.
   - A escolha fica em localStorage por 12 meses e pode ser alterada pelo
     botão "Alterar minha escolha" da página de Cookies. */
(function () {
  'use strict';

  var KEY = 'ks_consent';
  var MAX_AGE = 365 * 24 * 60 * 60 * 1000;
  var links = window.KS_LINKS || { cookies: 'cookies.html', privacidade: 'privacidade.html' };
  var banner = null;
  var lastFocus = null;

  function read() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(KEY));
      if (saved && (saved.v === 'granted' || saved.v === 'denied') && Date.now() - saved.t < MAX_AGE) {
        return saved.v;
      }
    } catch (e) { /* armazenamento indisponível */ }
    return null;
  }

  function write(value) {
    try { window.localStorage.setItem(KEY, JSON.stringify({ v: value, t: Date.now() })); } catch (e) { /* ignora */ }
  }

  function applyConsent(value) {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: value });
    }
  }

  function close(returnFocus) {
    if (!banner) { return; }
    var el = banner;
    banner = null;
    el.classList.remove('is-open');
    window.setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 400);
    if (returnFocus && lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }

  function choose(value) {
    write(value);
    applyConsent(value);
    close(true);
  }

  function open(focusFirst) {
    if (banner) { return; }
    lastFocus = document.activeElement;

    banner = document.createElement('div');
    banner.className = 'consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-labelledby', 'consent-title');
    banner.setAttribute('aria-describedby', 'consent-text');
    banner.innerHTML =
      '<h2 class="consent__title" id="consent-title">Cookies e métricas</h2>' +
      '<p class="consent__text" id="consent-text">Uso cookies do Google Analytics para entender como o site é visitado. ' +
      'Eles só são ativados se você aceitar. Veja a página de <a href="' + links.cookies + '">Cookies</a> ' +
      'e a <a href="' + links.privacidade + '">Política de Privacidade</a>.</p>' +
      '<div class="consent__actions">' +
      '<button type="button" class="btn btn--solid" data-consent="granted">Aceitar</button>' +
      '<button type="button" class="btn" data-consent="denied">Recusar</button>' +
      '</div>';

    banner.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-consent]');
      if (btn) { choose(btn.getAttribute('data-consent')); }
    });

    banner.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && read()) { close(true); }
    });

    document.body.appendChild(banner);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { banner.classList.add('is-open'); });
    });

    if (focusFirst) {
      var first = banner.querySelector('[data-consent="granted"]');
      if (first) { first.focus(); }
    }
  }

  /* Botão "Alterar minha escolha" (página de Cookies) */
  document.addEventListener('click', function (event) {
    if (event.target.closest && event.target.closest('[data-cookie-settings]')) {
      open(true);
    }
  });

  /* Primeira visita (ou escolha expirada): mostra o aviso logo após a carga */
  var current = read();
  if (current) {
    applyConsent(current);
  } else {
    window.setTimeout(function () { open(false); }, 700);
  }
})();
