/* Arte decorativa em matriz de pontos: um "espectro" vertical gerado
   proceduralmente (determinístico), desenhado uma única vez no canvas. */
(function () {
  'use strict';

  var canvas = document.getElementById('spectrum-art');
  if (!canvas || !canvas.getContext) { return; }
  var ctx = canvas.getContext('2d');
  var ink = '31,33,34';
  var step = 3;
  var bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gauss(x, mu, sigma) {
    var d = (x - mu) / sigma;
    return Math.exp(-0.5 * d * d);
  }

  function draw() {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width));
    var h = Math.max(1, Math.round(rect.height));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var rand = rng(20261206);
    var cols = Math.floor(w / step);
    var rows = Math.floor(h / step);
    var cx = 0.62;                         /* eixo principal (fração da largura) */

    /* fator aleatório por linha: gera as estrias horizontais */
    var rowNoise = [];
    var r;
    for (r = 0; r < rows; r++) { rowNoise.push(0.25 + rand() * 0.75); }

    /* linhas horizontais de varredura */
    var streaks = [
      { y: 0.47, len: 0.42, a: 0.9 },
      { y: 0.60, len: 0.34, a: 0.45 },
      { y: 0.75, len: 0.30, a: 0.3 },
      { y: 0.52, len: 0.20, a: 0.5 }
    ];

    for (r = 0; r < rows; r++) {
      var y = r / rows;
      for (var c = 0; c < cols; c++) {
        var x = c / cols;
        var v = 0;

        /* haste vertical fina, que desvanece nas pontas */
        var rod = gauss(x, cx, 0.005) * (0.4 + 0.5 * gauss(y, 0.5, 0.3));
        rod *= Math.min(1, y * 7) * Math.min(1, (1 - y) * 7);
        v += rod;

        /* massa principal: duas colunas largas com estrias */
        var mass = gauss(y, 0.46, 0.15) * (
          1.1 * gauss(x, cx - 0.1, 0.06) +
          0.7 * gauss(x, cx + 0.02, 0.05) +
          0.3 * gauss(x, cx - 0.2, 0.04)
        );
        v += mass * rowNoise[r];

        /* cauda inferior mais difusa */
        v += 0.35 * gauss(y, 0.7, 0.1) * gauss(x, cx - 0.16, 0.035) * rowNoise[r];

        /* picos horizontais */
        for (var s = 0; s < streaks.length; s++) {
          var st = streaks[s];
          var along = Math.max(0, 1 - Math.abs(x - (cx + 0.06)) / st.len);
          v += st.a * gauss(y, st.y, 0.0035) * along * along;
        }

        /* pontos soltos */
        if (rand() < 0.0009) { v += 0.5; }

        if (v <= 0.04) { continue; }
        var th = (bayer[(r % 4) * 4 + (c % 4)] + 0.5) / 16;
        if (v < th * 0.75) { continue; }

        var radius = Math.min(step * 0.5, 0.3 + v * 0.85);
        ctx.fillStyle = 'rgba(' + ink + ',' + Math.min(0.85, 0.25 + v * 0.7).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(c * step + step / 2, r * step + step / 2, radius, 0, 6.2832);
        ctx.fill();
      }
    }
  }

  draw();

  var timer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(timer);
    timer = window.setTimeout(draw, 150);
  });
})();
