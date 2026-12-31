// Packages & prices — texts and prices in src/i18n/packages.mjs
import { esc, fmt, path } from "../lib.mjs";
import { appPrices } from "./ventures.mjs";
import { pageHero, head, faq, band, disclaimer, btn } from "../components.mjs";

export const planCard = (t, x) => { const p = t.pages.packages, contact = path(t, "contact"); return `<article class="plan${x.hl ? " hl" : ""} reveal">
      <header>${x.badge ? `<p class="pbadge">${esc(p.popular)}</p>` : ""}<h3 class="pname">${esc(x.name)}</h3><p class="price"><b>${esc(x.price)}</b><span>${esc(x.unit)}</span></p><p class="pdesc">${fmt(x.p)}</p></header>
      <div class="pcols one"><div><h4>${esc(p.incl)}</h4><ul class="tick">${x.incl.map((l) => `<li>${fmt(l)}</li>`).join("")}</ul></div></div>
      <footer>${btn(x.check ? path(t, "check") : `${contact}?service=${x.svc}`, x.cta, !!x.hl)}</footer></article>`; };

export function packages(t) {
  const p = t.pages.packages, contact = path(t, "contact");
  const group = (k, cls) => { const g = p[k];
    return `<section class="section pk ${cls}" id="${k}" aria-labelledby="pk-${k}"><div class="wrap">${head({ label: g.label, h2: g.h2, lead: g.lead, id: `pk-${k}` })}<div class="plans n${g.plans.length}">${g.plans.map((x) => planCard(t, x)).join("")}</div>${disclaimer(g.note)}</div></section>`; };
  const jump = `<nav class="pk-jump rise d4" aria-label="${esc(p.jump)}">${["web", "gdpr", "seller", "month"].map((k) => `<a href="#${k}">${esc(p[k].chip)}</a>`).join("")}<a href="#apps">${esc(t.pages.apps.nav[0])}</a></nav>`;
  return [
    pageHero({ label: p.hero.label, glyph: "€", h1: p.hero.h1, lead: p.hero.lead, crumbs: [[path(t, "home"), t.ui.home], [null, p.nav]],
      actions: [{ href: contact, label: p.hero.cta1, primary: true }, { href: path(t, "check"), label: p.hero.cta2 }], extra: jump }),
    group("web", "rule"), group("gdpr", "trust"), group("seller", ""), group("month", "trust"), appPrices(t).replace(esc(t.pages.apps.price.label), esc(t.pages.apps.nav[0])),
    `<section class="section" aria-labelledby="pk-faq"><div class="wrap">${head({ label: p.faqLabel, h2: p.faqH, id: "pk-faq" })}${faq(p.faq)}<div class="pk-vat">${disclaimer(p.vat)}</div></div></section>`,
    band({ h2: p.band.h2, lead: p.band.lead, actions: [{ href: contact, label: p.band.cta, primary: true }, { href: path(t, "check"), label: p.hero.cta2 }] })
  ].join("\n");
}
