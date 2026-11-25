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
})();
