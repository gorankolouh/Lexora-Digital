import { articleCard } from "./article.mjs";
import { esc, fmt, path, icon } from "../lib.mjs";
import { globeCanvas } from "../layout.mjs";
import VOLT from "../i18n/volt.mjs";
import { wire } from "./scenes.mjs";

const ml = (s, cls = "") => `<p class="ml ${cls}">${esc(s)}</p>`;

// the headline: [line 1, line 2 before the accent, accent]
const headline = (t) => { const [a, b] = t.home.hero.h1, m = b.match(/^(.*?)\*(.+?)\*$/); return [a, m[1], m[2]]; };
// attribute-safe JSON
const data = (o) => esc(JSON.stringify(o)).replace(/'/g, "&#39;");

// After a tap on a language line the page opens with these lines at the same height of the screen. It runs before the first paint
// (layout.mjs holds the paint until #lx-end) and corrects itself while fonts load, until the visitor scrolls.
const keepPlace = `<script>(function(){try{var at=JSON.parse(sessionStorage.getItem("lx-at"));sessionStorage.removeItem("lx-at");if(!at||at.l!==document.documentElement.lang||Date.now()-at.t>15000)return;var e=document.querySelector(".x-tongues"),off=false,stop=function(){off=true},pin=function(){if(!off)scrollBy({top:e.getBoundingClientRect().top-at.y,behavior:"instant"})};window.LX_AT=1;history.scrollRestoration="manual";["touchstart","wheel","keydown","pointerdown"].forEach(function(n){addEventListener(n,stop,{passive:true,once:true})});pin();document.fonts.ready.then(pin);addEventListener("load",function(){pin();setTimeout(function(){pin();stop();history.scrollRestoration="auto"},300)})}catch(x){}})()</script><i id="lx-end" hidden></i>`;

export default function home(t) {
  const h = t.home, v = VOLT[t.lang], H = headline(t);
  const best = Object.fromEntries(Object.entries(VOLT).map(([c, d]) => [c, d.best]));

  const hero = `<section class="hero x-hero" aria-labelledby="hero-h">
  <div class="hero-globe">${globeCanvas({ cls: "pl-hero", film: true })}</div>
  <div class="wrap hero-in">
    <div class="hero-txt">
      <p class="ml rise d1"><span>${h.hero.eyebrow.split(" · ").map((x, i) => i ? `<span class="hide-s"> · ${esc(x)}</span>` : esc(x)).join("")}</span></p>
      <h1 class="display" id="hero-h"><span class="ln"><span class="lni d2" data-p>${esc(H[0])}</span></span><span class="ln"><span class="lni d3"><span data-p>${esc(H[1])}</span><span class="serif accent" data-p>${esc(H[2])}</span></span></span></h1>
      <p class="lead rise d4">${esc(h.hero.lead)}</p>
      <div class="hero-cta rise d5">
        <a class="btn btn-lime" href="#work">${esc(h.hero.cta1)}<span class="arr">${icon("arrow", 14, 2)}</span></a>
        <a class="btn btn-ghost" href="${path(t, "contact")}">${esc(h.hero.cta2)}</a>
      </div>
      <div class="x-tongues rise d6" role="group" aria-label="${esc(t.ui.language)}">${Object.entries(t.__all).map(([c, d]) => `<a href="${path(d, "home")}" lang="${c}" hreflang="${c}" data-lang="${c}"${c === t.lang ? ' aria-current="true"' : ""}>${c.toUpperCase()}</a>`).join("")}</div>
    </div>
  </div>
</section>`;

  const art = `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="x-sky" x2="0" y2="1"><stop stop-color="#0b1a03"/><stop offset="1" stop-color="#5d9a06"/></linearGradient></defs><rect width="400" height="250" fill="url(#x-sky)"/><circle cx="270" cy="160" r="62" fill="#e4ff94"/><path d="M0 250V205l60-30 46 26 60-52 70 60 50-22 114 40v23z" fill="#0a1703"/><rect y="250" width="400" height="170" fill="#0c1d03"/><g stroke="#d5ff6a" stroke-width="5" stroke-linecap="round"><path d="M222 274h98M236 296h70M214 320h112M246 344h50M232 370h80"/></g><path d="M70 300h120l-20 34H92z" fill="#f2ffd6"/><path d="M128 292V196l54 88z" fill="#b7ff00"/><path d="M120 292V214l-40 70z" fill="#7fc400"/></svg>`;
  const cards = h.disc.cards;
  const power = `<section class="section x-sec x-pw" id="power" aria-labelledby="pw-h">
  <div class="wrap">
    <div class="head"><h2 class="h2" id="pw-h">${fmt(v.h2)}</h2><p class="lead">${esc(v.lead)}</p></div>
    <div class="x-board" data-say="${data(v.say)}" data-best="${data(best)}" data-raw="${data(v.raw)}" data-trk="${data([v.bad, v.ok])}">
      <div class="x-sw">${cards.map((c) => `<button type="button" aria-pressed="true" data-k="${c.key}"><i aria-hidden="true"></i><span><b>${esc(c.word)}</b><small>${esc(c.title)}</small></span></button>`).join("")}</div>
      <div class="x-scr full ${cards.map((c) => "k-" + c.key).join(" ")}">
        <div class="x-bar"><span>${esc(v.sample)}</span><b data-trk>${esc(v.ok)}</b></div>
        <div class="x-site">
          <div class="n"><u>Marin</u>${v.nav.map((x) => `<u>${esc(x)}</u>`).join("")}</div>
          <div class="c"><p class="t" data-s>${esc(v.best[0])}</p><p class="p" data-s>${esc(v.best[1])}</p><span class="k" data-s>${esc(v.best[2])}</span></div>
          <div class="art">${art}</div>
          <div class="ck">${v.tr.map((x) => `<span>${esc(x)}</span>`).join("")}</div>
          <div class="cb"><span data-s>${esc(v.best[3])}</span><div><span data-s>${esc(v.best[4])}</span><span data-s>${esc(v.best[5])}</span></div></div>
        </div>
      </div>
    </div>
    <div class="x-done"><p aria-live="polite">${esc(v.say[4])}</p><a class="btn btn-lime" href="${path(t, "contact")}?service=web">${esc(v.cta)}<span class="arr">${icon("arrow", 14, 2)}</span></a></div>
    <nav class="x-links" aria-label="${esc(t.ui.services)}">${cards.map((c) => `<a class="link" href="${path(t, c.route || c.key)}">${esc(c.link)} ${icon("arrow", 15, 1.8)}</a>`).join("")}</nav>
  </div>
</section>`;

  // client work first
  const order = ["production-hub", "visabridge", "equalfaith-europe"], items = order.map((k) => h.work.items.find((x) => x.slug === k)).filter(Boolean);
  const work = `<section class="section x-sec x-pw" id="work" aria-labelledby="work-h">
  <div class="wrap">
    <div class="head"><h2 class="h2" id="work-h">${fmt(h.work.h2)}</h2><p class="lead">${esc(h.work.p)}</p></div>
    <div class="x-jobs">${items.map((w, i) => `
      <a class="x-job" href="${path(t, "work")}${w.slug}/"><div class="fr"><img src="/assets/img/work/${w.img}-card-900.webp" srcset="/assets/img/work/${w.img}-card-900.webp 900w, /assets/img/work/${w.img}-card-1600.webp 1600w" sizes="(max-width:820px) 92vw, ${i ? "36vw" : "58vw"}" width="1600" height="1200" alt="${esc(w.alt)}" loading="lazy" decoding="async"><svg aria-hidden="true"><path/></svg></div><div class="m"><h3>${esc(w.title)}</h3><span>${esc(w.cat)}</span></div></a>`).join("")}
    </div>
    <p class="x-more"><a class="link" href="${path(t, "work")}">${esc(h.work.all)} ${icon("arrow", 15, 1.8)}</a></p>
  </div>
</section>`;

  const cb = h.checkBand;
  const checkBand = `<section class="cband" aria-labelledby="cb-h">
  <div class="wrap cband-in reveal">
    <div><p class="ml">${esc(cb.label)}</p><h2 class="h2" id="cb-h">${fmt(cb.h2)}</h2><p class="lead">${fmt(cb.lead)}</p></div>
    <div class="cband-r">
      <p class="price"><b>${esc(cb.priceFree)}</b><span>${esc(cb.free)}</span></p>
      <p class="price hl"><b>${esc(cb.priceFix)}</b><span>${esc(cb.fix)}</span></p>
      <a class="btn btn-lime" href="${path(t, "check")}">${esc(cb.cta)}<span class="arr">${icon("arrow", 14, 2)}</span></a>
      ${t.pages.packages ? `<a class="link" href="${path(t, "packages")}">${esc(v.prices)} ${icon("arrow", 15, 1.8)}</a>` : ""}
    </div>
  </div>
</section>`;

  const process = `<section class="section" aria-labelledby="proc-h">
  <div class="wrap">
    <div class="head">
      ${ml(h.process.label)}
      <h2 class="h2 reveal" id="proc-h">${fmt(h.process.h2)}</h2>
      <p class="lead reveal d1">${esc(h.process.lead)}</p>
    </div>
    <ol class="steps">${h.process.steps.map(([a, b], i) => `
      <li class="step${i ? ` d${Math.min(i, 3)}` : ""}"><span class="n" aria-hidden="true"></span><p class="k">${String(i + 1).padStart(2, "0")}</p><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join("")}
    </ol>
  </div>
</section>`;

  const journal = `<section class="section rule" aria-labelledby="jr-h">
  <div class="wrap">
    <div class="head">
      ${ml(h.journal.label)}
      <h2 class="h2 reveal" id="jr-h">${fmt(h.journal.h2)}</h2>
      <p class="lead reveal d1">${esc(h.journal.lead)}</p>
      <a class="link reveal d2" href="${path(t, "journal")}">${esc(t.pages.journal.article.all)} ${icon("arrow", 15, 1.8)}</a>
    </div>
    <div class="posts">${t.articles.slice(0, 3).map((a, i) => articleCard(t, a, i)).join("")}
    </div>
  </div>
</section>`;

  const about = `<section class="section rule" aria-labelledby="ab-h">
  <div class="wrap">
    <div class="about-grid">
      <figure class="founder reveal"><img src="/assets/img/art/founder-640.webp" srcset="/assets/img/art/founder-640.webp 640w, /assets/img/art/founder-1086.webp 1086w" sizes="(max-width:960px) 90vw, 40vw" width="1086" height="1448" alt="${esc(t.pages.about.photoAlt)}" loading="lazy" decoding="async"><figcaption><b>${esc(t.pages.about.photoCap)}</b><span>${esc(t.pages.about.photoLine)}</span></figcaption></figure>
      <div class="r">${ml(h.about.label, "plain")}<h2 class="h2 reveal" id="ab-h" style="margin-top:28px">${fmt(h.about.h2)}</h2>
        <div class="reveal d1" style="margin-top:28px">${h.about.p.map((p) => `<p class="body">${esc(p)}</p>`).join("")}<a class="link" href="${path(t, "about")}">${esc(h.about.link)} ${icon("arrow", 15, 1.8)}</a></div></div>
    </div>
    <ul class="values reveal">${h.about.values.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ul>
  </div>
</section>`;

  const final = `<section class="final x-pw" aria-labelledby="fin-h">
  <div class="wrap">
    <p class="ml reveal">${esc(h.final.label)}</p>
    <h2 class="h2" id="fin-h">${fmt(h.final.h2)}</h2>
    <p class="lead reveal">${esc(h.final.lead)}</p>
    <div class="hero-cta reveal">
      <a class="btn btn-lime" href="${path(t, "contact")}#project">${esc(h.final.cta1)}<span class="arr">${icon("arrow", 14, 2)}</span></a>
      <a class="btn btn-ghost" href="${path(t, "contact")}">${esc(h.final.cta2)}</a>
    </div>
  </div>
  <div class="final-globe">${globeCanvas({ lazy: true, quiet: true })}</div>
</section>`;

  return `<div class="x-home">${[hero, `<svg class="x-wire x-lang" data-b="0.115" aria-hidden="true"></svg>`, power, wire(0.12, 0.84), work, wire(0.84, 0.3), checkBand, process, about, journal, wire(0.3, 0.5), final].join("\n")}</div>${keepPlace}`;
}
