/* Portfolio interactions: tabs, case files, theme, portrait mosaic. Loaded after the server-rendered markup. */
(function () {
  var root = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wide = matchMedia('(min-width: 980px)');
  root.classList.add('js');

  // focus groups: one item open at a time; tabs always stay visible
  document.querySelectorAll('[data-focus]').forEach(function (g) {
    var tabs = [].slice.call(g.querySelectorAll(':scope > .tab'));
    var glider = g.querySelector('.glider');
    var cur = 0;
    function staged() { return g.dataset.focus === 'stage' && wide.matches; }
    function place() {
      var t = tabs[cur];
      if (!glider || !t) return;
      glider.style.width = t.offsetWidth + 'px';
      glider.style.height = t.offsetHeight + 'px';
      glider.style.transform = 'translate(' + t.offsetLeft + 'px,' + t.offsetTop + 'px)';
    }
    // deep links: #work/<slug> and #independent/<slug> select an item
    var sec = g.closest('section');
    function fromHash() {
      var h = location.hash.slice(1).split('/');
      if (h[0] !== sec.id || !h[1]) return false;
      for (var j = 0; j < tabs.length; j++) if (tabs[j].dataset.slug === h[1]) { set(j); return true; }
      return false;
    }
    function toHash(i) {
      var t = tabs[i];
      if (tabs[0].dataset.slug && history.replaceState) history.replaceState(null, '', '#' + sec.id + (t ? '/' + t.dataset.slug : ''));
    }
    function set(i) {
      cur = i;
      tabs.forEach(function (t, j) {
        t.setAttribute('aria-expanded', j === i ? 'true' : 'false');
        t.nextElementSibling.classList.toggle('on', j === i);
      });
      place();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        if (staged()) { set(i); toHash(i); return; }
        set(i === cur ? -1 : i); toHash(cur);
        // an item closing above moves this one; bring it back under the header
        setTimeout(function () {
          var top = t.getBoundingClientRect().top;
          if (top < 72 || top > innerHeight * 0.7) t.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
        }, calm ? 0 : 680);
      });
      t.addEventListener('keydown', function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!d || !staged()) return;
        e.preventDefault();
        var n = (i + d + tabs.length) % tabs.length;
        tabs[n].focus(); set(n); toHash(n);
      });
    });
    function arrive() { if (fromHash()) setTimeout(function () { (staged() ? sec : tabs[cur]).scrollIntoView({ block: 'start', behavior: 'instant' }); }, 60); }
    addEventListener('hashchange', arrive);
    set(wide.matches ? 0 : -1); arrive(); // phones start with every item collapsed, so the whole list fits one screen
    wide.addEventListener('change', function () { if (cur < 0) set(0); else place(); });
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(g);
  });

  // header: clear over the hero, frosted after; live India time
  var hdr = document.getElementById('hdr');
  function onScroll() {
    hdr.classList.toggle('scrolled', scrollY > 40);
    if (scrollY < 200) document.querySelectorAll('.nav a[aria-current]').forEach(function (a) { a.removeAttribute('aria-current'); }); // back in the hero: no section is current
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // theme: the <head> script picked it before first paint; the button flips and remembers it
  var tgl = document.getElementById('theme');
  function themeLabel() { tgl.setAttribute('aria-label', 'Switch to ' + (root.getAttribute('data-theme') === 'light' ? 'dark' : 'light') + ' theme'); }
  themeLabel();
  tgl.addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    if (!calm) { root.classList.add('theming'); setTimeout(function () { root.classList.remove('theming'); }, 600); }
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) {}
    themeLabel();
    document.dispatchEvent(new Event('themechange')); // the canvas repaints its tiles
  });

  // name: fit the real h1 text to the column (one line on desktop, one word per line on phones)
  var nameEl = document.getElementById('name');
  function fitName() {
    nameEl.style.fontSize = '';
    var stacked = getComputedStyle(nameEl.firstElementChild).display === 'block';
    var rg = document.createRange(), w = 0;
    (stacked ? [].slice.call(nameEl.children) : [nameEl]).forEach(function (el) {
      rg.selectNodeContents(el); w = Math.max(w, rg.getBoundingClientRect().width);
    });
    if (w) nameEl.style.fontSize = (parseFloat(getComputedStyle(nameEl).fontSize) * nameEl.clientWidth * 0.985 / w).toFixed(1) + 'px';
  }
  fitName();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitName);

  // ───────── hero mosaic (canvas 2D, no libraries) ─────────
  (function () {
    var hero = document.getElementById('hero'), cv = document.getElementById('mosaic');
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    var ACCENT = '#3ddcf2', ASPECT = 677 / 900, MAX_CELLS = 11000, light = false;
    var photo = null, work = [], tiles = [], strays = [], atlas, ts, cell, W = 0, H = 0, dpr = 1, t0 = 0, raf = 0, onscreen = true, scat = 0;
    var ptr = { x: -9999, y: -9999 }, kind = '', last = 0;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function smooth(a, b, v) { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }

    // ── THE SOURCE SHAPE ──────────────────────────────────────────────────────────
    // Everything the mosaic depicts comes from source(): it returns cols×rows RGBA pixels where
    // alpha = "a tile lives here" and rgb = that tile's tone (only its luminance is used).
    // To change the subject, change the one line in source() (portrait ⇄ monogram, or any other
    // painter with the same signature). To change the photo, replace portrait.jpg (and ASPECT);
    // the backdrop key lives in portrait().
    function shape(paint, cols, rows) {
      var c = document.createElement('canvas'); c.width = cols; c.height = rows;
      var g = c.getContext('2d', { willReadFrequently: true });
      paint(g, cols, rows);
      return g.getImageData(0, 0, cols, rows).data;
    }
    function source(cols, rows) {
      try { if (photo) { kind = 'portrait'; return shape(portrait, cols, rows); } } catch (e) {}
      kind = 'monogram'; return shape(monogram, cols, rows); // fallback: photo missing or unreadable
    }
    // photo, with its teal studio backdrop keyed out (teal = green and blue both well above red)
    function portrait(g, cols, rows) {
      g.imageSmoothingQuality = 'high';
      g.drawImage(photo, 0, 0, cols, rows);
      var im = g.getImageData(0, 0, cols, rows), d = im.data;
      for (var i = 0; i < d.length; i += 4) {
        var k = Math.min(d[i + 1] - d[i], d[i + 2] - d[i]);
        var teal = smooth(0.14, 0.42, k / Math.max(d[i + 1], d[i + 2], 1)) * smooth(4, 14, k);
        d[i + 3] = 255 * (1 - teal);
      }
      g.putImageData(im, 0, 0);
    }
    // the "id." brand mark: white letters and square
    function monogram(g, cols, rows) {
      var f = cols * 0.82;
      g.font = '700 ' + f + 'px "Space Grotesk",system-ui,sans-serif';
      g.fillStyle = '#fff';
      var w = g.measureText('id').width, d = f * 0.16, x = (cols - w - d * 1.3) / 2, y = rows * 0.62;
      g.fillText('id', x, y);
      g.fillRect(x + w + d * 0.3, y - d, d, d);
    }

    function build(animate) {
      var r = hero.getBoundingClientRect();
      W = Math.round(r.width); H = Math.round(r.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      light = root.getAttribute('data-theme') === 'light';
      ACCENT = getComputedStyle(root).getPropertyValue('--acc').trim() || ACCENT;
      cv.width = W * dpr; cv.height = H * dpr;
      // where the figure stands
      var desk = W >= 980, top = desk ? 44 : 96;
      var ph = desk ? H - top - 24 : Math.min(H * 0.53, (W - 20) / ASPECT);
      // phones: the intro text sits under the figure; keep the face above it (the lower part fades out), short screens included
      var wrap = hero.querySelector('.wrap');
      if (!desk && wrap) ph = Math.max(120, Math.min(ph, (wrap.getBoundingClientRect().top - r.top + parseFloat(getComputedStyle(wrap).paddingTop) - top) / 0.8));
      var pw = ph * ASPECT;
      var bx = (desk ? W * 0.61 : W / 2) - pw / 2;
      cell = Math.max(4, Math.round(pw / 88));
      // cap the work per frame; phones paint about half the tiles (each tile is one drawImage, and that is what
      // makes mobile Chrome drop frames), at a size where the face still reads
      var budget = desk ? MAX_CELLS : 6100;
      while ((pw / cell) * (ph / cell) > budget) cell++;
      var cols = Math.round(pw / cell), rows = Math.round(ph / cell), px = source(cols, rows);
      // every tile is painted once into an offscreen atlas; a frame is then one drawImage per tile
      ts = Math.ceil(cell * dpr);
      atlas = document.createElement('canvas'); atlas.width = cols * ts; atlas.height = rows * ts;
      var ag = atlas.getContext('2d'), cyan = [], paper = light && kind === 'portrait';
      tiles = [];
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
        var i = (y * cols + x) * 4, u = x / cols, v = y / rows;
        // presence: the key, softened towards the frame so the shoulders dissolve instead of ending in a box
        var a = px[i + 3] / 255 * smooth(0, 0.1, u) * smooth(0, 0.1, 1 - u) * (1 - 0.9 * smooth(desk ? 0.6 : 0.5, 1, v));
        a *= 0.75 + 0.5 * Math.random();
        if (a < 0.16) continue;
        var lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
        // l = the tile's tone after a levels curve that lifts skin to the top of the range and leaves
        // eyes, glasses, beard and hair low. Dark theme: l drives brightness, size and opacity (light on black).
        // Light theme: the same tones print as a positive on paper. Every tile stays near full size and
        // opaque, hair is near-black, skin a solid light-to-mid grey, so the face never drops out to blank paper.
        var l = Math.pow(clamp((lum - 0.03) * 1.6), 0.85);
        if (paper) l = Math.pow(l, 1.7); // steeper on paper: shadows and features go dark, skin stays up
        // a fragment of a project screen, toned to the source pixel's luminance
        var ax = x * ts, ay = y * ts, grey = (paper ? 18 + 150 * l : light ? 40 : 255 * (0.5 + 0.5 * l)) | 0;
        var im = work[(Math.random() * work.length) | 0];
        if (Math.random() < 0.035) cyan.push(ax, ay);
        else {
          ag.globalAlpha = 1;
          if (im) { var sw = im.naturalWidth / 7; ag.drawImage(im, Math.random() * (im.naturalWidth - sw), Math.random() * (im.naturalHeight - sw), sw, sw, ax, ay, ts, ts); }
          ag.globalAlpha = im ? (paper ? 0.9 : 0.74) : 1; // on paper the tone has to carry the face, so less of the fragment shows through
          ag.fillStyle = 'rgb(' + grey + ',' + grey + ',' + grey + ')';
          ag.fillRect(ax, ay, ts, ts);
        }
        var ang = Math.random() * 6.283, dist = 60 + Math.random() * Math.max(W, H) * 0.45;
        var hx = bx + x * cell, hy = top + y * cell;
        // scroll scatter: each tile flies outward from the face centre, with jitter so it reads as a burst, not a zoom
        var qx = hx - (bx + pw / 2) + (Math.random() - 0.5) * pw * 0.6, qy = hy - (top + ph * 0.42) + (Math.random() - 0.5) * ph * 0.6,
          ql = Math.sqrt(qx * qx + qy * qy) || 1, qd = (0.35 + 0.65 * Math.random()) * Math.max(W, H) * 0.7;
        tiles.push({ hx: hx, hy: hy, sx: hx + Math.cos(ang) * dist, sy: hy + Math.sin(ang) * dist, ox: 0, oy: 0, qx: qx / ql * qd, qy: qy / ql * qd - Math.random() * H * 0.15,
          s: Math.max(1, Math.round((cell - (cell > 6 ? 1 : 0.5)) * (paper ? 0.98 - 0.16 * l : 0.42 + 0.58 * l) * Math.min(1, 0.45 + a) * dpr)) / dpr, al: (paper ? 0.95 : 0.14 + 0.86 * l) * Math.min(1, a * 1.3),
          d: Math.random() * 600 + v * 400, ph: Math.random() * 6.283, ax: ax, ay: ay });
      }
      // black and white: strip the colour from every project fragment in one pass, then lay the few accent tiles on top
      ag.globalAlpha = 1; ag.globalCompositeOperation = 'saturation'; ag.fillStyle = '#000'; ag.fillRect(0, 0, atlas.width, atlas.height);
      ag.globalCompositeOperation = 'source-over'; ag.fillStyle = ACCENT;
      for (var c = 0; c < cyan.length; c += 2) ag.fillRect(cyan[c], cyan[c + 1], ts, ts);
      // stray tiles: half hug the figure, half roam the whole hero
      strays = [];
      for (var n = desk ? 90 : 44; n--;) {
        var near = n % 2;
        strays.push({ x: near ? bx + pw / 2 + (Math.random() + Math.random() - 1) * pw : Math.random() * W,
          y: near ? top + ph * 0.45 + (Math.random() + Math.random() - 1) * ph * 0.6 : Math.random() * H,
          vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.16 - 0.03,
          s: 1.5 + Math.random() * 3.5, al: 0.2 + Math.random() * 0.5, ph: Math.random() * 6.283,
          c: n % 5 ? (n % 3 ? (light ? '#1a1a1a' : '#fff') : '#8f8f8f') : ACCENT });
      }
      window.__mosaic = { kind: kind, tiles: tiles.length, cell: cell, cols: cols, rows: rows };
      t0 = performance.now() - (animate && !calm ? 0 : 1e6);
      if (calm) frame(performance.now()); else run();
    }

    function frame(now) {
      raf = 0;
      var t = now - t0, half = cell / 2, i, o;
      // easing by elapsed time, not per frame, so a slow phone does not also make the motion slow
      var dt = Math.min(64, last ? now - last : 16.7); last = now;
      var k = 1 - Math.pow(0.88, dt / 16.7), drift = dt / 16.7;
      // scroll progress through the hero, smoothed so the burst eases rather than tracking the wheel 1:1
      // H is 0 until the portrait is built (images still loading); 0/0 would poison scat with NaN for good
      var aim = calm || !H ? 0 : clamp(scrollY / (H * 0.7));
      if (!(scat >= 0)) scat = 0;
      scat += (aim - scat) * k; if (Math.abs(aim - scat) < 0.0005) scat = aim;
      var e = scat * scat * (3 - 2 * scat);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (i = 0; i < tiles.length; i++) {
        o = tiles[i];
        var p = clamp((t - o.d) / 1100); if (p <= 0) continue;
        p = 1 - Math.pow(1 - p, 4);
        // pointer: tiles lean away, then settle back
        var dx = o.hx + half - ptr.x, dy = o.hy + half - ptr.y, d2 = dx * dx + dy * dy, tx = 0, ty = 0;
        if (d2 < 8100) { var dd = Math.sqrt(d2) || 1, f = (1 - dd / 90) * 11; tx = dx / dd * f; ty = dy / dd * f; }
        o.ox += (tx - o.ox) * k; o.oy += (ty - o.oy) * k;
        var px = o.sx + (o.hx - o.sx) * p + o.ox + o.qx * e + half - o.s / 2, py = o.sy + (o.hy - o.sy) * p + o.oy + o.qy * e + half - o.s / 2;
        // scattered tiles that have flown off the canvas cost a drawImage for nothing: skip them
        if (px < -o.s || py < -o.s || px > W || py > H) continue;
        ctx.globalAlpha = o.al * p * (calm ? 1 : 0.84 + 0.16 * Math.sin(t * 0.0013 + o.ph)) * (1 - 0.85 * e);
        // snapped to device pixels: fractional squares shimmer into moiré
        ctx.drawImage(atlas, o.ax, o.ay, ts, ts, Math.round(px * dpr) / dpr, Math.round(py * dpr) / dpr, o.s, o.s);
      }
      var fade = clamp(t / 1800);
      for (i = 0; i < strays.length; i++) {
        o = strays[i];
        if (!calm) { o.x = (o.x + o.vx * drift + W) % W; o.y = (o.y + o.vy * drift + H) % H; }
        ctx.globalAlpha = o.al * fade * (calm ? 1 : 0.6 + 0.4 * Math.sin(t * 0.001 + o.ph));
        ctx.fillStyle = o.c; ctx.fillRect(o.x, o.y, o.s, o.s);
      }
      ctx.globalAlpha = 1;
      run();
    }
    // the loop only runs while the hero is on screen, the tab is visible and motion is allowed
    function run() { if (!raf && !calm && onscreen && !document.hidden) { if (!tiles.length || !last || performance.now() - last > 100) last = 0; raf = requestAnimationFrame(frame); } }

    function load(src) { return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; }); }
    Promise.all(['/images/portrait.jpg', '/images/eddy-stream.jpg', '/images/eddy-nudges.jpg', '/images/firetv-landscape.jpg', '/images/cue.png'].map(load)).then(function (r) {
      photo = /[?&]mark\b/.test(location.search) ? null : r[0]; // ?mark previews the monogram fallback
      work = r.slice(1).filter(Boolean);
      var go = function () { build(true); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    });

    function aim(x, y) { var r = cv.getBoundingClientRect(); ptr.x = x - r.left; ptr.y = y - r.top; }
    hero.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') aim(e.clientX, e.clientY); });
    hero.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') ptr.x = ptr.y = -9999; });
    // touch: pointer events stop (pointercancel) as soon as the browser starts scrolling, so follow the finger with
    // passive touch events instead; they keep firing during the scroll and never block it
    var lift;
    function touch(e) { var t = e.touches[0]; if (t) { clearTimeout(lift); aim(t.clientX, t.clientY); } }
    hero.addEventListener('touchstart', touch, { passive: true });
    hero.addEventListener('touchmove', touch, { passive: true });
    hero.addEventListener('touchend', function () { clearTimeout(lift); lift = setTimeout(function () { ptr.x = ptr.y = -9999; }, 450); }, { passive: true });
    hero.addEventListener('touchcancel', function () { ptr.x = ptr.y = -9999; }, { passive: true });
    document.addEventListener('visibilitychange', run);
    document.addEventListener('themechange', function () { if (atlas) build(false); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; run(); }).observe(hero);
    var rz;
    addEventListener('resize', function () {
      clearTimeout(rz);
      rz = setTimeout(function () {
        fitName();
        var r = hero.getBoundingClientRect();
        if (atlas && (Math.round(r.width) !== W || Math.round(r.height) !== H)) build(false);
      }, 160);
    });
  })();

  // ───────── case files: tabs pattern (index tab = tab, open folder = tabpanel) ─────────
  (function () {
    var box = document.getElementById('files'); if (!box) return;
    var rack = box.querySelector('.rack'), files = [].slice.call(box.querySelectorAll('.file'));
    var tabs = files.map(function (f) { return f.querySelector('.ftab'); });
    var N = files.length, cur = 0, timer = 0, live = document.getElementById('fileLive'), count = document.getElementById('fileCount');
    function place() {
      files.forEach(function (f, i) {
        var d = (i - cur + N) % N; // depth behind the open file
        f.style.setProperty('--d', d); f.style.zIndex = N - d; f.style.transform = '';
        f.classList.remove('pull', 'toss-l', 'toss-r', 'drag'); f.classList.toggle('on', !d);
        tabs[i].setAttribute('aria-selected', d ? 'false' : 'true'); tabs[i].tabIndex = d ? -1 : 0;
      });
      count.textContent = '0' + (cur + 1) + ' / 0' + N;
    }
    // Clicks and keys switch immediately; only an actual swipe gets a toss.
    function go(n, toss, silent) {
      n = (n + N) % N; clearTimeout(timer);
      if (n === cur) { place(); return; }
      var land = function () {
        cur = n; place();
        if (!silent) {
          live.textContent = 'File ' + (n + 1) + ' of ' + N + ': ' + files[n].dataset.title;
          if (history.replaceState) history.replaceState(null, '', '#work/' + files[n].dataset.slug);
        }
      };
      if (calm || silent || !toss) { land(); return; }
      files[cur].classList.remove('drag'); files[cur].style.transform = ''; files[cur].classList.add(toss);
      timer = setTimeout(land, 230);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { go(i); });
      t.addEventListener('keydown', function (e) {
        var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: N - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + N) % N; go(n); tabs[n].focus();
      });
    });
    document.getElementById('filePrev').addEventListener('click', function () { go(cur - 1); });
    document.getElementById('fileNext').addEventListener('click', function () { go(cur + 1); });

    // swipe / drag the open file sideways; past the threshold it is tossed and the next one comes up
    var sx = 0, sy = 0, dx = 0, dragging = false, down = false, swiped = false;
    rack.addEventListener('pointerdown', function (e) {
      if (e.button || e.target.closest('a,.ftab')) return;
      down = true; dragging = false; sx = e.clientX; sy = e.clientY; dx = 0;
    });
    rack.addEventListener('pointermove', function (e) {
      if (!down) return;
      dx = e.clientX - sx;
      if (!dragging) {
        if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - sy) * 1.2) return;
        dragging = true; files[cur].classList.add('drag');
        try { rack.setPointerCapture(e.pointerId); } catch (err) {}
      }
      files[cur].style.transform = 'translateX(' + dx + 'px) rotate(' + (dx * 0.018) + 'deg)';
    });
    function release() {
      if (!down) return; down = false;
      if (!dragging) return;
      dragging = false; swiped = true; setTimeout(function () { swiped = false; }, 50);
      if (Math.abs(dx) > 64) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 'toss-l' : 'toss-r');
      else place(); // snap back
    }
    rack.addEventListener('pointerup', release);
    rack.addEventListener('pointercancel', release);
    rack.addEventListener('click', function (e) { if (swiped) { e.preventDefault(); e.stopPropagation(); } }, true);

    // deep link: #work/<slug>
    function fromHash() {
      var h = location.hash.slice(1).split('/');
      if (h[0] !== 'work' || !h[1]) return;
      for (var i = 0; i < N; i++) if (files[i].dataset.slug === h[1]) {
        go(i, null, true);
        setTimeout(function () { document.getElementById('work').scrollIntoView({ block: 'start', behavior: 'instant' }); }, 60);
      }
    }
    addEventListener('hashchange', fromHash);
    place(); fromHash();
  })();

  // faq: one answer open at a time, for browsers without <details name>
  var qs = [].slice.call(document.querySelectorAll('.faq details'));
  qs.forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) qs.forEach(function (o) { if (o !== d) o.open = false; }); }); });

  // toolkit marquee: duplicate the list so the loop is seamless
  var strip = document.getElementById('strip');
  if (strip && !calm) {
    var ul = strip.firstElementChild;
    [].slice.call(ul.children).forEach(function (li) { var c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); ul.appendChild(c); });
    strip.classList.add('run');
  }

  if ('IntersectionObserver' in window) {
    // scroll reveal
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    document.querySelectorAll('[data-rv]').forEach(function (el) { io.observe(el); });
    root.classList.add('rv');
    // Tabs overlap. CSS also requires the active file before starting a sequence.
    var sequences = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('in-view', entry.intersectionRatio >= 0.5);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('#files .sequence').forEach(function (el) {
      sequences.observe(el);
      el.nextElementSibling.addEventListener('click', function () {
        el.getAnimations({ subtree: true }).forEach(function (animation) {
          animation.currentTime = 0;
        });
      });
    });
    // nav: mark the section in view
    var links = {};
    document.querySelectorAll('.nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        for (var id in links) links[id].removeAttribute('aria-current');
        if (links[en.target.id]) links[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    // watch whatever the nav links to, so adding a nav link can never leave it un-highlighted
    Object.keys(links).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }
})();
