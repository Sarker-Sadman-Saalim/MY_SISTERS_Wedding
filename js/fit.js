// Keep the whole card on one screen: shrink it until it fits the window.
// zoom is used rather than a scale transform because zoom lays the text out
// again at the final size, so it stays sharp instead of being resampled.
(function () {
  var card = document.querySelector('.card--invite');
  if (!card) return;
  var useZoom = window.CSS && CSS.supports && CSS.supports('zoom', '1');

  function fit() {
    if (useZoom) card.style.zoom = '';
    else card.style.scale = '';
    var gap = Math.min(24, window.innerWidth * 0.04);   // breathing room around the card
    var h = card.offsetHeight;                          // natural size
    var w = card.offsetWidth;
    if (!h || !w) return;
    var f = Math.min(1, (window.innerHeight - gap * 2) / h, (window.innerWidth - gap * 2) / w);
    f = Math.floor(f * 1000) / 1000;
    if (useZoom) card.style.zoom = f;
    else card.style.scale = f;
  }

  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
