// Keep the whole card on one screen, as wide as the screen allows.
// Every size on the card is a fraction of its width (--cw), so its shape is
// the same everywhere: we measure that shape once, then pick the largest
// width whose height still fits. No zoom or scale transform is used, so the
// text is drawn sharp and every browser (Safari, Chrome, Firefox, Samsung,
// in-app browsers like Messenger/Facebook/Instagram) lays it out the same.
(function () {
  var card = document.querySelector('.card--invite');
  if (!card) return;

  function viewport() {
    var vv = window.visualViewport;
    return {
      w: document.documentElement.clientWidth || window.innerWidth,
      h: Math.min(window.innerHeight, vv ? vv.height : Infinity) || document.documentElement.clientHeight
    };
  }

  function fit() {
    var v = viewport();
    var gap = Math.max(10, Math.min(24, Math.min(v.w, v.h) * .03));   // breathing room
    var maxW = Math.min(v.w - gap * 2, 640);
    var maxH = v.h - gap * 2;

    // measure the card's shape at a known width
    card.style.setProperty('--cw', '600px');
    var ratio = card.offsetHeight / card.offsetWidth;
    if (!ratio) return;

    var cw = Math.min(maxW, maxH / ratio);
    card.style.setProperty('--cw', Math.floor(cw) + 'px');

    // rounding of text can change the height by a pixel or two; nudge if needed
    var h = card.offsetHeight;
    if (h > maxH) card.style.setProperty('--cw', Math.floor(cw * maxH / h) + 'px');
  }

  var queued = false;
  function refit() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; fit(); });
  }

  fit();
  window.addEventListener('resize', refit);
  window.addEventListener('orientationchange', function () { setTimeout(fit, 250); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', refit);
  window.addEventListener('load', fit);
  window.addEventListener('pageshow', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
