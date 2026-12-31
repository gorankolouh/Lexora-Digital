// Company apps, global incorporation, Verum Agora: texts in src/i18n/ventures.mjs, countries in src/i18n/countries.mjs
import { path, esc, fmt } from "../lib.mjs";
import { BOOKS, bookUrl, AGORA_URL } from "../config.mjs";
import { pageHero, head, features, steps, band, disclaimer, form, btn } from "../components.mjs";
import { planCard } from "./packages.mjs";
import AG from "../i18n/agora.mjs";
import TEXT, { COUNTRIES } from "../i18n/countries.mjs";

const plan = (p) => `<section class="section rule" aria-labelledby="v1"><div class="wrap">${head({ label: p.f[0], h2: p.f[1], lead: p.f[2], id: "v1" })}${features(p.f[3].map(([a, b], i) => ({ g: String(i + 1).padStart(2, "0"), t: a, p: b })), 3)}</div></section>`;
const way = (p) => `<section class="section trust" aria-labelledby="v2"><div class="wrap">${head({ label: p.s[0], h2: p.s[1], id: "v2" })}${steps(p.s[2])}${disclaimer(p.note)}</div></section>`;
// Rent or buy: also shown on the packages page
export const appPrices = (t, cls = "") => { const g = t.pages.apps.price; return `<section class="section pk ${cls}" id="apps" aria-labelledby="pk-apps"><div class="wrap">${head({ label: g.label, h2: g.h2, lead: g.lead, id: "pk-apps" })}<div class="plans n2">${g.plans.map((x) => planCard(t, x)).join("")}</div>${disclaimer(t.pages.packages.vat)}</div></section>`; };
const hero = (t, p, actions) => pageHero({ label: t.ui.prep, glyph: p.nav[2], h1: p.h1, lead: p.lead, crumbs: [[path(t, "home"), t.ui.home], [null, p.nav[0]]], actions });

export const venture = (key) => (t) => {
  const p = t.pages[key], href = path(t, "contact") + (p.opt ? `?service=${key}` : "");
  return [hero(t, p, [{ href, label: p.cta, primary: true }]), plan(p), p.price ? appPrices(t) : "", way(p), band({ h2: p.b[0], lead: p.b[1], actions: [{ href, label: p.cta, primary: true }] })].join("\n");
};

/* numbers in the notation of the page language: 12.5% → 12,5 % */
const num = (s, lang) => { if (lang === "en" || !s) return s; const x = s.replace(/[.,]/g, (m) => (m === "." ? "," : ".")); return lang === "nl" ? x : x.replace(/%/g, " %"); };

