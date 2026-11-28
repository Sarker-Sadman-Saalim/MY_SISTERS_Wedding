(function () {
  var targets = [].slice.call(document.querySelectorAll('.card, .card__inner > *'));

  function reveal() {
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        if (!el.classList.contains('card')) {
          el.style.transitionDelay = (n++ * 0.14) + 's';
        }
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    targets.forEach(function (el) { io.observe(el); });
  }

  // wait for the envelope to open before animating the card in
  if (document.body.classList.contains('is-locked')) {
    document.addEventListener('invite:open', reveal, { once: true });
  } else {
    reveal();
  }

  // countdown to 02 January 2027, 1:00 pm Dhaka time
  var countdown = document.getElementById('countdown');
  if (countdown) {
    var weddingAt = Date.parse('2027-01-02T13:00:00+06:00');
    var units = {};
    [].forEach.call(countdown.querySelectorAll('[data-unit]'), function (el) {
      units[el.getAttribute('data-unit')] = el;
    });

    var pad = function (n) { return n < 10 ? '0' + n : String(n); };

    var tick = function () {
      var left = weddingAt - Date.now();
      if (left <= 0) {
        countdown.innerHTML = '<p class="countdown__done">Alhamdulillah, the blessed day is here.</p>';
        return;
      }
      var s = Math.floor(left / 1000);
      units.days.textContent = Math.floor(s / 86400);
      units.hours.textContent = pad(Math.floor((s % 86400) / 3600));
      units.minutes.textContent = pad(Math.floor((s % 3600) / 60));
      units.seconds.textContent = pad(s % 60);
      setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    tick();
  }
})();
