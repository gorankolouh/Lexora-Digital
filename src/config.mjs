// Site-wide configuration.
export const SITE_URL = "https://lexoradigital.com";
export const BRAND = "Lexora Digital";
export const TAGLINE = "WEB · LAW · LANGUAGE · DESIGN";

// ---------------------------------------------------------------------------
// PROFILES — used in the structured data (schema.org "sameAs") so search engines
// can connect these profiles to the brand and to the founder. Clean URLs only (no ?utm… tracking).
// ---------------------------------------------------------------------------
export const ORG_PROFILES = [
  "https://www.linkedin.com/company/lexoradigitalcom/",
  "https://www.instagram.com/lexora_digital/",
  "https://www.trustpilot.com/review/lexoradigital.com"
];
export const CONTACT = {
  phone: "+31 970 1027 9680", tel: "+3197010279680",
  address: { streetAddress: "Rue Jean Robbie 44", postalCode: "1060", addressLocality: "Saint-Gilles (Brussels)", addressRegion: "Brussels-Capital Region", addressCountry: "BE" }
};
export const FOUNDER = {
  name: "Goran Kolouh",
  jobTitle: "Founder & Director",
  url: "https://kolouch.pro/",
  profiles: [
    "https://kolouch.pro/",
    "https://gorankolouch.medium.com/",
    "https://substack.com/@gorankolouch",
    "https://www.upwork.com/freelancers/~01fd19597aba5eb0ff",
    "https://lexoradigital.gumroad.com/"
  ]
};

// ---------------------------------------------------------------------------
// SHOP — Notion templates sold on Gumroad. Plain links only: no Gumroad script or overlay is loaded,
// so the site stays free of third-party scripts and cookies. Text per product lives in src/i18n/<lang>.mjs → pages.shop.items.
// ---------------------------------------------------------------------------
export const SHOP_URL = "https://lexoradigital.gumroad.com/";
// url = Notion edition, dl = download edition (Word, Excel & PDF). Same price for both.
const GR = "https://lexoradigital.gumroad.com/l/";
export const SHOP = [
  { key: "bundle", url: GR + "eu-compliance-bundle", dl: GR + "eu-compliance-bundle-download", price: 69.99 },
  { key: "gdpr", url: GR + "gdpr-compliance-kit", dl: GR + "gdpr-compliance-kit-download", price: 29.99 },
  { key: "ai", img: "ai-toolkit", url: GR + "ai-compliance-toolkit", dl: GR + "ai-compliance-toolkit-download", price: 29.99 },
  { key: "policy", url: GR + "ai-workplace-policy-pack", dl: GR + "ai-workplace-policy-pack-download", price: 29.99 },
  { key: "pay", url: GR + "pay-transparency-kit", dl: GR + "pay-transparency-kit-download", price: 29.99 },
  { key: "vendor", url: GR + "vendor-ai-supplier-kit", dl: GR + "vendor-ai-supplier-kit-download", price: 29.99 }
];
// SHOP_NEW — country-edition kits, Notion only (no download edition yet, not part of the bundle).
// Each language page links to that country's own Gumroad product: en = EU edition, de = Germany & Austria,
// nl = Netherlands, es = Spain, hr = Croatia. `urls` replaces `url`; there is no `dl`.
export const SHOP_NEW = [
  { key: "nis2", price: 29.99, urls: { en: GR + "eu-nis2-kit", de: GR + "nis2-kit-deutschland-oesterreich", nl: GR + "nis2-kit-nederland-cbw", es: GR + "kit-nis2-espana", hr: GR + "nis2-kit-hrvatska" } },
  { key: "einv", price: 29.99, urls: { en: GR + "eu-e-invoicing-kit", de: GR + "e-rechnung-kit-deutschland-oesterreich", nl: GR + "e-factuurkit-nederland", es: GR + "kit-factura-electronica-espana", hr: GR + "kit-eracun-hrvatska-fiskalizacija-2" } },
  { key: "wb", price: 29.99, urls: { en: GR + "eu-whistleblower-kit", de: GR + "hinweisgeberschutz-kit-hinschg-hschg", nl: GR + "klokkenluiderskit-nederland-wbk", es: GR + "kit-sistema-interno-informacion-ley-2-2023", hr: GR + "kit-prijava-nepravilnosti-hrvatska" } },
  { key: "eaa", price: 29.99, urls: { en: GR + "eu-accessibility-act-kit", de: GR + "barrierefreiheit-kit-bfsg-bafg", nl: GR + "toegankelijkheidskit-nederland-eaa", es: GR + "kit-accesibilidad-espana-ley-11-2023", hr: GR + "kit-pristupacnosti-hrvatska" } }
];
// BOOKS — print handbooks by Goran Kolouh, sold on Amazon (KDP paperback). Plain links, no Amazon script or image is loaded.
// Each language page sends buyers to the nearest Amazon store; the German book always goes to amazon.de (its market).
// Covers: public/assets/img/books/<img>-600.webp and -1200.webp (front cover cut from the KDP cover PDF). Without img, a cover is drawn in CSS.
export const BOOKS = [
  { key: "en", img: "handbook-en", asin: "B0HQBT2PTY", year: "2027", store: { en: "com", de: "de", nl: "nl", es: "es", hr: "de" } },
  { key: "de", img: "handbook-de", asin: "B0HQ12K5GF", year: "2027", store: { en: "de", de: "de", nl: "de", es: "de", hr: "de" } },
  // newer titles: h = cover height at 600 px wide; soon: true shows "Coming soon" until an asin (or url) is set
  { key: "atlas", lang: "en", img: "atlas-en", h: 857, asin: "B0HT9K86ZT", year: "2027", store: { en: "com", de: "de", nl: "nl", es: "es", hr: "de" } },
  { key: "ki", lang: "de", img: "ki-unternehmen-de", h: 900, asin: "", url: "https://amzn.eu/d/054eMLbK", year: "2027", store: { en: "de", de: "de", nl: "de", es: "de", hr: "de" } },
  { key: "china", lang: "de", img: "import-china-de", h: 900, asin: "", url: "https://amzn.eu/d/0d4whRWU", year: "2027", store: { en: "de", de: "de", nl: "de", es: "de", hr: "de" } },
  // December 2026 titles. fmt = format label (paperback | kindle | hardcover | both = paperback & Kindle); swap asin/url when the final links are known
  { key: "importer", lang: "en", img: "eu-importer-en", h: 960, asin: "", url: "https://amzn.eu/d/03gZhEK6", fmt: "both", year: "2027", store: { en: "com", de: "de", nl: "nl", es: "es", hr: "de" } },
  { key: "pflichten", lang: "de", img: "importeur-pflichten-de", h: 960, asin: "", url: "https://amzn.eu/d/0gUZgjgr", fmt: "both", year: "2027", store: { en: "de", de: "de", nl: "de", es: "de", hr: "de" } },
  { key: "gf", lang: "de", img: "geschaeftsfuehrer-de", h: 843, asin: "", url: "https://amzn.eu/d/02zyQLQ3", fmt: "hardcover", year: "2027", store: { en: "de", de: "de", nl: "de", es: "de", hr: "de" } }
];
// FEATURED — the bestseller shown in the shop hero (key from BOOKS)
export const FEATURED_BOOK = "de";
export const bookUrl = (b, lang) => b.url || `https://www.amazon.${b.store[lang] || "com"}/dp/${b.asin}`;
/* the buy link for a kit in a given language (country editions pick their own product) */
export const kitUrl = (x, lang) => x.urls ? (x.urls[lang] || x.urls.en) : x.url;

