(function () {
  var intro = document.getElementById('intro');
  var envelope = document.getElementById('envelope');
  if (!intro || !envelope) return;

  var body = document.body;

  envelope.addEventListener('click', function () {
    intro.classList.add('is-leaving');
    setTimeout(function () {
      intro.parentNode.removeChild(intro);
      body.classList.remove('is-locked');
    }, 900);
  });
})();
