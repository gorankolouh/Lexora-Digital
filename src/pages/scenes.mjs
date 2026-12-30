// Electric scenes for the inner pages. Pure SVG/HTML; motion in volt.css, touch behaviour in volt.js.
import { esc } from "../lib.mjs";
import VOLT from "../i18n/volt.mjs";

/* the current between two blocks; volt.js draws it from a to b (share of the width) */
export const wire = (a, b) => `<svg class="x-wire" data-a="${a}" data-b="${b}" aria-hidden="true"></svg>`;

/* circuit traces: quiet background, different on every page (seeded, so the build is stable) */
export function traces(seed = "x", n = 11, w = 800, h = 600) {
  let s = [...String(seed)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const R = (a, b) => { s = (s * 1664525 + 1013904223) >>> 0; return a + (s / 4294967296) * (b - a); };
  let out = "";
  for (let i = 0; i < n; i++) {
    let x = w + 4, y = Math.round((h / n) * (i + 0.5)), d = `M${x} ${y}`; const end = R(w * 0.06, w * 0.66);
    while (x > end) { const run = R(50, 170), jog = Math.round(R(-1.4, 1.4)) * 24; x -= run; d += `H${x.toFixed(0)}`; if (jog && y + jog > 14 && y + jog < h - 14) { x -= Math.abs(jog); y += jog; d += `L${x.toFixed(0)} ${y}`; } }
    out += `<path d="${d}"/>${i % 2 ? "" : `<path class="p" pathLength="100" style="--d:${R(0, 7).toFixed(1)}s;--t:${R(5, 9).toFixed(1)}s" d="${d}"/>`}<rect x="${(x - 4).toFixed(0)}" y="${y - 4}" width="8" height="8"/>`;
  }
  return `<svg class="s-traces" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMaxYMid slice" fill="none" aria-hidden="true">${out}</svg>`;
}

/* Web: the current builds a page, block by block, on desktop and phone */
export function webScene() {
  const b = (i, x, y, w, h, c = "") => `<rect class="b ${c}" style="--i:${i}" x="${x}" y="${y}" width="${w}" height="${h}" pathLength="100"/>`;
  return `<div class="scene s-web" aria-hidden="true"><svg viewBox="0 0 640 480" fill="none">
    <path class="fr" d="M18 0H520V346L502 364H0V18Z"/><path class="fr" d="M0 40H520"/><g class="dots"><rect x="24" y="16" width="8" height="8"/><rect x="40" y="16" width="8" height="8"/><rect x="56" y="16" width="8" height="8"/></g>
    ${b(0, 24, 60, 70, 12)}${b(1, 372, 60, 36, 12)}${b(1, 416, 60, 36, 12)}${b(2, 460, 56, 40, 20, "f")}
    ${b(3, 24, 108, 220, 26, "w")}${b(4, 24, 144, 170, 26, "w")}${b(5, 24, 186, 196, 9)}${b(5, 24, 202, 160, 9)}${b(6, 24, 228, 96, 30, "f")}
    ${b(7, 282, 100, 214, 158, "g")}<path class="b l" style="--i:8" pathLength="100" d="M282 226l52-46 40 30 54-62 68 60"/>
    ${b(9, 24, 282, 148, 58)}${b(10, 186, 282, 148, 58)}${b(11, 348, 282, 148, 58)}
    <g transform="translate(486 176)"><path class="fr bk" d="M14 0H144V280L130 294H0V14Z"/>${b(12, 16, 24, 60, 10)}${b(13, 16, 50, 108, 16, "w")}${b(13, 16, 72, 80, 16, "w")}${b(14, 16, 102, 108, 72, "g")}${b(15, 16, 188, 108, 8)}${b(15, 16, 202, 76, 8)}${b(16, 16, 226, 108, 32, "f")}</g>
  </svg></div>`;
}

/* Law: three trackers wait behind a gate until the visitor chooses */
export function lawScene(t) {
  const v = VOLT[t.lang], y = [70, 170, 270];
  return `<div class="scene s-law" data-gate="wait" data-ok="${esc(v.ok)}" data-bad="${esc(v.bad)}">
    <svg viewBox="0 0 640 340" fill="none" aria-hidden="true">
      <path class="fr" d="M14 100H130V226L116 240H0V114Z"/><path class="pg" d="M20 132H92M20 150H108M20 168H74M20 200H56"/>
      ${y.map((n, i) => `<path class="ln" d="M130 ${150 + i * 20}H${190 + i * 14}L${190 + i * 14 + Math.abs(n - (150 + i * 20))} ${n}H330"/><path class="ln pulse" style="--d:${i * 0.7}s" pathLength="100" d="M130 ${150 + i * 20}H${190 + i * 14}L${190 + i * 14 + Math.abs(n - (150 + i * 20))} ${n}H330"/><path class="ln out" d="M352 ${n}H470"/><path class="ln pulse go" style="--d:${i * 0.7}s" pathLength="100" d="M352 ${n}H470"/><path class="nd" d="M478 ${n - 26}H640V${n + 18}L632 ${n + 26}H470V${n - 18}Z"/><text x="490" y="${n + 6}">${esc(v.tr[i])}</text>`).join("")}
      <path class="gate" d="M341 24V316"/>
    </svg>
    <div class="s-ask"><b>${esc(v.best[3])}</b><div><button type="button" data-g="yes">${esc(v.best[4])}</button><button type="button" data-g="no">${esc(v.best[5])}</button></div><span aria-live="polite">${esc(v.ok)}</span></div>
  </div>`;
}

/* Check: a scanner reads a page and marks what it finds */
export function scanScene() {
  const rows = [["ok", 210], ["bad", 260], ["ok", 170], ["warn", 230], ["ok", 250], ["ok", 150]];
  return `<div class="scene s-scan" aria-hidden="true"><svg viewBox="0 0 560 400" fill="none">
    <path class="fr" d="M18 0H560V382L542 400H0V18Z"/><path class="fr" d="M0 40H560"/>
    ${rows.map(([c, w], i) => `<g class="r ${c}" style="--i:${i}"><rect x="28" y="${66 + i * 54}" width="${w}" height="12"/><rect x="28" y="${86 + i * 54}" width="${w * 0.62}" height="7"/><rect class="led" x="506" y="${68 + i * 54}" width="22" height="22"/></g>`).join("")}
    <g class="beam"><rect x="0" y="-70" width="560" height="70" fill="url(#s-bm)"/><path d="M0 0H560"/></g>
    <defs><linearGradient id="s-bm" x2="0" y2="1"><stop stop-color="#b7ff00" stop-opacity="0"/><stop offset="1" stop-color="#b7ff00" stop-opacity=".3"/></linearGradient></defs>
  </svg></div>`;
}

/* Language: one sentence, five languages; a bolt from the chosen code rewrites it */
export function langScene(t) {
  const L = t.home.langs.list, cur = L.findIndex(([c]) => c.toLowerCase() === t.lang);
  return `<div class="scene s-lang"><svg viewBox="0 0 600 420" preserveAspectRatio="none" fill="none" aria-hidden="true">${L.map((_, i) => `<path d="M${60 + i * 120} 62V${110 + Math.abs(i - 2) * 16}L300 210"/>`).join("")}</svg>
    <div class="codes" role="group" aria-label="${esc(VOLT[t.lang].tongues)}">${L.map(([c, p], i) => `<button type="button" lang="${c.toLowerCase()}" data-w="${esc(p)}" aria-pressed="${i === cur}">${c}</button>`).join("")}</div>
    <p class="word" lang="${t.lang}">${esc(L[Math.max(0, cur)][1])}</p></div>`;
}

/* Design: one letter, its construction, and every shade of the brand colour */
export function designScene() {
  const c = ["#0d1a02", "#1f3a04", "#3f7008", "#5f9604", "#7fc400", "#b7ff00", "#dcff7a", "#f6ffdc"];
  return `<div class="scene s-design" aria-hidden="true"><svg viewBox="0 0 560 300" fill="none"><g class="guides"><path d="M0 60H560M0 236H560M0 132H560M92 0V300M300 0V300M394 0V300"/></g><text x="280" y="236" text-anchor="middle">Aa</text><g class="hd"><path d="M300 132L372 84M394 230L438 182"/><rect x="367" y="79" width="10" height="10"/><rect x="433" y="177" width="10" height="10"/><rect x="295" y="127" width="10" height="10"/><rect x="389" y="225" width="10" height="10"/></g></svg>
    <div class="tones">${c.map((x, i) => `<i style="--c:${x};--i:${i}"></i>`).join("")}</div></div>`;
}
