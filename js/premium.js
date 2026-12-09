// Premium touches: a gentle 3D tilt of the envelope and light that moves
// over the card with the pointer (or the phone's motion).
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  var envTilt = document.querySelector('.env-tilt');
  var card = document.querySelector('.card--invite');
  var fine = window.matchMedia('(pointer: fine)').matches;
  var target = { x: 0, y: 0 };
  var gotGyro = false;

  function apply() {
    var opened = !document.body.classList.contains('is-locked');
    var el = opened ? card : envTilt;
    if (!el) return;
    if (!opened) {
      el.style.setProperty('--ry', (target.x * 8).toFixed(2) + 'deg');
      el.style.setProperty('--rx', (-target.y * 8).toFixed(2) + 'deg');
    } else {
      // the card itself stays flat (so its text stays sharp); only the light moves
      el.style.setProperty('--gx', (50 + target.x * 40).toFixed(1) + '%');
      el.style.setProperty('--gy', (30 + target.y * 40).toFixed(1) + '%');
    }
  }

  if (fine) {
    window.addEventListener('pointermove', function (e) {
      target.x = (e.clientX / window.innerWidth - .5) * 2;
      target.y = (e.clientY / window.innerHeight - .5) * 2;
      apply();
    });
  }

  window.addEventListener('deviceorientation', function (e) {
    if (e.gamma == null) return;
    gotGyro = true;
    target.x = Math.max(-1, Math.min(1, e.gamma / 25));
    target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 25));
    apply();
  });

  // on touch screens without motion data, let the light drift very slowly
  if (!fine) {
    var start = performance.now();
    setInterval(function () {
      if (gotGyro || document.hidden) return;
      var s = (performance.now() - start) / 1000;
      target.x = Math.sin(s * .5) * .35;
      target.y = Math.cos(s * .4) * .25;
      apply();
    }, 1000);
  }
})();