export const LANGS = [
  { code: "en", native: "English", ready: true },
  { code: "de", native: "Deutsch", ready: true },
  { code: "nl", native: "Nederlands", ready: true },
  { code: "es", native: "Español", ready: true },
  { code: "hr", native: "Hrvatski", ready: true }
];
export const DEFAULT_LANG = "en";

// Service pages, in menu order
export const SERVICES = ["web", "compliance", "check", "language", "creative"];
// Newer pages (texts in src/i18n/ventures.mjs). While DRAFTS lists a page, search engines are asked not to list it.
export const VENTURES = ["apps", "company", "agora"];
export const AGORA_URL = "https://verumagora.eu";
export const DRAFTS = ["apps", "company", "agora"];

// ---------------------------------------------------------------------------
// FORMS — paste your Formspree form IDs here (formspree.io → New form → ID like "xyzabcd").
// While an ID is empty, the form shows a clear "not connected yet" message instead of pretending to send.
// Formspree IDs are public by design (they appear in every form), so they are safe in this file.
// ---------------------------------------------------------------------------
export const FORMS = {
  contact: "mzedwzrr",   // general contact & project enquiries
  check: "xgaoqval",   // GDPR, Cookies & Co. website check
  company: "mzedwzrr"  // company formation: same inbox as contact for now, with its own subject line; a separate Formspree ID can go here
};

// ---------------------------------------------------------------------------
// PLANET VIDEO — optional. Put the files in public/assets/video/ and fill in the paths,
// e.g. { mp4: "/assets/video/planet.mp4", webm: "/assets/video/planet.webm", mobile: "/assets/video/planet-640.mp4" }.
// While empty, the still planet image is used with a lightweight CSS animation.
// ---------------------------------------------------------------------------
// Header film of the homepage. The last 30 frames repeat the first 30, so volt.js can hand over to a second copy without a visible restart.
export const GLOBE_FILM = { mp4: "/assets/video/globe-1000.mp4", mobile: "/assets/video/globe-720.mp4", still: "/assets/img/art/globe-poster.webp", turn: 431 / 24 };
export const EARTH = { map: "/assets/img/art/earth-map.webp", still: "/assets/img/art/earth-still.webp" };
