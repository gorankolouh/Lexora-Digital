/* LEXORA DIGITAL — the turning earth. Drawn live, so it has no first and no last frame.
   One small map (made from the studio's own globe film), one shader, one thin layer for the light trails. No dependencies.
   Rests while off screen; stands still when the visitor asks for less motion. */
(function () {
  "use strict";
  var calm = matchMedia("(prefers-reduced-motion:reduce)").matches, T0 = performance.now(), TURN = 96, TILT = -0.08, START = -0.4, RAD = 0.468;
  var VS = "#version 300 es\nin vec2 a;out vec2 p;uniform vec2 s;void main(){p=a*s;gl_Position=vec4(a,0.,1.);}";
  var FS = "#version 300 es\nprecision highp float;in vec2 p;out vec4 o;uniform sampler2D m;uniform float l,t,px;const float PI=3.14159265;" +
    "void main(){float r=length(p);vec3 c=vec3(0.);float rim=exp(-max(r-1.,0.)*26.)*step(1.,r);float side=.35+.65*smoothstep(.5,-.9,p.x+p.y*-.25);" +
    "if(r<1.){float z=sqrt(1.-r*r),ct=cos(t),st=sin(t);float Y=p.y*ct+z*st,Z=z*ct-p.y*st;float la=asin(clamp(Y,-1.,1.)),u=(atan(p.x,Z)+l)/(2.*PI)+.5;" +
    "float a=fract(u),b=fract(u+.5);vec2 dx=vec2(abs(dFdx(a))<abs(dFdx(b))?dFdx(a):dFdx(b),-dFdx(la)/PI),dy=vec2(abs(dFdy(a))<abs(dFdy(b))?dFdy(a):dFdy(b),-dFdy(la)/PI);" +
    "float v=textureGrad(m,vec2(u,.5-la/PI),dx*.8,dy*.8).r;v=clamp((v-.06)*1.42,0.,1.);v=pow(v,1.12);float sh=mix(.32,1.,smoothstep(0.,.62,z))*(1.-.35*smoothstep(-.2,1.1,p.x-p.y*.35));v*=sh;" +
    "c=mix(vec3(.69,1.,0.)*v*1.12,vec3(.93,1.,.66),smoothstep(.6,1.,v)*.8);c+=vec3(.5,.86,0.)*pow(1.-z,4.5)*.62*side;}" +
    "c+=vec3(.5,.86,0.)*rim*.4*side*smoothstep(1.066,1.0,r);float e=smoothstep(1.-px,1.+px,r);o=vec4(c,1.);}";
  /* routes on the ground (degrees) and rings around the globe */
  var RT = [[-74, 40, -0.1, 51], [4, 51, 28, -26], [-46, -23, 13, 52], [-99, 19, -58, -34], [8, 47, 55, 25], [55, 25, 103, 1], [103, 1, 151, -34], [139, 35, -122, 37], [77, 28, 139, 35], [-122, 37, -74, 40], [-70, -33, -46, -23], [151, -34, -158, 21]];
  var RING = [[1.06, 0.5, 0.35, 17], [1.12, -0.95, 0.9, 23], [1.09, 1.25, -0.4, 29]];
  function vec(lo, la) { lo *= Math.PI / 180; la *= Math.PI / 180; return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]; }
  var ARC = RT.map(function (r, i) {
    var a = vec(r[0], r[1]), b = vec(r[2], r[3]), w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), P = [];
    for (var k = 0; k <= 44; k++) { var f = k / 44, x = Math.sin((1 - f) * w) / Math.sin(w), y = Math.sin(f * w) / Math.sin(w), h = 1 + 0.16 * w * f * (1 - f); P.push([(a[0] * x + b[0] * y) * h, (a[1] * x + b[1] * y) * h, (a[2] * x + b[2] * y) * h]); }
    return { P: P, d: 7 + (i * 1.7) % 5, o: i * 2.3 };
  });

  function start(box) {
    var gc = box.querySelector(".pl-gl"), fc = box.querySelector(".pl-fx"), g = gc && gc.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" }), x = fc && fc.getContext("2d");
    if (!g || !x) return;
    var U = {};
    function sh(t, s) { var q = g.createShader(t); g.shaderSource(q, s); g.compileShader(q); return q; }
    var pr;
    function program() {
    pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return false;
    g.useProgram(pr); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, "a"); g.vertexAttribPointer(g.getAttribLocation(pr, "a"), 2, g.FLOAT, false, 0, 0);
 ["s", "l", "t", "px"].forEach(function (n) { U[n] = g.getUniformLocation(pr, n); }); return true;
    }
    var q = 1, avg = 16, lastT = 0, held = 0; // q: sharpness, lowered by itself on a slow device
    var W = 0, H = 0, D = 1, ready = false, on = false, busy = false, lost = false;
    function size() { D = Math.min(devicePixelRatio || 1, matchMedia("(hover:none)").matches ? 1.5 : 2) * q; W = box.clientWidth; H = box.clientHeight; if (!W) return; [gc, fc].forEach(function (c) { c.width = Math.round(W * D); c.height = Math.round(H * D); }); if (ready && !on) draw(performance.now()); }
    function dot(q, s, al) { x.globalAlpha = al * 0.22; x.fillStyle = "#b7ff00"; x.beginPath(); x.arc(q[0], q[1], s * 3.4, 0, 7); x.fill(); x.globalAlpha = al * 0.5; x.beginPath(); x.arc(q[0], q[1], s * 1.8, 0, 7); x.fill(); x.globalAlpha = al; x.fillStyle = "#f6ffdc"; x.beginPath(); x.arc(q[0], q[1], s, 0, 7); x.fill(); }
    function draw(now) {
      var t = calm ? 0 : (now - T0) / 1000, lon = START - t * 2 * Math.PI / TURN, R = H * RAD;
      g.viewport(0, 0, gc.width, gc.height); g.uniform2f(U.s, W / 2 / R, H / 2 / R); g.uniform1f(U.l, lon % (2 * Math.PI)); g.uniform1f(U.t, TILT); g.uniform1f(U.px, 1 / (R * D)); g.drawArrays(g.TRIANGLES, 0, 3);
      x.setTransform(D, 0, 0, D, W / 2 * D, H / 2 * D); x.clearRect(-W / 2, -H / 2, W, H); x.lineCap = "round"; x.globalCompositeOperation = "lighter";
      var cl = Math.cos(lon), sl = Math.sin(lon), ct = Math.cos(TILT), st = Math.sin(TILT), k0 = R / 330;
      function put(v) { var X = v[0] * cl - v[2] * sl, Z = v[2] * cl + v[0] * sl; return [X * R, -(v[1] * ct - Z * st) * R, Z * ct + v[1] * st]; }
      function vis(q) { return q[2] > 0 || q[0] * q[0] + q[1] * q[1] > R * R; }
      ARC.forEach(function (a) {
        var f = ((t + a.o) / a.d) % 1, head = f * 1.45, fade = Math.min(1, f * 8, (1 - f) * 6), n = a.P.length - 1, from = Math.max(0, Math.ceil((head - 0.5) * n)), to = Math.min(n, Math.floor(head * n)), tip = null;
        x.strokeStyle = "#d3ff66"; x.lineWidth = 1.3 * k0 + 0.3;
        for (var b = 0; b < 5; b++) { var i0 = from + Math.floor((to - from) * b / 5), i1 = from + Math.floor((to - from) * (b + 1) / 5), pen = false; if (i1 <= i0) continue; x.globalAlpha = Math.max(0.03, (b + 0.8) / 5) * fade * 0.95; x.beginPath(); for (var i = i0; i <= i1; i++) { var q = put(a.P[i]); if (vis(q)) { if (pen) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); pen = true; } else pen = false; tip = q; } x.stroke(); }
        if (tip && head < 1 && vis(tip)) dot(tip, 1.5 * k0 + 0.6, fade);
      });
      RING.forEach(function (r, j) {
        var ph = t * 2 * Math.PI / r[3] + j * 2, ci = Math.cos(r[1]), si = Math.sin(r[1]), cn = Math.cos(r[2]), sn = Math.sin(r[2]);
        function at(a) { var X = Math.cos(a), Y = Math.sin(a) * si, Z = Math.sin(a) * ci; return [(X * cn - Y * sn) * r[0] * R, (X * sn + Y * cn) * r[0] * R, Z]; }
        x.strokeStyle = "#b7ff00"; x.lineWidth = 0.9 * k0 + 0.25;
        [[0, 3, 0.7], [3, 7, 0.52], [7, 12, 0.36], [12, 20, 0.24], [20, 64, 0.14]].forEach(function (s) { var pen = false; x.globalAlpha = s[2]; x.beginPath(); for (var i = s[0]; i <= s[1]; i++) { var q = at(ph - i / 64 * 6.2832); if (vis(q)) { if (pen) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); pen = true; } else pen = false; } x.stroke(); });
        var d = at(ph); if (vis(d)) dot(d, 1.9 * k0 + 0.7, 1);
      });
      x.globalAlpha = 1;
    }
    function loop(now) { if (!on || lost || !box.isConnected) { busy = false; lastT = 0; return; } if (lastT) { avg += (Math.min(100, now - lastT) - avg) * 0.06; if (avg > 23 && ++held > 40 && q > 0.5) { q *= 0.75; held = 0; avg = 16; size(); } else if (avg <= 23) held = 0; } lastT = now; draw(now); requestAnimationFrame(loop); }
    function go() { if (on && ready && !busy && !calm) { busy = true; requestAnimationFrame(loop); } }
    gc.addEventListener("webglcontextlost", function (e) { e.preventDefault(); lost = true; box.classList.remove("live"); });
    var idle = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 1500 }); } : function (f) { setTimeout(f, 60); };
    var map = new Image(), asked = false; map.decoding = "async";
    // download, unpack, compile and upload one after the other, so no single step holds up scrolling
    function prepare() { if (asked) return; asked = true; map.onload = function () { var up = function (pic) { idle(function () { if (program()) idle(function () { show(pic); }); }); }; if (window.createImageBitmap) createImageBitmap(map).then(up, function () { up(map); }); else up(map); }; map.src = box.getAttribute("data-map"); }
    function show(pic) {
      g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, pic); g.generateMipmap(g.TEXTURE_2D);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.REPEAT); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      var af = g.getExtension("EXT_texture_filter_anisotropic"); if (af) g.texParameterf(g.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      ready = true; size(); draw(performance.now()); box.classList.add("live"); go();
    }
    size(); addEventListener("resize", size);
    var want = prepare; if (document.readyState === "complete") setTimeout(function () { idle(prepare); }, 900); else addEventListener("load", function () { setTimeout(function () { idle(prepare); }, 900); });
    if ("IntersectionObserver" in window) { new IntersectionObserver(function (e) { if (e[0].isIntersecting) want(); }, { rootMargin: "700px" }).observe(box); new IntersectionObserver(function (e) { on = e[0].isIntersecting; go(); }).observe(box); }
    else { want(); on = true; }
    box._end = function () { on = false; lost = true; var e = g.getExtension("WEBGL_lose_context"); if (e) e.loseContext(); };
    box._frame = function (sec) { T0 = 0; draw(sec * 1000); };
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-map]"), start);
})();
