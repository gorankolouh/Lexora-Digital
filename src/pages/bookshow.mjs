// Shop: turning 3D books, wall of all covers, "look inside". Texts: src/i18n/bookshow.mjs, script: assets/js/books.js, styles: assets/css/books.css
import { esc, fmt } from "../lib.mjs";
import { BOOKS, bookUrl, FEATURED_BOOK } from "../config.mjs";
import TEXT, { SHORT, INSIDE } from "../i18n/bookshow.mjs";

// order of the show; German books first on the German page
const ORDER = ["importer", "en", "atlas", "de", "ki", "china", "pflichten", "gf"], ORDER_DE = ["pflichten", "de", "ki", "china", "gf", "importer", "en", "atlas"];
const list = (t) => { const o = t.lang === "de" ? ORDER_DE : ORDER; return [...o.map((k) => BOOKS.find((b) => b.key === k)).filter(Boolean), ...BOOKS.filter((b) => !o.includes(b.key))]; };
const H = (x) => x.h || 848;

export function bookShow(t) {
  const p = t.pages.shop, b = p.books, v = TEXT[t.lang], rank = `${p.feat.rank} (${p.feat.note}).`;
  const data = list(t).map((x) => { const it = b.items[x.key]; return { k: x.key, img: x.img, r: +(H(x) / 600).toFixed(4), l: x.lang || x.key, t: SHORT[x.key] || it.t, m: `${it.lang} · ${b.formats[x.fmt || "paperback"]}`, d: v.d[x.key] || it.s, ...(x.key === FEATURED_BOOK ? { b: rank } : {}), u: bookUrl(x, t.lang), ...(INSIDE[x.key] || { foot: `${SHORT[x.key] || it.t}`, own: 1, p: [[v.covers, 0, it.s.split(" · ")]] }) }; });
  const a = data[0], json = JSON.stringify({ books: data, ui: v }).replace(/</g, "\\u003c");
  return `<section class="bx" data-bx aria-labelledby="bx-h">
  <div class="bx-g"><div class="bx-txt"><h1 class="bx-h1" id="bx-h">${fmt(p.hero.h1)}</h1><h2 id="bx-title" lang="${a.l}">${esc(a.t)}</h2><p class="bx-m" id="bx-meta">${esc(a.m)}</p><p class="bx-d" id="bx-desc">${esc(a.d)}</p>
    <div class="bx-acts"><a class="bx-b on" id="bx-buy" href="${a.u}" rel="noopener">${esc(b.buy)}</a><button class="bx-b" type="button" id="bx-look">${esc(v.look)}</button></div></div>
  <div class="bx-sw" role="group" aria-label="${esc(v.show)}"><div class="bx-stage" id="bx-stage"><div class="bk3" id="bx-big" style="--r:${a.r}"><img class="f" src="/assets/img/books/${a.img}-1200.webp" width="1200" height="${Math.round(1200 * a.r)}" alt="${esc(a.t)}" fetchpriority="high"><i class="s"><b>${esc(a.t)}</b></i><i class="p"></i><i class="b"></i></div></div><canvas id="bx-gl" aria-hidden="true"></canvas>
    <button type="button" id="bx-prev" aria-label="${esc(v.prev)}">←</button><span id="bx-count">1 / ${data.length}</span><button type="button" id="bx-next" aria-label="${esc(v.next)}">→</button><button type="button" id="bx-hold" aria-label="${esc(v.stop)}">❚❚</button></div></div>
</section>
<dialog class="bx-dlg" id="bx-dlg" aria-labelledby="bx-dt"><div class="dh"><b id="bx-dt"></b><button type="button" id="bx-close" aria-label="${esc(v.close)}">×</button></div><div class="desk" id="bx-desk"><div class="open" id="bx-open"></div></div><div class="df"><a class="bx-b on" id="bx-dbuy" href="${a.u}" rel="noopener">${esc(b.buy)}</a><button type="button" id="bx-pp" aria-label="←">←</button><span id="bx-pc" aria-live="polite"></span><button type="button" id="bx-pn" aria-label="→">→</button></div></dialog>
<script type="application/json" id="bx-data">${json}</script>`;
}

export function bookWall(t) {
  const p = t.pages.shop, b = p.books, v = TEXT[t.lang];
  return `<p class="bx-hint">${esc(v.wall)}</p><div class="bx-wall">${list(t).map((x) => { const it = b.items[x.key], n = SHORT[x.key] || it.t, l = x.lang || x.key;
    return `<article class="bx-cell"><button class="bx-cv" type="button" data-k="${x.key}" aria-label="${esc(v.open.replace("{t}", n))}"><img src="/assets/img/books/${x.img}-600.webp" width="600" height="${H(x)}" alt="" loading="lazy" decoding="async"></button><div class="bx-bd"><h3 lang="${l}">${esc(n)}</h3><p>${esc(it.lang)}, ${esc(b.formats[x.fmt || "paperback"])}</p>${x.key === FEATURED_BOOK ? `<p class="bx-rank">${esc(p.feat.rank)}<br>${esc(p.feat.note)}</p>` : ""}<a class="bx-b on" href="${bookUrl(x, t.lang)}" rel="noopener" aria-label="${esc(`${b.buy}: ${n}`)}">${esc(b.buy)}</a></div></article>`; }).join("")}</div>`;
}
