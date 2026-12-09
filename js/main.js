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

    var shown = {};
    var timer = null;

    // only touch the DOM when a number actually changes
    var set = function (unit, value) {
      if (shown[unit] !== value) {
        shown[unit] = value;
        units[unit].textContent = value;
        // replay the little drop-in animation on the digit that changed
        units[unit].classList.remove('tick');
        void units[unit].offsetWidth;
        units[unit].classList.add('tick');
      }
    };

    // always worked out from the real clock, so a late or throttled
    // tick can never leave the numbers behind
    var tick = function () {
      var left = weddingAt - Date.now();
      if (left <= 0) {
        clearInterval(timer);
        countdown.innerHTML = '<p class="countdown__done">Alhamdulillah, the blessed day is here.</p>';
        return;
      }
      var s = Math.floor(left / 1000);
      set('days', String(Math.floor(s / 86400)));
      set('hours', pad(Math.floor((s % 86400) / 3600)));
      set('minutes', pad(Math.floor((s % 3600) / 60)));
      set('seconds', pad(s % 60));
    };

    tick();
    timer = setInterval(tick, 200);
    // catch up straight away when the phone wakes or the tab comes back
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) tick();
    });
    window.addEventListener('pageshow', tick);
    window.addEventListener('focus', tick);
  }
})();
