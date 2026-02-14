(function () {
  'use strict';

  const envelope = document.getElementById('envelope');
  const letterContainer = document.querySelector('.letter-container');
  const cardIcon = document.querySelector('.card-icon');
  const tapHint = document.querySelector('.tap-hint');
  const titleSpans = document.querySelectorAll('.letter-content h1 span');
  const letterContent = document.querySelector('.letter-content');

  let startTime = null;

  /* Partículas de fondo: tonos neutros (grises, beige, sin rosa/rojo), más visibles */
  var particleColors = [
    'rgba(100, 102, 108, 0.7)',
    'rgba(130, 128, 125, 0.68)',
    'rgba(145, 148, 155, 0.65)',
    'rgba(165, 162, 158, 0.7)',
    'rgba(115, 118, 125, 0.65)',
    'rgba(180, 178, 175, 0.65)',
    'rgba(88, 90, 96, 0.6)'
  ];

  function createParticles() {
    var container = document.getElementById('particles-bg');
    if (!container) return [];
    var list = [];
    var count = 36;
    for (var i = 0; i < count; i++) {
      var el = document.createElement('div');
      el.className = 'particle';
      var size = 16 + Math.random() * 32;
      var x = Math.random() * 100;
      var y = Math.random() * 100;
      var speed = 0.4 + Math.random() * 0.8;
      var amplitude = 25 + Math.random() * 45;
      var phase = Math.random() * Math.PI * 2;
      var driftX = (Math.random() - 0.5) * 28;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.left = x + '%';
      el.style.top = y + '%';
      el.style.background = particleColors[Math.floor(Math.random() * particleColors.length)];
      container.appendChild(el);
      list.push({
        el: el,
        baseX: x,
        baseY: y,
        speed: speed,
        amplitude: amplitude,
        phase: phase,
        driftX: driftX,
        driftSpeed: 0.2 + Math.random() * 0.3
      });
    }
    return list;
  }

  var particles = createParticles();

  function updateParticles(t) {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var dy = Math.sin(t * p.speed + p.phase) * p.amplitude;
      var dx = Math.sin(t * p.driftSpeed + p.phase * 0.7) * p.driftX;
      p.el.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
    }
  }

  function runAnimations(time) {
    if (!startTime) startTime = time;
    const t = (time - startTime) / 1000;
    const isFlipped = envelope.classList.contains('flipped');

    updateParticles(t);

    if (letterContainer && !isFlipped) {
      var y = Math.sin(t * 1.5) * 12;
      letterContainer.style.transform = 'translateY(' + y + 'px)';
    }

    if (cardIcon && !isFlipped) {
      var cycle = t * Math.PI;
      var iconY = Math.sin(cycle) * -6;
      var rot = Math.sin(cycle * 0.5) * 8;
      cardIcon.style.transform = 'translateY(' + iconY + 'px) rotate(' + rot + 'deg)';
    }

    if (tapHint && !isFlipped) {
      var opacity = 0.5 + 0.5 * Math.sin(t * Math.PI);
      tapHint.style.opacity = String(Math.max(0.4, opacity));
    }

    if (envelope.classList.contains('envelope-open') && titleSpans.length) {
      titleSpans.forEach(function (span, i) {
        var delay = i * 0.15;
        var spanRot = Math.sin((t + delay) * Math.PI) * 3;
        span.style.transform = 'rotate(' + spanRot + 'deg)';
      });
    }

    requestAnimationFrame(runAnimations);
  }

  requestAnimationFrame(runAnimations);

  envelope.addEventListener('click', function () {
    if (this.classList.contains('flipped')) return;
    this.classList.remove('envelope-closed');
    this.classList.add('envelope-open', 'flipped');
    if (letterContainer) letterContainer.style.transform = '';
    if (cardIcon) cardIcon.style.transform = '';
    if (tapHint) tapHint.style.opacity = '1';
    requestAnimationFrame(function () {
      if (letterContent) letterContent.classList.add('visible');
    });
  });
})();
