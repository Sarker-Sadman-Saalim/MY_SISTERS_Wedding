(function () {
  var intro = document.getElementById('intro');
  var envelope = document.getElementById('envelope');
  if (!intro || !envelope) return;

  var body = document.body;
  var params = new URLSearchParams(window.location.search);
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pace = reduced ? 0.15 : 1;
  var started = false;

  function after(ms, fn) {
    setTimeout(fn, ms * pace);
  }

  function announce() {
    document.dispatchEvent(new CustomEvent('invite:open'));
  }

  function finish() {
    if (intro.parentNode) intro.parentNode.removeChild(intro);
    body.classList.remove('is-locked');
    window.scrollTo(0, 0);
  }

  function open() {
    if (started) return;
    started = true;

    intro.classList.add('is-flipping');                                    // front turns away
    after(450, function () { intro.classList.add('is-turned'); });        // back of the envelope
    after(1100, function () { intro.classList.add('is-open'); });         // lace flap lifts
    after(2050, function () { intro.classList.add('is-pulled'); });       // card slides out
    after(3350, function () { intro.classList.add('is-leaving'); });   // envelope fades away
    after(3800, function () {                                            // then the card arrives
      body.classList.add('is-revealed');
      announce();
    });
    after(4500, finish);
  }

  envelope.addEventListener('click', open);
  envelope.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      open();
    }
  });

  // ?open skips straight to the card, ?autoplay opens it by itself
  if (params.has('open')) {
    finish();
  } else if (params.has('autoplay')) {
    after(600, open);
  }
})();
