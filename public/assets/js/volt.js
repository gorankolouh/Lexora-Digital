/* LEXORA DIGITAL — the electric layer. No dependencies, no tracking.
   One canvas draws all lightning; it only runs while something is visible. With reduced motion there is no lightning. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches, R = function (a, b) { return a + Math.random() * (b - a); };
  var cv = $("#volt") || document.documentElement.appendChild(Object.assign(document.createElement("canvas"), { id: "volt" })), cx = cv.getContext("2d");
  cv.setAttribute("aria-hidden", "true");
  var W, H, D, bolts = [], sparks = [], running = false, last = 0;
  function size() { D = Math.min(devicePixelRatio || 1, matchMedia("(hover:none)").matches ? 1.25 : 1.75); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; }
  size(); addEventListener("resize", size);

  function jag(x1, y1, x2, y2, rough) {
    var p = [[x1, y1], [x2, y2]], d = Math.hypot(x2 - x1, y2 - y1) * rough;
    while (p.length < 65 && d > 1.2) {
      var q = [p[0]];
      for (var i = 1; i < p.length; i++) { var a = p[i - 1], b = p[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, o = R(-d, d); q.push([(a[0] + b[0]) / 2 - (b[1] - a[1]) / l * o, (a[1] + b[1]) / 2 + (b[0] - a[0]) / l * o], b); }
      p = q; d *= 0.52;
    }
    return p;
  }
  function strike(x1, y1, x2, y2, o) {
    if (calm) return; o = o || {};
    bolts.push({ a: [x1, y1, x2, y2], t: 0, life: o.life || 340, w: o.w || 2.4, r: o.r || 0.13, br: o.br === undefined ? 3 : o.br, next: 0, ps: [] });
    if (o.hit !== 0) burst(x2, y2, o.hit || 16); wake();
  }
  function burst(x, y, n) {
    if (calm) return;
    for (var i = 0; i < n; i++) { var a = R(0, 6.3), s = R(40, 330); sparks.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, t: 0, l: R(220, 620) }); }
    wake();
  }
  function line(p, w, c) { cx.beginPath(); cx.moveTo(p[0][0], p[0][1]); for (var i = 1; i < p.length; i++) cx.lineTo(p[i][0], p[i][1]); cx.lineWidth = w; cx.strokeStyle = c; cx.stroke(); }
  function wake() { if (!running) { running = true; cv.style.display = "block"; last = performance.now(); requestAnimationFrame(draw); } }
  function draw(now) {
    var dt = Math.min(40, now - last); last = now;
    cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = "lighter"; cx.lineJoin = cx.lineCap = "round";
    bolts = bolts.filter(function (b) { return (b.t += dt) < b.life; });
    bolts.forEach(function (b) {
      if (b.t >= b.next) {
        b.next = b.t + 55; var m = jag(b.a[0], b.a[1], b.a[2], b.a[3], b.r); b.ps = [[m, 1]];
        for (var i = 0; i < b.br; i++) { var k = m[R(m.length * 0.15, m.length * 0.85) | 0], l = Math.hypot(b.a[2] - b.a[0], b.a[3] - b.a[1]) * R(0.1, 0.28), an = Math.atan2(b.a[3] - b.a[1], b.a[2] - b.a[0]) + R(-1, 1); b.ps.push([jag(k[0], k[1], k[0] + Math.cos(an) * l, k[1] + Math.sin(an) * l, 0.16), 0.45]); }
      }
      var f = 1 - Math.pow(b.t / b.life, 2);
      b.ps.forEach(function (e) { var p = e[0], s = e[1]; line(p, b.w * 9 * s, "rgba(127,196,0," + 0.07 * f + ")"); line(p, b.w * 3.6 * s, "rgba(183,255,0," + 0.24 * f + ")"); line(p, b.w * s, "rgba(246,255,220," + 0.95 * f * Math.pow(s, 0.4) + ")"); });
    });
    sparks = sparks.filter(function (s) { return (s.t += dt) < s.l; });
    sparks.forEach(function (s) { var k = dt / 1000, x = s.x, y = s.y; s.vy += 620 * k; s.x += s.vx * k; s.y += s.vy * k; line([[x, y], [s.x + s.vx * 0.018, s.y + s.vy * 0.018]], 1.5, "rgba(220,255,122," + (1 - s.t / s.l) + ")"); });
    if (bolts.length || sparks.length) requestAnimationFrame(draw); else { running = false; cx.clearRect(0, 0, W, H); cv.style.display = "none"; }
  }
  // drawings rest while they are off screen
  if ("IntersectionObserver" in window) { var rest = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("still", !e.isIntersecting); }); }); $$(".scene,.phero-bg,.post .art").forEach(function (e) { e.classList.add("still"); rest.observe(e); }); }
  function seen(e) { var r = e.getBoundingClientRect(); return e.isConnected && r.height > 0 && r.bottom > 40 && r.top < H - 20; }
  function mid(e) { var r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }

  /* ---- buttons (every page) ---- */
  var arcs = $$(".btn-lime").filter(function (b) { return $(".arr", b); });
  if (!calm) arcs.forEach(function (b) { if (!$(".z", b)) b.insertAdjacentHTML("beforeend", '<svg class="z" aria-hidden="true"><path/><path/></svg>'); });
  $$(".btn").forEach(function (b) {
    var off = function () { setTimeout(function () { b.classList.remove("hot"); }, 420); };
    b.addEventListener("pointerdown", function (e) { b.classList.add("hot"); var r = b.getBoundingClientRect(), y = r.top + r.height / 2; burst(e.clientX, e.clientY, 18); strike(r.left, y, r.right, y, { life: 230, w: 1.6, hit: 0, r: 0.09 }); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (n) { b.addEventListener(n, off); });
  });
  var near = [];
  if (!calm && arcs.length && "IntersectionObserver" in window) {
    var bo = new IntersectionObserver(function (es) { es.forEach(function (e) { near = near.filter(function (b) { return b !== e.target; }); if (e.isIntersecting) near.push(e.target); }); });
    arcs.forEach(function (b) { bo.observe(b); });
    setInterval(function () {
      if (document.hidden) return;
      near.forEach(function (b) {
        var z = $(".z", b); if (!z || !z.clientWidth) return;
        var w = z.clientWidth, h = z.clientHeight, hot = b.classList.contains("hot") || b.matches(":hover");
        var ds = hot || Math.random() < 0.8 ? "M" + jag(0, h * R(0.3, 0.7), w, h * R(0.3, 0.7), 0.3).filter(function (_, j) { return j % 6 === 0; }).concat([[w, h * 0.5]]).map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("L") : ""; $$("path", z).forEach(function (p) { p.setAttribute("d", ds); });
      });
    }, 90);
  }

  var home = $(".x-home"), page = $("#main") || $("main") || document.body;
  document.documentElement.classList.add("volt-on");
  var glyph = "§€&/<>=+*#01";
  function melt(el, to) {
    clearInterval(el._i); if (calm) { el.textContent = to; return; }
    var n = Math.max(el.textContent.length, to.length), f = 0;
    el._i = setInterval(function () {
      f += n / 13; var s = "";
      for (var i = 0; i < n; i++) { var c = to[i] || ""; s += i < f ? c : c === " " || (!c && i > to.length) ? " " : glyph[Math.random() * glyph.length | 0]; }
      el.textContent = s; if (f >= n) { clearInterval(el._i); el.textContent = to; }
    }, 32);
  }
  /* ---- one wire runs through the page and powers each section ---- */
  var wires = $$(".x-wire:not(.x-lang)", page).map(function (s) { s.innerHTML = '<path class="g"/><path class="g"/><path class="g"/><path class="m"/><path class="lg"/><path class="lit"/><rect class="pad" width="16" height="16"/><circle class="hd" r="4"/>'; return { s: s, sec: s.nextElementSibling, done: false, len: 0 }; });
  function lay() {
    wires.forEach(function (w) {
      var W0 = w.s.clientWidth, H0 = w.s.clientHeight, a = W0 * w.s.dataset.a, b = W0 * w.s.dataset.b, dir = b > a ? 1 : -1, c = H0 * 0.22;
      var d = function (k, end) { return "M" + (a + k * 9) + " 0V" + H0 * 0.34 + "l" + dir * c + " " + c + "H" + (b - dir * c + k * 9) + "l" + dir * c + " " + c + end; };
      $$(".g", w.s).forEach(function (p, i) { p.setAttribute("d", d([-2, -1, 1][i], "v" + (10 + i * 9))); });
      $(".m", w.s).setAttribute("d", d(0, "V" + (H0 - 16))); var l = $(".lit", w.s); l.setAttribute("d", d(0, "V" + (H0 - 16))); w.len = l.getTotalLength(); var lg = $(".lg", w.s); lg.setAttribute("d", l.getAttribute("d")); lg.style.strokeDasharray = l.style.strokeDasharray = w.len;
      var r = $(".pad", w.s); r.setAttribute("x", b - 8); r.setAttribute("y", H0 - 16);
    }); flow();
  }
  var queued = false;
  function flow() { if (!queued) { queued = true; requestAnimationFrame(flowNow); } }
  function flowNow() {
    queued = false;
    if (!page.isConnected) return;
    wires.forEach(function (w) {
      if (!w.len) return; var r = w.s.getBoundingClientRect(); if (r.top > H || (w.done && r.bottom < 0)) return; var p = calm ? 1 : Math.max(0, Math.min(1, (H * 0.86 - r.top) / (r.height + H * 0.12)));
      var l = $(".lit", w.s), h = $(".hd", w.s), q = l.getPointAtLength(w.len * p); l.style.strokeDashoffset = $(".lg", w.s).style.strokeDashoffset = w.len * (1 - p); h.setAttribute("cx", q.x); h.setAttribute("cy", q.y); h.style.opacity = p > 0 && p < 1 ? 1 : 0;
      if (p >= 1 && !w.done) {
        w.done = true; $(".pad", w.s).classList.add("on"); w.sec && w.sec.classList.add("on");
        if (w.sec && r.bottom > 0 && r.bottom < H) { var hh = $("h2", w.sec) || w.sec, t = hh.getBoundingClientRect(); burst(r.left + q.x, r.top + q.y, 18); strike(r.left + q.x, r.top + q.y, t.left + Math.min(t.width * 0.4, 300), t.top + t.height * 0.5, { life: 380, w: 2.2, br: 2, hit: 12 }); }
      }
    });
  }
  lay(); if ("ResizeObserver" in window) new ResizeObserver(lay).observe(page); addEventListener("scroll", flow, { passive: true });

  /* ---- the edge of a card lights up where the finger or mouse is ---- */
  $$(".plan,.feat > li,.bounds > div,.formcard,.checkcard,.report,.dl,.cs-sys,.faq details,.author,.kit-box > a,.values:not(.col) li").forEach(function (c) {
    var at = function (e) { var r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); };
    c.addEventListener("pointermove", at, { passive: true }); c.addEventListener("pointerdown", at, { passive: true });
    c.addEventListener("pointerleave", function () { c.style.removeProperty("--mx"); c.style.removeProperty("--my"); });
  });

  /* ---- compliance: nothing passes the gate until the visitor decides ---- */
  var law = $(".s-law");
  if (law) $$("button", law).forEach(function (b) {
    b.addEventListener("click", function () {
      var g = b.getAttribute("data-g"), gate = $(".gate", law).getBoundingClientRect(), m = mid(b); law.setAttribute("data-gate", g);
      $$("button", law).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); $(".s-ask span", law).textContent = law.getAttribute(g === "yes" ? "data-bad" : "data-ok");
      strike(m[0], m[1] - 20, gate.left + gate.width / 2, gate.bottom - 10, { life: 320, w: 2, br: 2, hit: 10 });
    });
  });

  /* ---- translation: a bolt from the chosen language rewrites the word ---- */
  var lang = $(".s-lang");
  if (lang) {
    var lb0 = $$("button", lang), word = $(".word", lang), lt, say2 = function (b) {
      lb0.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); word.lang = b.lang; var m = mid(b), r = word.getBoundingClientRect();
      strike(m[0], m[1] + 30, r.left + r.width / 2, r.top + 12, { life: 360, w: 2.2, br: 2, hit: 10 }); setTimeout(function () { melt(word, b.getAttribute("data-w")); }, calm ? 0 : 70);
    };
    lb0.forEach(function (b) { b.addEventListener("click", function () { clearInterval(lt); say2(b); }); });
    if (!calm) lt = setInterval(function () { if (!lang.isConnected) return clearInterval(lt); if (!document.hidden && seen(lang)) say2(lb0[(lb0.findIndex(function (x) { return x.getAttribute("aria-pressed") === "true"; }) + 1) % lb0.length]); }, 3400);
  }


  /* ---- language switch: the earth spins once and lands on the country, then the page follows ---- */
  (function () {
    var box = $(".gsw"); if (!box) return;
    var cv2 = $("canvas", box), g = cv2.getContext("2d"), code = $("b", box), N = 100, C = N / 2, r = 46.5, W2 = 512, H2 = 256, P = { en: [-1.5, 52.5], de: [10.4, 51], nl: [5.3, 52.2], es: [-3.7, 40.2], hr: [16, 45.2] };
    var cur = (($("a[aria-current]", box) || {}).lang) || "en", lo = P[cur][0], la = P[cur][1], tex = null, out = g.createImageData(N, N), px = [], pla = null, trip = null, tick = 0;
    // which point of the earth each pixel shows; only changes when the globe tilts
    function tilt() {
      if (pla === la) return; pla = la; px = []; var p0 = (la - 14) * Math.PI / 180, cp = Math.cos(p0), sp = Math.sin(p0);
      for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) { var u = (i + 0.5 - C) / r, v = (C - j - 0.5) / r, q = u * u + v * v; if (q > 1.09) continue; var o = (j * N + i) * 4; if (q > 1) { out.data[o] = 150; out.data[o + 1] = 230; out.data[o + 3] = 150 * (1.09 - q) / 0.09; continue; } var z = Math.sqrt(1 - q); px.push([o, (0.5 - Math.asin(v * cp + z * sp) / Math.PI) * H2 | 0, Math.atan2(u, z * cp - v * sp) / 6.28318, 0.4 + 0.6 * z, Math.pow(1 - z, 4) * 0.7]); }
    }
    function paint(l, ring) {
      tilt(); var d = out.data, b = l / 360 + 0.5; for (var i = 0; i < px.length; i++) { var p = px[i], a = b + p[2]; a -= Math.floor(a); var s = Math.min(1, (0.1 + tex[(p[1] * W2 + (a * W2 | 0)) * 4] / 255 * 0.95) * p[3] + p[4]), o = p[0], h = s > 0.6 ? s - 0.6 : 0; d[o] = 170 * s + 60 * h; d[o + 1] = 250 * s; d[o + 2] = 90 * h; d[o + 3] = 255; }
      g.putImageData(out, 0, 0); if (ring < 0) return;
      var c = P[cur], A = c[1] * Math.PI / 180, B = (c[0] - l) * Math.PI / 180, p1 = (la - 14) * Math.PI / 180, X = C + Math.cos(A) * Math.sin(B) * r, Y = C - (Math.sin(A) * Math.cos(p1) - Math.cos(A) * Math.sin(p1) * Math.cos(B)) * r;
      g.strokeStyle = "rgba(246,255,220," + (1 - ring) + ")"; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 4 + ring * 17, 0, 7); g.stroke(); g.fillStyle = "#f6ffdc"; g.beginPath(); g.arc(X, Y, 4.4, 0, 7); g.fill();
    }
    function frame(n) {
      if (!box.isConnected) return; requestAnimationFrame(frame); if (document.hidden) return; var t = n / 1000;
      if (trip) { var k = Math.min(1, (n - trip.t) / 950), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; lo = trip.a[0] + (trip.b[0] - trip.a[0]) * e; la = trip.a[1] + (trip.b[1] - trip.a[1]) * e; paint(lo, k > 0.86 ? 0 : -1); if (k === 1) { var f = trip.f; lo = P[cur][0]; trip = null; f(); } return; }
      if (tick++ % 2) return; paint(lo + Math.sin(t * 0.7) * 5, t * 0.55 % 1); // resting: half speed
    }
    var im = new Image(); im.onload = function () { var c = document.createElement("canvas"); c.width = W2; c.height = H2; var q = c.getContext("2d"); q.drawImage(im, 0, 0, W2, H2); tex = q.getImageData(0, 0, W2, H2).data; if (calm) paint(lo, 0); else requestAnimationFrame(frame); }; im.src = cv2.getAttribute("data-globe");
    $$("a", box).forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (a._go || calm || !tex || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
        e.preventDefault(); e.stopPropagation(); box.classList.remove("open"); $("button", box).setAttribute("aria-expanded", "false"); if (trip || a.lang === cur) return;
        var from = [lo, la], to = P[a.lang]; cur = a.lang; melt(code, cur.toUpperCase());
        trip = { t: performance.now(), a: from, b: [to[0] - 360, to[1]], f: function () { var b = cv2.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, 10); setTimeout(function () { a._go = true; a.click(); a._go = false; }, 160); } };
      });
      a.addEventListener("pointerenter", function () { if (a.getAttribute("aria-current")) return; var l = document.createElement("link"); l.rel = "prefetch"; l.href = a.href; document.head.appendChild(l); }, { once: true });
    });
    addEventListener("pageshow", function (e) { if (e.persisted) { cur = $("a[aria-current]", box).lang; lo = P[cur][0]; la = P[cur][1]; trip = null; code.textContent = cur.toUpperCase(); } });
  })();

  /* ---- menu: three live waves; they swell across the page and settle as the lines of the menu ---- */
  (function () {
    var bt = $(".burger"), nav = $("#mnav"); if (!bt || !nav) return;
    var c = $("canvas", bt), w = $(".waves", nav), lis = $$("li", nav), x = c.getContext("2d"), y = w.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1), k = 0, am = 1, was = false, rows = [], cw = 0, bx = 0, by = 0, last = 0, tick = 0;
    c.width = c.height = 50 * dpr;
    function wave(q, x0, x1, Y, A, f, t, i, col, lw) { q.strokeStyle = col; q.lineWidth = lw; q.lineCap = "round"; q.beginPath(); for (var u = 0; u <= 48; u++) { var v = u / 48, e = Math.sin(v * Math.PI), yy = Y + Math.sin(v * f + t * (5 + i % 3) + i * 1.7) * Math.sin(v * 3 + t * 1.4 + i) * A * e; if (u) q.lineTo(x0 + (x1 - x0) * v, yy); else q.moveTo(x0, yy); } q.stroke(); }
    function lay() {
      var n = nav.getBoundingClientRect(), b = bt.getBoundingClientRect(), h = nav.scrollHeight, d = Math.min(1.5, dpr); cw = nav.clientWidth; w.style.height = h + "px"; w.width = cw * d; w.height = h * d; y.setTransform(d, 0, 0, d, 0, 0);
      bx = b.left - n.left + 9; by = b.top - n.top + 25 + nav.scrollTop; rows = lis.map(function (l) { var r = l.getBoundingClientRect(); return [r.left - n.left, r.right - n.left, r.bottom - n.top + nav.scrollTop - 1]; });
    }
    function frame(now) {
      if (!bt.isConnected) return; requestAnimationFrame(frame); var o = document.documentElement.classList.contains("menu-open");
      if (!bt.offsetWidth || document.hidden) return; if (!o && k < 0.01 && tick++ % 2) return; // resting: half speed
      var t = now / 1000, dl = Math.min(0.05, t - last); last = t; if (o !== was) { was = o; if (o) { lay(); am = 9; } }
      k += ((o ? 1 : 0) - k) * (calm ? 1 : Math.min(1, dl * (o ? 5.5 : 9))); am += ((o ? 0.3 : 1) - am) * Math.min(1, dl * 2.6); if (!o && k < 0.004) k = 0;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, 50, 50);
      if (k < 0.4) for (var i = 0; i < 3; i++) { x.globalAlpha = 1 - k / 0.4; wave(x, 9, 41, 15 + i * 10, calm ? 0 : 2.2, 7, t, i, "rgba(183,255,0,.18)", 7); wave(x, 9, 41, 15 + i * 10, calm ? 0 : 2.2, 7, t, i, "#b7ff00", 2.2); }
      if (k > 0.35) { var a = (k - 0.35) / 0.65; [-1, 1].forEach(function (s) { [[8, "rgba(183,255,0,.2)"], [2.4, "#dcff7a"]].forEach(function (m) { x.globalAlpha = a; x.strokeStyle = m[1]; x.lineWidth = m[0]; x.lineCap = "round"; x.beginPath(); for (var u = 0; u <= 20; u++) { var f = u / 10 - 1, z = calm ? 0 : Math.sin(f * 5 + t * 6) * 1.2 * (1 - f * f); x[u ? "lineTo" : "moveTo"](25 + f * 11 * a + z, 25 + s * (f * 11 * a - z)); } x.stroke(); }); }); }
      x.globalAlpha = 1; if (!rows.length) return; y.clearRect(0, 0, cw, nav.scrollHeight); if (k === 0) return void (rows = []);
      rows.forEach(function (r, i) { var j = i % 3, x0 = bx + (r[0] - bx) * k, x1 = bx + 32 + (r[1] - bx - 32) * k, y0 = by + (j - 1) * 10, Y = y0 + (r[2] - y0) * k, A = calm ? 0 : (2 + k * 3) * am; wave(y, x0, x1, Y, A, 7 + k * 14, t, i, "rgba(183,255,0,.13)", 7); wave(y, x0, x1, Y, A, 7 + k * 14, t, i, k > 0.6 ? "#5f9604" : "#b7ff00", 1.8); });
    }
    addEventListener("resize", function () { if (was) lay(); }); requestAnimationFrame(frame);

    // wide screens: the same signal hums under the open page and follows the mouse
    var bar = $(".hdr .nav"); if (!bar || calm) return; var h = document.createElement("canvas"), q = h.getContext("2d"), P = 0, S = 0, to = null, on = 0; h.className = "hum"; bar.appendChild(h);
    var act = $("[aria-current=page],.is-active", bar); bar.addEventListener("pointerover", function (e) { var a = e.target.closest(".nav > a,.nav > .dd"); if (a) to = a; }); bar.addEventListener("pointerleave", function () { to = null; });
    requestAnimationFrame(function hum(now) {
      if (!bar.isConnected) return; requestAnimationFrame(hum); if (!bar.offsetWidth || document.hidden) return; var a = to || act; on += ((a ? 1 : 0) - on) * 0.12; if (on < 0.01 && !a) return; if (a) { var c0 = a.offsetLeft + a.offsetWidth / 2; if (!P) { P = c0; S = a.offsetWidth; } P += (c0 - P) * 0.16; S += (a.offsetWidth - S) * 0.16; }
      var hw = bar.clientWidth; if (h.width !== Math.round(hw * dpr)) { h.width = Math.round(hw * dpr); h.height = 14 * dpr; } q.setTransform(dpr, 0, 0, dpr, 0, 0); q.clearRect(0, 0, hw, 14); q.globalAlpha = on; wave(q, P - S / 2, P + S / 2, 7, to ? 5 : 2.6, 13, now / 1000, 1, "rgba(183,255,0,.2)", 6); wave(q, P - S / 2, P + S / 2, 7, to ? 5 : 2.6, 13, now / 1000, 1, "#b7ff00", 1.8);
    });
  })();

  /* ---- countries: a bolt from the globe (phones: from the circle into its facts) ---- */
  (function () {
    var m = $("[data-countries]"); if (!m || calm) return;
    m.addEventListener("lx-pick", function (e) {
      var b = $("img", e.target), g = $(".ct-globe", m), i = $("#ct-info", m).getBoundingClientRect(), q = mid(b);
      if (g.offsetWidth) { var c = mid(g); strike(c[0], c[1], q[0], q[1], { life: 460, w: 2.8, br: 4, hit: 26 }); strike(q[0], q[1], i.left + 40, i.top + 40, { life: 420, w: 2, hit: 14 }); }
      else strike(q[0], q[1] + 30, i.left + i.width * 0.5, i.top + 34, { life: 420, w: 2.6, br: 4, hit: 22 });
    });
  })();

  /* ---- Verum Agora: each step strikes the new sign in the example ---- */
  (function () {
    var m = $("[data-demo]"); if (!m || calm) return;
    m.addEventListener("lx-step", function (e) { var s = $(".s" + e.detail, m), i = $("i", e.target); if (!s) return; setTimeout(function () { var a = mid(i), r = s.getBoundingClientRect(); strike(a[0], a[1], r.left + 26, r.top + 14, { life: 420, w: 2.4, br: 3, hit: 20 }); }, 60); });
  })();

  if (!home) return;

  /* ---- header film: the end repeats the beginning, so a second copy fades in on identical pictures ---- */
  (function () {
    var a = $("video[data-turn]", home); if (!a || calm) return;
    var turn = +a.getAttribute("data-turn"), box = a.parentNode, b = a.cloneNode(true), busy = false, vis = true; b.removeAttribute("autoplay"); b.removeAttribute("poster"); b.className = "pl-vid next"; b.muted = a.muted = true; box.appendChild(b);
    function go(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    function tick() {
      if (!box.isConnected) return; if (!vis) return void (busy = false);
      if (!busy && a.currentTime >= turn) {
        busy = true; var from = a; b.currentTime = a.currentTime - turn; go(b);
        var show = function () { box.appendChild(b); void b.offsetWidth; b.classList.add("up"); setTimeout(function () { from.pause(); from.className = "pl-vid next"; from.currentTime = 0; b.className = "pl-vid"; a = b; b = from; busy = false; }, 560); };
        if ("requestVideoFrameCallback" in b) b.requestVideoFrameCallback(show); else setTimeout(show, 90);
      }
      requestAnimationFrame(tick);
    }
    $$("video", box).forEach(function (v) { v.addEventListener("ended", function () { if (v === a && !busy) { v.currentTime = 0; go(v); } }); });
    ["touchstart", "pointerdown", "scroll"].forEach(function (n) { addEventListener(n, function () { if (vis && a.paused && !busy) go(a); }, { passive: true }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { var was = vis; vis = e[0].isIntersecting; if (!vis) { a.pause(); b.pause(); } else { go(a); if (!was) requestAnimationFrame(tick); } }).observe(box);
    go(a); requestAnimationFrame(tick);
  })();
  /* ---- a touch on the globe draws one thin, quiet line of light ---- */
  var city = [[0.5, 0.2], [0.4, 0.5], [0.33, 0.3], [0.47, 0.36], [0.66, 0.66], [0.6, 0.33], [0.36, 0.64], [0.7, 0.4], [0.45, 0.7]]; // points on the globe
  function from(g) { var r = g.getBoundingClientRect(), c = city[Math.random() * city.length | 0]; return [r.left + r.width * c[0], r.top + r.height * c[1]]; }
  function shot(g, x, y, o) { var f = from(g); strike(f[0], f[1], x, y, o); }
  function flash(g) { if (calm) return; g.style.setProperty("--fl", 0.35); setTimeout(function () { g.style.setProperty("--fl", 0); }, 130); }
  var g1 = $(".hero-globe .planet", home), box = $(".hero-globe", home), t0 = 0;
  if (box && g1) {
    box.addEventListener("pointermove", function (e) { var n = performance.now(); if (n - t0 < 320) return; t0 = n; shot(g1, e.clientX, e.clientY, { life: 190, w: 1, br: 0, hit: 0, r: 0.1 }); });
    box.addEventListener("pointerdown", function (e) { t0 = performance.now(); shot(g1, e.clientX, e.clientY, { life: 300, w: 1.3, br: 1, hit: 3, r: 0.11 }); });
  }

  /* ---- the language lines switch the whole site; a strike turns the headline from white to green ---- */
  var h1 = $("#hero-h", home), tongues = $$(".x-tongues a", home), leaving = false;
  /* one line from every language button; the chosen language sends the current down to the next section */
  var lw = $(".x-lang", home), lsec = lw.nextElementSibling, lines = [], live = null, NS = "http://www.w3.org/2000/svg";
  lw.innerHTML = tongues.map(function () { return '<path class="g"/>'; }).join("") + '<g></g><rect class="pad" width="16" height="16"/>';
  function layLang() {
    var s = lw.getBoundingClientRect(), H0 = s.height, b = s.width * lw.dataset.b;
    lines = tongues.map(function (t, i) {
      var r = t.getBoundingClientRect(), x = r.left + r.width / 2 - s.left, y = r.bottom - 5 - s.top, e = b + (i - 2) * 9, L = H0 * 0.16 + i * 11, k = e > x ? 1 : -1, c = Math.min(10, Math.abs(e - x) / 2);
      return "M" + [x, y] + "V" + (L - c) + "L" + [x + k * c, L] + "H" + (e - k * c) + "L" + [e, L + c] + "V" + (H0 - 46) + "L" + [b, H0 - 28] + "V" + (H0 - 14);
    });
    $$(".g", lw).forEach(function (p, i) { p.setAttribute("d", lines[i]); }); var pad = $(".pad", lw); pad.setAttribute("x", b - 8); pad.setAttribute("y", H0 - 16);
    if (live) { live.d(lines[live.i]); }
  }
  function current(i) { // a lit line with its glow and its head
    var g = document.createElementNS(NS, "g"); g.innerHTML = '<path class="lg"/><path class="lit"/><circle class="hd" r="4"/>'; $("g", lw).appendChild(g);
    var ps = $$("path", g), hd = $("circle", g), len = 0, o = { i: i, g: g, on: 1,
      d: function (d) { ps.forEach(function (p) { p.setAttribute("d", d); }); len = ps[0].getTotalLength(); o.show(o.f, o.e); },
      show: function (f, e) { o.f = f; o.e = e; ps.forEach(function (p) { p.style.strokeDasharray = Math.max(0, (f - e) * len) + " " + len * 2; p.style.strokeDashoffset = -e * len; p.style.opacity = f > e ? 1 : 0; }); var q = ps[0].getPointAtLength(f * len); hd.setAttribute("cx", q.x); hd.setAttribute("cy", q.y); hd.style.opacity = f > 0 && f < 1 ? 1 : 0; } };
    o.f = o.e = 0; o.d(lines[i]); return o;
  }
  function arrive() {
    var pad = $(".pad", lw); pad.classList.add("on", "hit"); setTimeout(function () { pad.classList.remove("hit"); }, 260);
    if (!lsec.classList.contains("on")) { lsec.classList.add("on"); if (seen(pad)) { var m = mid(pad), t = $("h2", lsec).getBoundingClientRect(); strike(m[0], m[1], t.left + Math.min(t.width * 0.4, 300), t.top + t.height * 0.5, { life: 360, w: 2, br: 2, hit: 10 }); } }
  }
  function feedFrom(i) {
    if (live && live.i === i) return; layLang(); var old = live, now = live = current(i), t1 = performance.now(), D1 = 1150;
    if (calm) { if (old) old.g.remove(); now.show(1, 0); arrive(); return; }
    (function step(n) {
      var k = Math.max(0, Math.min(1, (n - t1) / D1)), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      now.show(e, now.e); if (old) old.show(old.f, Math.max(old.e, e));
      if (k < 1) requestAnimationFrame(step); else { if (old) old.g.remove(); if (live === now) arrive(); }
    })(t1);
  }
  function zap() {
    var r = $$("[data-p]", h1)[2].getBoundingClientRect();
    flash(g1); shot(g1, r.left + r.width * 0.6, r.top + r.height * 0.5, { life: 460, w: 3, br: 4, hit: 22 });
    setTimeout(function () { h1.classList.add("zap"); }, 70); setTimeout(function () { h1.classList.remove("zap"); }, 1900);
  }
  function mark(i) { tongues.forEach(function (x, j) { if (i === j) x.setAttribute("aria-current", "true"); else x.removeAttribute("aria-current"); }); feedFrom(i); }
  var own = Math.max(0, tongues.findIndex(function (b) { return b.hasAttribute("aria-current"); }));
  // the current runs down the chosen line while the header globe turns to the country, then the page opens in that language
  tongues.forEach(function (b, i) {
    b.addEventListener("click", function (e) {
      var go = $('.gsw a[lang="' + b.lang + '"]'); if (!go || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault(); e.stopPropagation(); if (leaving || i === own) return;
      // remember where the lines are on the screen at the moment the page changes
      go.addEventListener("click", function () { try { sessionStorage.setItem("lx-at", JSON.stringify({ l: b.lang, y: b.parentNode.getBoundingClientRect().top, t: Date.now() })); } catch (x) {} });
      leaving = true; mark(i); go.click();
    });
  });
  addEventListener("pageshow", function (e) { if (e.persisted && h1.isConnected) { leaving = false; mark(own); } });
  layLang(); if ("ResizeObserver" in window) new ResizeObserver(layLang).observe(home); if (document.fonts && document.fonts.ready) document.fonts.ready.then(layLang);
  if (window.LX_AT) { live = current(own); live.show(1, 0); arrive(); }
  else if ("IntersectionObserver" in window) { var li = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { li.disconnect(); if (!live) feedFrom(own); } }, { threshold: 0.35 }); li.observe(lw); } else feedFrom(own);
  if (!calm) var storm = setInterval(function () { if (!h1.isConnected) return clearInterval(storm); if (!document.hidden && !leaving && seen(h1)) zap(); }, 4600);

  /* ---- four switches ---- */
  var board = $(".x-board", home), scr = $(".x-scr", home), J = function (k) { return JSON.parse(board.getAttribute("data-" + k)); };
  var say = J("say"), best = J("best"), raw = J("raw"), trk = J("trk"), slots = $$("[data-s]", scr), codes = Object.keys(best), own2 = document.documentElement.lang, sl, si;
  function put(a) { slots.forEach(function (e, i) { if (a[i] === undefined) return; if (i < 3) melt(e, a[i]); else e.textContent = a[i]; }); }
  function tour() { clearInterval(sl); if (!calm) sl = setInterval(function () { if (seen(scr) && !document.hidden) { si = (si + 1) % codes.length; put(best[codes[si]]); } }, 3200); }
  si = Math.max(0, codes.indexOf(own2)); tour(); // all four start switched on
  $$(".x-sw button", home).forEach(function (b) {
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") !== "true", k = b.getAttribute("data-k"), r = scr.getBoundingClientRect();
      b.setAttribute("aria-pressed", String(on)); scr.classList.toggle("k-" + k, on);
      if (on) { var i = $("i", b).getBoundingClientRect(); strike(i.left + i.width / 2, i.top + 16, r.left + r.width * R(0.3, 0.7), Math.min(Math.max(r.top + r.height * 0.4, 90), H - 60), { life: 420, w: 2.8, br: 4, hit: 20 }); }
      if (k === "law") $("[data-trk]", scr).textContent = trk[on ? 1 : 0];
      if (k === "language") { if (on) { si = Math.max(0, codes.indexOf(own2)); put(best[codes[si]]); tour(); } else { clearInterval(sl); put(raw.concat(best[own2].slice(3))); } }
      var n = $$('.x-sw [aria-pressed="true"]', home).length, done = $(".x-done", home); $("p", done).textContent = say[n]; scr.classList.toggle("full", n === 4);
      if (n === 4) setTimeout(function () { var t = $(".btn", done).getBoundingClientRect(); r = scr.getBoundingClientRect(); strike(r.left, r.top, r.right, r.top, { w: 2, hit: 8, r: 0.05 }); strike(r.right, r.top, r.right, r.bottom, { w: 2, hit: 8, r: 0.05 }); strike(r.right - 80, r.bottom, t.left + t.width / 2, t.top + 20, { w: 2.6, hit: 24 }); }, 160);
    });
  });

  /* ---- projects: current runs along the frame ---- */
  $$(".x-job", home).forEach(function (j) {
    var f = $(".fr", j), p = $("path", j), on = false;
    function edge() { var w = f.clientWidth, h = f.clientHeight, c = [[0, 0], [w, 0], [w, h], [0, h], [0, 0]]; p.setAttribute("d", "M" + c.slice(1).map(function (q, i) { return jag(c[i][0], c[i][1], q[0], q[1], calm ? 0 : 0.012).filter(function (_, n) { return n % 3 === 0; }).concat([q]).map(function (v) { return v[0].toFixed(1) + " " + v[1].toFixed(1); }).join("L"); }).join("L") + "Z"); }
    function tick() { if (!on) return; edge(); if (!calm) setTimeout(tick, 70); }
    function go() { if (on) return; on = true; j.classList.add("live"); tick(); var r = f.getBoundingClientRect(); strike(r.left, r.top, r.right, r.top, { w: 1.6, br: 2, hit: 7, r: 0.04 }); strike(r.right, r.bottom, r.left, r.bottom, { w: 1.6, br: 2, hit: 7, r: 0.04 }); }
    function stop() { on = false; j.classList.remove("live"); }
    j.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") go(); }); j.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") stop(); }); j.addEventListener("focus", go); j.addEventListener("blur", stop);
    if (matchMedia("(hover:none)").matches && "IntersectionObserver" in window) new IntersectionObserver(function (a) { a[0].isIntersecting ? go() : stop(); }, { rootMargin: "-38% 0px -38% 0px" }).observe(j);
  });

  /* ---- the closing globe feeds the last button ---- */
  var g2 = $(".final .planet", home), lb = $(".final .btn-lime", home);
  if (!calm && g2 && lb) var feed = setInterval(function () { if (!lb.isConnected) return clearInterval(feed); if (document.hidden || !seen(lb) || !seen(g2)) return; var r = g2.getBoundingClientRect(), m = mid(lb); flash(g2); strike(r.left + r.width * R(0.35, 0.65), r.top + r.height * 0.16, m[0], m[1] + 24, { life: 420, w: 2.6, br: 4, hit: 16 }); }, 3800);
})();