export function company(t) {
  const p = t.pages.company, v = TEXT[t.lang], f = v.form, cf = t.form.contact.f, l = t.lang;
  const dn = (iso) => new Intl.DisplayNames([l], { type: "region", style: iso === "HK" ? "short" : "long" }).of(iso), full = (x) => x.iso ? dn(x.iso) : v.my, short = (x) => v.short[x.c] || (x.c === "my" ? "Labuan" : full(x));
  const flag = (x, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="/assets/img/flags/${x.c}.webp" width="160" height="120" alt="" decoding="async">`;
  const rate = (x) => num(x.rate, l).replace(" / ", "/");
  const picks = COUNTRIES.map((x, i) => `<button type="button" class="ct" data-c="${x.c}" aria-pressed="${!i}" aria-controls="ct-info" style="--n:${i}" aria-label="${esc(full(x))}, ${esc(rate(x))}"><b${rate(x).length > 11 ? ' class="s two"' : rate(x).length > 7 ? ' class="s"' : ""}>${esc(rate(x)).replace("/", rate(x).length > 11 ? "/<br>" : "/")}</b>${flag(x)}<span>${esc(short(x))}</span>${x.tag ? `<small>${esc(v.tags[x.tag])}</small>` : ""}</button>`).join("");
  const cards = COUNTRIES.map((x, i) => `<div class="ci" data-c="${x.c}"${i ? " hidden" : ""}><h3>${flag(x)}<span>${esc(full(x))}</span></h3>
      <dl><div><dt>${esc(v.dt[0])}</dt><dd>${esc(x.form)}</dd></div><div><dt>${esc(v.dt[1])}</dt><dd>${esc(v.tax[x.c])}</dd></div><div><dt>${esc(v.dt[2])}</dt><dd>${esc(x.fee ? (l === "en" ? x.fee.replace(/^([\d.–]+) €$/, "€$1") : num(x.fee, l)) : v.none)}</dd></div></dl>
      ${btn("#ask", v.ask.replace("{c}", short(x)), true)}</div>`).join("");
  const book = BOOKS.find((b) => b.key === "atlas"), url = bookUrl(book, l), opts = [...COUNTRIES.map((x) => [x.c, full(x)]).sort((a, b) => a[1].localeCompare(b[1], l)), ["other", f.other], ["unsure", f.unsure]];
  const ask = form(t, { id: "company", title: f.title, intro: f.intro, submit: f.submit, consent: f.consent, success: f.success, subject: f.subject, fields: [
    { name: "country", label: f.f.country, type: "select", required: true, placeholder: cf.choose, options: opts },
    { name: "second_choice", label: f.f.second, type: "select", placeholder: cf.choose, options: opts },
    { name: "name", label: cf.name, required: true, autocomplete: "name" },
    { name: "email", label: cf.email, type: "email", required: true, autocomplete: "email", validate: "email" },
    { name: "lives_in", label: f.f.live, required: true, autocomplete: "country-name" },
    { name: "start", label: f.f.start, type: "select", placeholder: cf.choose, options: f.starts },
    { name: "message", label: f.f.plan, type: "textarea", required: true, rows: 4, placeholder: f.f.planPh, wide: true }] });
  return [
    hero(t, p, [{ href: "#countries", label: v.h2.replace(/[*]/g, ""), primary: true }, { href: "#ask", label: p.cta }]),
    `<section class="section rule cts" id="countries" aria-labelledby="ct-h"><div class="wrap">${head({ label: v.label, h2: v.h2, lead: v.lead, id: "ct-h" })}
      <div class="ct-map" data-countries><div class="ct-ring"><img class="ct-globe" src="/assets/img/books/globe-900.webp" width="900" height="900" alt="" loading="lazy" decoding="async">${picks}</div><div class="ct-info" id="ct-info" aria-live="polite">${cards}</div></div>
      ${disclaimer(v.src)}</div></section>`,
    `<section class="section trust" aria-labelledby="ct-b"><div class="wrap ct-book"><a class="ct-cover" href="${url}" rel="noopener"><img src="/assets/img/books/${book.img}-600.webp" srcset="/assets/img/books/${book.img}-600.webp 600w, /assets/img/books/${book.img}-1200.webp 1200w" sizes="(max-width:760px) 70vw, 380px" width="600" height="${book.h}" alt="The Incorporation Atlas, 2027 Edition" loading="lazy" decoding="async"></a>
      <div>${head({ label: v.book.label, h2: v.book.h2, lead: v.book.p, id: "ct-b" })}<ul class="tick">${v.book.list.map((x) => `<li>${fmt(x)}</li>`).join("")}</ul><p class="small dim">${esc(v.book.lang)} · Goran Kolouh</p><div class="hero-cta">${btn(url, v.book.buy, true)}${btn("/en/incorporation-atlas/", v.book.free)}</div></div></div></section>`,
    plan(p), way(p),
    `<section class="section" id="ask" aria-labelledby="ct-f"><div class="wrap contact-grid"><div>${head({ label: f.label, h2: f.h2, lead: f.lead, id: "ct-f" })}</div><div class="formcard">${ask}</div></div></section>`
  ].join("\n");
}

/* QR code for AGORA_URL/?app (made once, no script needed) */
const QR = `<svg viewBox="-2 -2 29 29" role="img" aria-label="QR: verumagora.eu"><path fill="#f6ffdc" d="M-2 -2h29v29h-29z"/><path fill="#000" d="M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM10 0h1v1h-1zM12 0h1v1h-1zM13 0h1v1h-1zM14 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM21 0h1v1h-1zM22 0h1v1h-1zM23 0h1v1h-1zM24 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM9 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM14 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM21 2h1v1h-1zM22 2h1v1h-1zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM11 3h1v1h-1zM13 3h1v1h-1zM14 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM21 3h1v1h-1zM22 3h1v1h-1zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM10 4h1v1h-1zM11 4h1v1h-1zM13 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM16 5h1v1h-1zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM21 6h1v1h-1zM22 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM8 7h1v1h-1zM9 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM0 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM9 8h1v1h-1zM10 8h1v1h-1zM11 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM17 8h1v1h-1zM18 8h1v1h-1zM21 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM0 9h1v1h-1zM1 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h1v1h-1zM9 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM21 9h1v1h-1zM22 9h1v1h-1zM23 9h1v1h-1zM0 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM14 10h1v1h-1zM15 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM21 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM2 11h1v1h-1zM4 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM16 11h1v1h-1zM17 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM24 11h1v1h-1zM1 12h1v1h-1zM4 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM24 12h1v1h-1zM0 13h1v1h-1zM1 13h1v1h-1zM2 13h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM7 13h1v1h-1zM9 13h1v1h-1zM10 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM19 13h1v1h-1zM23 13h1v1h-1zM0 14h1v1h-1zM4 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM18 14h1v1h-1zM19 14h1v1h-1zM20 14h1v1h-1zM21 14h1v1h-1zM23 14h1v1h-1zM24 14h1v1h-1zM0 15h1v1h-1zM2 15h1v1h-1zM3 15h1v1h-1zM5 15h1v1h-1zM9 15h1v1h-1zM10 15h1v1h-1zM12 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM21 15h1v1h-1zM22 15h1v1h-1zM24 15h1v1h-1zM0 16h1v1h-1zM5 16h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM8 16h1v1h-1zM9 16h1v1h-1zM13 16h1v1h-1zM15 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM22 16h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM11 17h1v1h-1zM13 17h1v1h-1zM16 17h1v1h-1zM20 17h1v1h-1zM0 18h1v1h-1zM1 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM12 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM16 19h1v1h-1zM20 19h1v1h-1zM0 20h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM6 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM13 20h1v1h-1zM15 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM22 20h1v1h-1zM0 21h1v1h-1zM2 21h1v1h-1zM3 21h1v1h-1zM4 21h1v1h-1zM6 21h1v1h-1zM9 21h1v1h-1zM10 21h1v1h-1zM11 21h1v1h-1zM13 21h1v1h-1zM15 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM23 21h1v1h-1zM24 21h1v1h-1zM0 22h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM9 22h1v1h-1zM13 22h1v1h-1zM14 22h1v1h-1zM16 22h1v1h-1zM17 22h1v1h-1zM21 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM17 23h1v1h-1zM18 23h1v1h-1zM19 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM0 24h1v1h-1zM1 24h1v1h-1zM2 24h1v1h-1zM3 24h1v1h-1zM4 24h1v1h-1zM5 24h1v1h-1zM6 24h1v1h-1zM8 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM16 24h1v1h-1zM18 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1z"/></svg>`;

// Verum Agora's own app icon and the buttons made from it
const AG_ICON = (size, cls = "") => `<img class="ag-ic${cls}" src="/assets/img/agora/icon.webp" width="${size}" height="${size}" alt="" decoding="async">`;
const appBtn = (href, label, primary = false) => `<a class="ag-btn${primary ? " on" : ""}" href="${href}">${AG_ICON(52)}<span><small>Verum Agora</small><b>${esc(label)}</b></span></a>`;
// Header film: starts silent (browsers block sound that starts by itself), the button plays it from the beginning with sound. Script: site.js
const agFilm = ([on, off, pause, play, alt]) => `<div class="ag-film" data-film><video muted playsinline autoplay preload="auto" width="1280" height="720" poster="/assets/img/agora/film-2.webp" aria-label="${esc(alt)}"><source src="/assets/video/verum-agora-2.mp4" type="video/mp4"></video>
    <div class="ag-ctl"><button type="button" data-snd data-on="${esc(on)}" data-off="${esc(off)}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="w" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="x" d="m16 9.500 5 5m0-5-5 5"/></svg><span>${esc(on)}</span></button><button type="button" data-pp data-pause="${esc(pause)}" data-play="${esc(play)}" aria-label="${esc(pause)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="ps" d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z"/><path class="pl" d="M7 4l13 8-13 8z"/></svg></button></div></div>`;
export function agora(t) {
  const p = AG[t.lang], d = p.demo, ap = p.app;
  const shot = (n, alt, cls = "") => `<figure class="ph${cls}"><img src="/assets/img/agora/${n}.webp" width="500" height="960" alt="Verum Agora: ${esc(alt)}" loading="lazy" decoding="async"><figcaption>${esc(alt)}</figcaption></figure>`;
  const demo = `<div class="ag-demo" data-demo data-s="1">
      <ol class="ag-steps">${d.steps.map(([a, b], i) => `<li><button type="button" data-n="${i + 1}" aria-pressed="${!i}"><i>${i + 1}</i><span><b>${esc(a)}</b><small>${esc(b)}</small></span></button></li>`).join("")}</ol>
      <p class="ag-cap">${esc(d.steps[0][1])}</p>
      <div class="ag-phone" aria-live="polite"><p class="ag-ex">${esc(d.ex)}</p><div class="ag-post"><header><span class="ag-av" aria-hidden="true">A</span><div><b>${esc(d.who)}</b><small>${esc(d.when)}</small></div></header><p class="ag-txt">${esc(d.post).replace("900", '<mark>900</mark>')}</p><span class="ag-tag">${esc(d.kind)}</span></div>
        <ul class="ag-src s2">${d.src.map((x) => `<li><b>${esc(x)}</b><small>${esc(d.con)}</small></li>`).join("")}</ul>
        <div class="ag-sig am s3"><b>${esc(d.amber)}</b><p>${esc(d.cmp)}</p><span class="ag-bar"><i></i><i></i></span></div>
        <div class="ag-sig rd s4"><b>${esc(d.red)}</b><p>${esc(d.fix)}</p></div></div></div>`;
  const keys = ["android", "ios", "pc"];
  return [
    pageHero({ label: p.label, badge: `<div class="ag-app rise d1">${AG_ICON(132, " big")}<div><b>Verum Agora</b><span>${esc(p.label)}</span></div></div>`, h1: p.h1, lead: p.lead, crumbs: [[path(t, "home"), t.ui.home], [null, "Verum Agora"]], film: agFilm(p.film),
      actions: [{ html: appBtn(`${AGORA_URL}/signup`, p.join, true) }, { html: appBtn("#app", p.get) }] }),
    `<section class="section rule" aria-labelledby="ag-h"><div class="wrap">${head({ label: p.how[0], h2: p.how[1], lead: p.how[2], id: "ag-h" })}${demo}</div></section>`,
    `<section class="section trust ag-get" id="app" aria-labelledby="ag-a"><div class="wrap">${head({ label: ap[0], h2: ap[1], lead: ap[2], id: "ag-a" })}
      <div class="ag-inst" data-tabs><div><div class="ag-tabs" role="group" aria-label="${esc(ap[0])}">${keys.map((k, i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${esc(ap[3][k][0])}</button>`).join("")}</div>
        ${keys.map((k, i) => `<ol class="ag-how" data-k="${k}"${i ? " hidden" : ""}>${ap[3][k][1].map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`).join("")}
        <div class="hero-cta">${appBtn(`${AGORA_URL}/?app`, p.get, true)}</div></div>
        <div class="ag-qr"><a href="${AGORA_URL}/?app">${QR}</a><p>${esc(ap[5])}</p></div></div></div></section>`,
    `<section class="section" aria-labelledby="ag-l"><div class="wrap">${head({ label: p.look[0], h2: p.look[1], id: "ag-l" })}<div class="ag-look">${shot("start", p.look[2][0])}${shot("subjects", p.look[2][1])}${shot("join", p.look[2][2])}</div></div></section>`,
    `<section class="section rule" aria-labelledby="ag-f"><div class="wrap">${head({ label: p.f[0], h2: p.f[1], lead: p.f[2], id: "ag-f" })}${features(p.f[3].map(([a, b], i) => ({ g: String(i + 1).padStart(2, "0"), t: a, p: b })), 3)}</div></section>`,
    `<section class="section trust" aria-labelledby="ag-e"><div class="wrap">${head({ label: p.eu[0], h2: p.eu[1], lead: p.eu[2], id: "ag-e" })}${steps(p.eu[3])}</div></section>`,
    band({ h2: p.b[0], lead: p.b[1], actions: [{ html: appBtn(`${AGORA_URL}/signup`, p.join, true) }, { href: `${AGORA_URL}/login`, label: p.login }] })
  ].join("\n");
}
