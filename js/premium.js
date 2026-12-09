// Premium touches: drifting gold dust, a burst of sparkle when the envelope
// opens, a warm flash as the card comes out, and a gentle 3D tilt.
(function () {
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  var canvas = document.getElementById('goldDust');
  var bloom = document.getElementById('bloom');
  var intro = document.getElementById('intro');
  var envTilt = document.querySelector('.env-tilt');
  var card = document.querySelector('.card--invite');

  /* ---------- gold dust ---------- */
  var ctx = canvas && canvas.getContext('2d');
  var dust = [];
  var sparks = [];
  var W = 0, H = 0, dpr = 1;
  var colours = ['255,226,160', '243,214,144', '217,184,116', '255,244,214'];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function mote(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: Math.random() * 1.5 + .4,
      vy: -(Math.random() * .25 + .08),
      vx: (Math.random() - .5) * .12,
      sway: Math.random() * Math.PI * 2,
      tw: Math.random() * Math.PI * 2,
      c: colours[(Math.random() * colours.length) | 0]
    };
  }

  function burst(x, y, n) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = Math.random() * 4.2 + 1.2;
      sparks.push({
        x: x, y: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.4,
        r: Math.random() * 1.8 + .6,
        life: 1,
        decay: Math.random() * .012 + .009,
        c: colours[(Math.random() * colours.length) | 0]
      });
    }
  }

  /* festive confetti: gold, cream and maroon petals that flutter down */
  var petals = [];
  var petalColours = ['#d9b874', '#f3d690', '#b8873a', '#f5eedb', '#efe4c8', '#8a1f2b', '#e8cd8e'];

  function petal(x, y, vx, vy) {
    return {
      x: x, y: y, vx: vx, vy: vy,
      w: Math.random() * 6 + 5,
      h: Math.random() * 9 + 7,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - .5) * .14,
      flip: Math.random() * Math.PI * 2,
      vf: Math.random() * .12 + .05,
      sway: Math.random() * Math.PI * 2,
      c: petalColours[(Math.random() * petalColours.length) | 0],
      round: Math.random() < .55
    };
  }

  function celebrate() {
    celebrated = true;
    var n = W < 600 ? 60 : 95;
    // two elegant sprays from the lower corners
    for (var i = 0; i < n; i++) {
      var left = i % 2 === 0;
      var ang = (left ? -60 : -120) * Math.PI / 180 + (Math.random() - .5) * .7;
      var sp = (Math.random() * 7 + 9) * Math.min(1, H / 800 + .25);
      petals.push(petal(left ? -10 : W + 10, H * .9, Math.cos(ang) * sp, Math.sin(ang) * sp));
    }
    // then a soft shower from above
    var rain = W < 600 ? 45 : 80;
    for (var k = 0; k < rain; k++) {
      petals.push(petal(Math.random() * W, -20 - Math.random() * H * .8, (Math.random() - .5) * .6, Math.random() * 1 + .8));
    }
  }

  function drawPetals() {
    for (var i = petals.length - 1; i >= 0; i--) {
      var p = petals[i];
      p.vx *= .985;
      p.vy = p.vy * .985 + .06;
      if (p.vy > 2.1) p.vy = 2.1;           // drift down slowly, like paper
      p.sway += .03;
      p.x += p.vx + Math.sin(p.sway) * .6;
      p.y += p.vy;
      p.rot += p.vr;
      p.flip += p.vf;
      if (p.y > H + 30) { petals.splice(i, 1); continue; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.cos(p.flip));       // the flutter as it turns over
      ctx.fillStyle = p.c;
      ctx.globalAlpha = .92;
      ctx.beginPath();
      if (p.round) ctx.ellipse(0, 0, p.w / 2, p.h / 2, 0, 0, Math.PI * 2);
      else ctx.rect(-p.w / 2, -p.h / 3, p.w, p.h * .66);
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function dot(x, y, r, c, a) {
    // soft glowing speck
    var g = ctx.createRadialGradient(x, y, 0, x, y, r * 4);
    g.addColorStop(0, 'rgba(' + c + ',' + a + ')');
    g.addColorStop(.35, 'rgba(' + c + ',' + a * .45 + ')');
    g.addColorStop(1, 'rgba(' + c + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  var t = 0;
  var celebrated = false, behind = false;
  function frame() {
    t += 1;
    ctx.clearRect(0, 0, W, H);

    for (var i = 0; i < dust.length; i++) {
      var p = dust[i];
      p.sway += .012;
      p.tw += .04;
      p.x += p.vx + Math.sin(p.sway) * .15;
      p.y += p.vy;
      if (p.y < -10 || p.x < -10 || p.x > W + 10) dust[i] = mote(false);
      dot(p.x, p.y, p.r, p.c, .35 + Math.sin(p.tw) * .3);
    }

    for (var j = sparks.length - 1; j >= 0; j--) {
      var s = sparks[j];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= .97;
      s.vy = s.vy * .97 + .035;
      s.life -= s.decay;
      if (s.life <= 0) { sparks.splice(j, 1); continue; }
      dot(s.x, s.y, s.r, s.c, s.life);
    }

    if (petals.length) drawPetals();
    // once the confetti has settled, let the dust drift behind the card
    // so no speck ever sits on top of the text
    else if (celebrated && !behind) { behind = true; canvas.style.zIndex = '0'; }

    if (!document.hidden) requestAnimationFrame(frame);
  }

  if (ctx) {
    resize();
    var count = Math.round(Math.min(55, Math.max(24, (W * H) / 26000)));
    for (var k = 0; k < count; k++) dust.push(mote(true));
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) requestAnimationFrame(frame);
    });
    requestAnimationFrame(frame);
  }

  function centreOf(el) {
    var r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height };
  }

  /* ---------- follow the opening sequence ---------- */
  if (intro) {
    var seen = {};
    var envelope = document.getElementById('envelope');
    new MutationObserver(function () {
      var c = intro.classList;
      if (c.contains('is-flipping') && !seen.flip) {
        seen.flip = true;
        var a = centreOf(envelope);
        if (ctx) burst(a.x, a.y, 28);
      }
      if (c.contains('is-open') && !seen.open) {
        seen.open = true;
        var b = centreOf(envelope);
        if (ctx) burst(b.x, b.y - b.h * .3, 90);
      }
      if (c.contains('is-leaving') && !seen.leave) {
        seen.leave = true;
        if (bloom) bloom.classList.add('is-on');
        if (ctx) setTimeout(function () { burst(W / 2, H * .45, 120); celebrate(); }, 250);
      }
    }).observe(intro, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- gentle 3D tilt ---------- */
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

  // on touch screens without motion data, let the card sway very slowly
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
