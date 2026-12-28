// Book companion pages: free Excel workbooks for readers of the compliance handbooks.
// Linked from the ebooks (QR code + link). Not in the menu or sitemap, noindex: the files are a reader bonus.
import { esc, fmt, path, icon } from "../lib.mjs";
import { pageHero, head, band, disclaimer } from "../components.mjs";

const sec = (inner, cls = "", id = "") => `<section class="section ${cls}"${id ? ` aria-labelledby="${id}"` : ""}><div class="wrap">${inner}</div></section>`;
const kb = (bytes) => `${Math.max(1, Math.round(bytes / 1024))} KB`;

export const BOOKS = {
  "en-handbook-2027": {
    lang: "en",
    slug: "handbook-2027/",
    dir: "/downloads/handbook-2027/en/",
    zip: "Excel-Workbooks_Chapters-1-10_EN.zip",
    meta: { title: "Companion Excel workbooks — The European Business Compliance Handbook 2027 | Lexora Digital",
            desc: "Free Excel workbooks for readers of The European Business Compliance Handbook, 2027 Edition: one workbook per chapter, with automatic deadlines and checks." },
    label: "Book companion",
    h1: "Companion Excel *workbooks*",
    lead: "Free for readers of **The European Business Compliance Handbook — 2027 Edition**. One workbook per chapter, one sheet per record in the book.",
    zipCta: "Download all 10 workbooks (ZIP)",
    listH: "Download by chapter",
    listLead: "Each file opens in Microsoft Excel or LibreOffice Calc. No sign-up, no tracking.",
    insideH: "What's inside each workbook",
    inside: [
      "**One sheet per record** from the book (1A–10G), with the same field names, so the book and the workbook line up.",
      "**Fictional example rows** from the book, so you can see what a good entry looks like — overwrite or delete them.",
      "**Automatic calculations** in grey *(auto)* columns: request deadlines, NIS2 24 h / 72 h / final-report deadlines, risk scores, pay-gap percentage, overdue checks.",
      "**Pre-filled catalogues**: AI checkpoints, pay-transparency actions, whistleblowing setup tasks, NIS2 controls, WCAG checks, e-invoicing tasks and invoice fields.",
      "**Dropdowns and warning colours** — red for overdue, amber for due within 30 days.",
      "An **overview sheet** with a legend and links to every sheet."
    ],
    chapters: [
      ["Chapter-01_GDPR-compliance.xlsx", "1 · GDPR compliance", "Processing records, data subject requests, breaches, processors, cookie audit"],
      ["Chapter-02_Vendor-and-AI-supplier-assessment.xlsx", "2 · Vendor and AI supplier assessment", "Supplier register and assessment log"],
      ["Chapter-03_AI-compliance-toolkit.xlsx", "3 · AI compliance toolkit", "AI inventory, privacy checkpoints, actions, learning, incidents, reviews"],
      ["Chapter-04_AI-workplace-policy.xlsx", "4 · AI workplace policy", "Tool requests and policy acknowledgements"],
      ["Chapter-05_Pay-transparency.xlsx", "5 · Pay transparency", "Job evaluation, pay data, pay-gap assessment, requests, actions, sign-off"],
      ["Chapter-06_Whistleblower-channels.xlsx", "6 · Whistleblower channels", "Setup tasks, handlers, national rules, confidential case record"],
      ["Chapter-07_NIS2-cybersecurity.xlsx", "7 · NIS2 cybersecurity", "Scope, registration, roles, controls, risks, suppliers, incidents, evidence"],
      ["Chapter-08_European-Accessibility-Act.xlsx", "8 · European Accessibility Act", "Scope, authorities, assets, WCAG tests, barriers, feedback, burden assessment"],
      ["Chapter-09_Digital-Services-Act.xlsx", "9 · Digital Services Act", "Service classification, notices and decisions, contact points"],
      ["Chapter-10_E-invoicing-readiness.xlsx", "10 · E-invoicing readiness", "Applicability, mandates, action plan, invoice fields, providers, partners, sign-off"]
    ],
    bandH: "Want it done for you?",
    bandLead: "Lexora Digital puts these records into practice for your business — websites, GDPR and cookie fixes, translation for EU markets.",
    bandCta: "Contact us",
    bandAlt: "EU compliance kits",
    disclaimer: "The workbooks are organisational tools and do not replace legal advice. Laws, deadlines and national rules change — check the current position before important decisions."
  }
};

BOOKS["de-handbuch-2027"] = {
  lang: "de",
  slug: "handbuch-2027/",
  dir: "/downloads/handbuch-2027/de/",
  zip: "Excel-Arbeitsmappen_Kapitel-1-10_DE.zip",
  meta: { title: "Excel-Arbeitsmappen zum Compliance-Handbuch für KMU 2027 | Lexora Digital",
          desc: "Kostenlose Excel-Arbeitsmappen für Leserinnen und Leser des Compliance-Handbuchs für KMU, Ausgabe 2027: eine Arbeitsmappe je Kapitel, mit automatischen Fristen." },
  label: "Zum Buch",
  h1: "Excel-*Arbeitsmappen* zum Buch",
  lead: "Kostenlos für Leserinnen und Leser des **Compliance-Handbuchs für KMU — Ausgabe 2027**. Eine Arbeitsmappe je Kapitel, ein Blatt je Formular aus dem Buch.",
  zipCta: "Alle 10 Arbeitsmappen herunterladen (ZIP)",
  listH: "Download je Kapitel",
  listLead: "Jede Datei öffnet sich in Microsoft Excel oder LibreOffice Calc. Ohne Anmeldung, ohne Tracking.",
  insideH: "Das steckt in jeder Arbeitsmappe",
  inside: [
    "**Ein Blatt je Formular** aus dem Buch, mit denselben Spalten – Buch und Arbeitsmappe passen zusammen.",
    "**Beispielzeilen** aus dem Buch, damit Sie sehen, wie ein guter Eintrag aussieht – einfach überschreiben oder löschen.",
    "**Automatische Berechnungen** in den grauen Spalten: Fristen nach DSGVO, HinSchG und NIS2, Risikostufen, Entgeltlücke, Ampeln für Überfälliges.",
    "**Vorbereitete Kataloge**: NIS2-Maßnahmen, WCAG-Prüfkatalog, Einrichtungs- und Umsetzungs-Checklisten, E-Rechnungs-Pflichtangaben.",
    "**Auswahllisten und Warnfarben** – Rot für überfällig, Gelb für fällig in den nächsten 30 Tagen.",
    "Ein **Übersichtsblatt** mit Legende und Links zu allen Blättern."
  ],
  chapters: [
    ["Kapitel-01_DSGVO.xlsx", "1 · DSGVO-Compliance-Kit", "Verarbeitungsverzeichnis, Betroffenenanfragen, Datenpannen, Auftragsverarbeiter, Cookie-Audit"],
    ["Kapitel-02_Dienstleister-KI-Anbieter.xlsx", "2 · Dienstleister- & KI-Anbieterprüfung", "Dienstleisterverzeichnis und Prüfprotokoll"],
    ["Kapitel-03_KI-Compliance.xlsx", "3 · KI-Compliance-Toolkit", "KI-Tool-Register, DSGVO-Prüfpunkte, Schulungsnachweis, Vorfälle, Freigabe"],
    ["Kapitel-04_KI-Richtlinie.xlsx", "4 · KI-Richtlinien-Paket", "KI-Tool-Anträge, Schulungen und Bestätigungen"],
    ["Kapitel-05_Entgelttransparenz.xlsx", "5 · Entgelttransparenz-Kit", "Entgeltbänder, Entgeltdaten, Entgeltlücken-Rechner, Auskunftsersuchen, Checkliste"],
    ["Kapitel-06_Hinweisgeberschutz.xlsx", "6 · Hinweisgeberschutz-Kit", "Einrichtungs-Checkliste, Meldestelle, Rechtslage, Fallregister"],
    ["Kapitel-07_NIS2.xlsx", "7 · NIS2-Compliance-Kit", "Betroffenheit, Behörden, Rollen, Maßnahmen, Risiken, Lieferanten, Vorfälle, Nachweise"],
    ["Kapitel-08_Barrierefreiheit.xlsx", "8 · Barrierefreiheits-Kit", "Anwendungsbereich, Behörden, digitale Angebote, WCAG-Katalog, Mängel, Rückmeldungen"],
    ["Kapitel-09_Digital-Services-Act.xlsx", "9 · DSA-Kit", "Betroffenheits-Check, Meldungen & Entscheidungen, Kontaktstellen"],
    ["Kapitel-10_E-Rechnung.xlsx", "10 · E-Rechnungs-Kit", "Betroffenheit, Pflichten & Fristen, Umsetzungsplan, Pflichtangaben, Software, Partner"]
  ],
  bandH: "Lieber umsetzen lassen?",
  bandLead: "Lexora Digital setzt die Anforderungen für Ihr Unternehmen um – Websites, DSGVO- und Cookie-Korrekturen, Übersetzungen für EU-Märkte.",
  bandCta: "Kontakt aufnehmen",
  bandAlt: "Compliance-Kits",
  disclaimer: "Die Arbeitsmappen sind Organisationswerkzeuge und ersetzen keine Rechtsberatung. Gesetze, Fristen und Behördenpraxis ändern sich – prüfen Sie vor wichtigen Entscheidungen den aktuellen Stand."
};

BOOKS["en-incorporation-atlas"] = {
  lang: "en",
  slug: "incorporation-atlas/",
  dir: "/downloads/incorporation-atlas/en/",
  zip: "The_Incorporation_Atlas_2027_Companion_Workbook.xlsx",
  fileType: "XLSX",
  meta: { title: "Companion workbook — The Incorporation Atlas, 2027 Edition | Lexora Digital",
          desc: "Free Excel companion workbook for readers of The Incorporation Atlas (2027 Edition) by Goran Kolouh: compare 20 jurisdictions on eligibility, banking, running costs, tax and closure over three years." },
  label: "Book companion",
  h1: "The Incorporation Atlas: companion *workbook*",
  lead: "Free for readers of **The Incorporation Atlas: Where to Register, What It Costs and How Tax Works — 2027 Edition**. Run your own three-year comparison of your current setup against two finalists, with the same sourced and dated figures as the book.",
  zipCta: "Download the workbook (XLSX)",
  listH: "",
  listLead: "",
  insideH: "What's inside the workbook",
  inside: [
    "**Founder Inputs**: your revenue, expenses, payout share, eligibility answers and your home baseline. Blue cells on yellow are the only ones you change.",
    "**Jurisdiction Data**: every rate and fee from the book, with its source, status (*Known*, *Estimate*, *Unknown*) and date. An unknown is never treated as zero.",
    "**Three-Year Comparison**: your baseline and two finalists side by side, including the cash left if you close after year 1.",
    "**One sheet per chapter** for the 20 jurisdictions: EU base, US options, UAE free zones, Asian hubs, Latin America and international structures.",
    "**The four worked cases** from Chapter 13 and the **what-if log** from Chapter 14, live.",
    "**Sources and tests**: the full research ledger and every calculation check. Opens in Excel, LibreOffice Calc and Google Sheets."
  ],
  chapters: [],
  bandH: "Forming a company to sell into Europe?",
  bandLead: "Lexora Digital builds multilingual, GDPR-compliant websites for new companies entering the European market, and handles legal translation in five languages.",
  bandCta: "Contact us",
  bandAlt: "EU compliance kits",
  disclaimer: "The book and workbook are educational tools and do not replace tax, legal or banking advice. Research cut-off 28 November 2026: fees and rules change, so confirm every figure with the issuing authority and a qualified adviser before you act. Corrections: info@lexoradigital.com."
};

BOOKS["de-import-china-2027"] = {
  lang: "de",
  slug: "import-china-2027/",
  dir: "/downloads/import-china-2027/de/",
  zip: "Import-aus-China-2027_Downloads.zip",
  meta: { title: "Downloads zum Buch Import aus China – Das Praxishandbuch 2027 | Lexora Digital",
          desc: "Kostenlose Arbeitsmittel für Leserinnen und Leser von „Import aus China – Das Praxishandbuch 2027“: Excel-Kalkulation, Word-Vorlagen für Lieferanten und druckbare Checklisten." },
  label: "Zum Buch",
  h1: "Import aus China: *Arbeitsmittel* zum Buch",
  lead: "Kostenlos für Leserinnen und Leser von **Import aus China – Das Praxishandbuch 2027**. Die Excel-Kalkulation, die bearbeitbaren Word-Vorlagen und die Checklisten zum Ausdrucken, mit denselben Nummern und Zahlen wie im Buch.",
  zipCta: "Alle Dateien herunterladen (ZIP)",
  listH: "Einzeln herunterladen",
  listLead: "Excel und Word öffnen sich in Microsoft Office oder LibreOffice, die Checklisten sind PDFs im Format A4. Ohne Anmeldung, ohne Tracking.",
  insideH: "Das steckt im Paket",
  inside: [
    "**Excel-Arbeitsmappe**: Importkosten-Kalkulation (Vorlage 17), Abverkaufsszenarien, Break-even, Liquiditätsplanung, Projektplan (Vorlage 19), Nachkalkulation und die fünf Rechenbeispiele aus Kapitel 20. Vorbelegt mit dem Fall KlarKabel aus dem Buch.",
    "**Sechs Word-Vorlagen** zum Ausfüllen, jeweils mit Beispiel: Lieferantenanfrage (RFQ), Produktspezifikation, Musterbestellung, Einkaufsbestellung, Qualitätskontrolle, Reklamation. Mit englischen Textbausteinen für Lieferanten.",
    "**Sechs Checklisten zum Ausdrucken**: Lieferantenprüfung, Bestell- und Zahlungsfreigabe, Versandunterlagen, Zollvorbereitung, Produkt-Compliance und die letzte Prüfung vor dem ersten Verkauf.",
    "Eine **Übersicht aller 20 Vorlagen** aus Kapitel 22 mit dem Hinweis, in welcher Datei Sie welche Vorlage finden.",
    "Alle Beispielzahlen sind **fiktive Rechenannahmen** aus dem Buch: Ersetzen Sie sie durch Ihre eigenen, belegten Angaben."
  ],
  chapters: [
    ["Import_aus_China_Arbeitsmappe.xlsx", "Excel-Arbeitsmappe", "Kalkulation, Szenarien, Liquidität, Projektplan, Beispiele", "XLSX"],
    ["Vorlage_02_Lieferantenanfrage_RFQ.docx", "Vorlage 2 · Lieferantenanfrage (RFQ)", "Kapitel 3 · Deutsch/Englisch", "DOCX"],
    ["Vorlage_03_Produktspezifikation.docx", "Vorlage 3 · Produkt-Spezifikationsblatt", "Kapitel 3 und 12 · Deutsch/Englisch", "DOCX"],
    ["Vorlage_04_Musterbestellung.docx", "Vorlage 4 · Musterbestellung", "Kapitel 3 · Deutsch/Englisch", "DOCX"],
    ["Vorlage_05_Einkaufsbestellung.docx", "Vorlage 5 · Einkaufsbestellung (Purchase Order)", "Kapitel 5 · Deutsch/Englisch", "DOCX"],
    ["Vorlage_15_Qualitaetskontrollformular.docx", "Vorlage 15 · Qualitätskontrollformular", "Kapitel 18 · Deutsch/Englisch", "DOCX"],
    ["Vorlage_16_Reklamation.docx", "Vorlage 16 · Reklamation", "Kapitel 18 · Deutsch/Englisch", "DOCX"],
    ["Checkliste_1_Lieferantenpruefung.pdf", "Checkliste 1 · Lieferantenprüfung", "Vorlage 1 · Kapitel 4", "PDF"],
    ["Checkliste_2_Bestell_und_Zahlungsfreigabe.pdf", "Checkliste 2 · Bestell- und Zahlungsfreigabe", "Vorlagen 7 und 8 · Kapitel 5 und 6", "PDF"],
    ["Checkliste_3_Versandunterlagen.pdf", "Checkliste 3 · Versandunterlagen", "Vorlage 10 · Kapitel 8 und 9", "PDF"],
    ["Checkliste_4_Zollvorbereitung.pdf", "Checkliste 4 · Zollvorbereitung", "Vorlage 11 · Kapitel 9 und 10", "PDF"],
    ["Checkliste_5_Produkt_Compliance.pdf", "Checkliste 5 · Produkt-Compliance", "Vorlage 12 · Kapitel 12 bis 15", "PDF"],
    ["Checkliste_6_Letzte_Pruefung_vor_dem_ersten_Verkauf.pdf", "Checkliste 6 · Letzte Prüfung vor dem ersten Verkauf", "Vorlage 20 · Kapitel 16 und 17", "PDF"],
    ["00_Download_Uebersicht.pdf", "Übersicht aller 20 Vorlagen", "Kapitel 22", "PDF"]
  ],
  bandH: "Sie verkaufen bald in der EU?",
  bandLead: "Lexora Digital erstellt DSGVO-konforme Websites und Online-Shops, prüft Cookie-Banner und Rechtstexte technisch und übersetzt Produkt- und Vertragstexte in fünf Sprachen.",
  bandCta: "Kontakt aufnehmen",
  bandAlt: "Compliance-Kits",
  disclaimer: "Die Vorlagen und Berechnungen sind Arbeitsmittel und ersetzen keine Rechts-, Steuer- oder Zollberatung. Zollsätze, Gebühren und Vorschriften ändern sich – prüfen Sie vor jeder Bestellung den aktuellen Stand."
};

BOOKS["de-importeur-pflichten-2027"] = {
  lang: "de",
  slug: "importeur-pflichten-2027/",
  dir: "/downloads/importeur-pflichten-2027/de/",
  zip: "Importeur-Pflichten-2027_Downloads.zip",
  meta: { title: "Downloads zum Buch Importeur-Pflichten 2027 | Lexora Digital",
          desc: "Kostenlose Arbeitsmittel für Leserinnen und Leser von „Importeur-Pflichten 2027“: Excel-Arbeitsmappe, bearbeitbare Word-Vorlagen und druckbare Checklisten." },
  label: "Zum Buch",
  h1: "Importeur-Pflichten 2027: *Arbeitsmittel* zum Buch",
  lead: "Kostenlos für Leserinnen und Leser von **Importeur-Pflichten 2027: Das Praxishandbuch**. Die Excel-Arbeitsmappe, die bearbeitbaren Word-Vorlagen und die Checklisten zum Ausdrucken, mit denselben Nummern wie im Anhang des Buches.",
  zipCta: "Alle Dateien herunterladen (ZIP)",
  listH: "Einzeln herunterladen",
  listLead: "Excel und Word öffnen sich in Microsoft Office oder LibreOffice, die Checklisten sind PDFs im Format A4. Ohne Anmeldung, ohne Tracking.",
  insideH: "Das steckt im Paket",
  inside: [
    "**Excel-Arbeitsmappe** mit fünf Vorlagen: Produkt- und Rollenliste (1), Wareneingangsprotokoll (6), Verpackungsdaten mit automatischer Gewichtssumme (10), Beschwerdeprotokoll (13) und Importkalkulation (19). Die Beispielzeilen sind fiktiv.",
    "**Zehn Word-Vorlagen** zum Ausfüllen: Deckblatt der Produktakte, Schreiben an Lieferanten und Verpackungslieferanten, Lieferantenfragebogen, Kennzeichnungsvorgabe, Musterklauseln für den Liefervertrag, Anfrage an den Versicherer, Rückrufplan, Kundeninformation und Mitteilung an den Hersteller.",
    "**Fünf Checklisten zum Ausdrucken**: Prüfprotokoll für die EU-Konformitätserklärung, Pflichtangaben im Online-Angebot, Sofortmaßnahmen bei Verdacht auf ein gefährliches Produkt, Behördenanfragen und der Jahres-Check.",
    "Eine **Übersicht aller 20 Vorlagen** mit dem Hinweis, in welcher Datei Sie welche Vorlage finden.",
    "Alle Beispielzahlen sind **fiktive Rechenannahmen**: Ersetzen Sie sie durch Ihre eigenen, belegten Angaben."
  ],
  chapters: [
    ["Importeur_Arbeitsmappe.xlsx", "Excel-Arbeitsmappe", "Vorlagen 1, 6, 10, 13 und 19", "XLSX"],
    ["Vorlage_02_Deckblatt_Produktakte.docx", "Vorlage 2 · Deckblatt der Produktakte", "Word zum Ausfüllen", "DOCX"],
    ["Vorlage_03_Schreiben_Lieferant_Unterlagen.docx", "Vorlage 3 · Schreiben an den Lieferanten", "Unterlagen anfordern", "DOCX"],
    ["Vorlage_04_Lieferantenfragebogen.docx", "Vorlage 4 · Lieferantenfragebogen", "Word zum Ausfüllen", "DOCX"],
    ["Vorlage_07_Kennzeichnungsvorgabe.docx", "Vorlage 7 · Kennzeichnungsvorgabe an den Lieferanten", "Word zum Anpassen", "DOCX"],
    ["Vorlage_09_Schreiben_Verpackungslieferant.docx", "Vorlage 9 · Schreiben an den Verpackungslieferanten", "Word zum Anpassen", "DOCX"],
    ["Vorlage_11_Musterklauseln_Liefervertrag.docx", "Vorlage 11 · Musterklauseln für den Liefervertrag", "Bausteine, anwaltlich prüfen lassen", "DOCX"],
    ["Vorlage_12_Anfrage_Versicherer.docx", "Vorlage 12 · Anfrage an den Versicherer", "Word zum Anpassen", "DOCX"],
    ["Vorlage_15_Rueckrufplan.docx", "Vorlage 15 · Rückrufplan", "Word zum Ausfüllen", "DOCX"],
    ["Vorlage_16_Kundeninformation_Rueckruf.docx", "Vorlage 16 · Kundeninformation bei einem Rückruf", "Word zum Anpassen", "DOCX"],
    ["Vorlage_17_Mitteilung_an_Hersteller.docx", "Vorlage 17 · Mitteilung an den Hersteller", "Word zum Anpassen", "DOCX"],
    ["Checkliste_05_EU_Konformitaetserklaerung.pdf", "Checkliste · Prüfprotokoll EU-Konformitätserklärung", "Vorlage 5", "PDF"],
    ["Checkliste_08_Online_Angebot.pdf", "Checkliste · Pflichtangaben im Online-Angebot", "Vorlage 8", "PDF"],
    ["Checkliste_14_Sofortmassnahmen.pdf", "Checkliste · Sofortmaßnahmen bei Verdacht auf Gefahr", "Vorlage 14", "PDF"],
    ["Checkliste_18_Behoerdenanfragen.pdf", "Checkliste · Behördenanfragen", "Vorlage 18", "PDF"],
    ["Checkliste_20_Jahres_Check.pdf", "Checkliste · Jahres-Check", "Vorlage 20", "PDF"],
    ["00_Download_Uebersicht.pdf", "Übersicht aller 20 Vorlagen", "Welche Vorlage in welcher Datei", "PDF"]
  ],
  bandH: "Sie verkaufen in der EU?",
  bandLead: "Lexora Digital erstellt DSGVO-konforme Websites und Online-Shops, prüft Cookie-Banner und Rechtstexte technisch und übersetzt Produkt- und Vertragstexte in fünf Sprachen.",
  bandCta: "Kontakt aufnehmen",
  bandAlt: "Compliance-Kits",
  disclaimer: "Die Vorlagen und Berechnungen sind Arbeitsmittel und ersetzen keine Rechts-, Steuer- oder Zollberatung. Rechtsstand: 12. Dezember 2026. Vorschriften ändern sich – prüfen Sie vor wichtigen Entscheidungen den aktuellen Stand und lassen Sie Verträge und Vorlagen anwaltlich prüfen."
};

BOOKS["en-eu-importer-obligations-2027"] = {
  lang: "en",
  slug: "eu-importer-obligations-2027/",
  dir: "/downloads/eu-importer-obligations-2027/en/",
  zip: "EU-Importer-Obligations-2027_Downloads.zip",
  meta: { title: "Downloads for the book EU Importer Obligations 2027 | Lexora Digital",
          desc: "Free tools for readers of “EU Importer Obligations 2027”: Excel workbook, editable Word templates and printable checklists." },
  label: "Book companion",
  h1: "EU Importer Obligations 2027: *Tools* for the book",
  lead: "Free for readers of **EU Importer Obligations 2027: The Practical Handbook**. The Excel workbook, the editable Word templates and the printable checklists, with the same numbers as the appendix of the book.",
  zipCta: "Download all files (ZIP)",
  listH: "Download one by one",
  listLead: "Excel and Word open in Microsoft Office or LibreOffice; the checklists are A4 PDFs. No sign-up, no tracking.",
  insideH: "What is in the package",
  inside: [
    "**Excel workbook** with the tables and checklists of Templates 1, 2, 4, 5, 6, 8, 10, 13, 14, 15, 18, 19 and 20: product and role list, goods-receipt log, packaging data with an automatic weight total, complaints log and the import costing with formulas (the VAT rate is an input, so it works for any country). Dropdowns included. Fill-in cells are yellow.",
    "**Ten Word templates** to fill in: product file cover sheet, letters to suppliers and packaging suppliers, supplier questionnaire, labelling specification, model clauses for the supply contract, enquiry to the insurer, recall plan, customer notice and notice to the manufacturer.",
    "**Five printable checklists**: check record for the EU declaration of conformity, mandatory information in the online offer, immediate actions for a suspected dangerous product, authority requests and the annual check.",
    "An **overview of all 20 templates** showing which file holds which template.",
    "All example figures are **fictional assumptions**: replace them with your own documented data. The templates are models, not legal advice."
  ],
  chapters: [
    ["Importer_Workbook.xlsx", "Excel workbook", "Templates 1, 2, 4, 5, 6, 8, 10, 13, 14, 15, 18, 19, 20", "XLSX"],
    ["Template_02_Cover-Sheet-Product-File.docx", "Template 2 · Cover sheet of the product file", "Word, to fill in", "DOCX"],
    ["Template_03_Letter-to-Supplier-Documents.docx", "Template 3 · Letter to the supplier", "Request for documents", "DOCX"],
    ["Template_04_Supplier-Questionnaire.docx", "Template 4 · Supplier questionnaire", "Word, to fill in", "DOCX"],
    ["Template_07_Labelling-Specification.docx", "Template 7 · Labelling specification for the supplier", "Word, to adapt", "DOCX"],
    ["Template_09_Letter-to-Packaging-Supplier.docx", "Template 9 · Letter to the packaging supplier", "Word, to adapt", "DOCX"],
    ["Template_11_Model-Clauses-Supply-Contract.docx", "Template 11 · Model clauses for the supply contract", "Building blocks, have a lawyer check them", "DOCX"],
    ["Template_12_Enquiry-to-Insurer.docx", "Template 12 · Enquiry to the insurer", "Word, to adapt", "DOCX"],
    ["Template_15_Recall-Plan.docx", "Template 15 · Recall plan", "Word, to fill in", "DOCX"],
    ["Template_16_Customer-Notice-Recall.docx", "Template 16 · Customer notice for a recall", "Word, to adapt", "DOCX"],
    ["Template_17_Notice-to-Manufacturer.docx", "Template 17 · Notice to the manufacturer", "Word, to adapt", "DOCX"],
    ["Checklist_05_EU-Declaration-of-Conformity.pdf", "Checklist · EU declaration of conformity", "Template 5", "PDF"],
    ["Checklist_08_Online-Offer.pdf", "Checklist · Mandatory information in the online offer", "Template 8", "PDF"],
    ["Checklist_14_Immediate-Actions.pdf", "Checklist · Immediate actions for a suspected dangerous product", "Template 14", "PDF"],
    ["Checklist_18_Authority-Requests.pdf", "Checklist · Authority requests", "Template 18", "PDF"],
    ["Checklist_20_Annual-Check.pdf", "Checklist · Annual check", "Template 20", "PDF"],
    ["00_Download_Overview.pdf", "Overview of all 20 templates", "Which template is in which file", "PDF"]
  ],
  bandH: "Selling into the EU?",
  bandLead: "Lexora Digital builds GDPR-compliant websites and online shops, checks cookie banners and legal texts technically, and translates product and contract texts into five languages.",
  bandCta: "Get in touch",
  bandAlt: "EU compliance kits",
  disclaimer: "The templates and calculations are working tools and do not replace legal, tax or customs advice. Legal status: 13 December 2026. The book covers EU law and six countries (Germany, France, the Netherlands, Spain, Italy and Poland), not Great Britain. Rules change: check the current position before important decisions and have contracts and templates checked by a lawyer in your country."
};

BOOKS["en-importing-from-china-2027"] = {
  lang: "en",
  slug: "importing-from-china-2027/",
  dir: "/downloads/importing-from-china-2027/en/",
  zip: "Importing-from-China-2027_Downloads.zip",
  meta: { title: "Downloads for the book Importing from China to Europe 2027 | Lexora Digital",
          desc: "Free tools for readers of “Importing from China to Europe 2027”: an import cost calculator and the 20 templates as editable files." },
  label: "Book companion",
  h1: "Importing from China to Europe: *Tools* for the book",
  lead: "Free for readers of **Importing from China to Europe 2027: The Practical Handbook**. The import cost calculator and the 20 templates as editable files.",
  zipCta: "Download both files (ZIP)",
  listH: "Download one by one",
  listLead: "Both files open in Microsoft Office or LibreOffice. No sign-up.",
  insideH: "What is in the package",
  inside: [
    "**Import cost calculator (Excel)**: landed cost, cash needed, result at 100, 90 and 80% sold, break-even price and a release, renegotiate or stop answer. Fill-in cells are yellow.",
    "It starts with the **KlarKabel example** from the book. Replace the figures with your own checked values.",
    "**All 20 templates (Word)**, from the supplier check to the checklist before the first sale, with the same numbers as in chapter 22.",
    "**Ten ready messages to your supplier**, in English and Chinese.",
    "All example figures are **invented**. The templates are working aids, not legal advice."
  ],
  chapters: [
    ["Import-Cost-Calculator.xlsx", "Import cost calculator", "Template 17 with formulas", "XLSX"],
    ["Import-Templates.docx", "The 20 templates and supplier messages", "Word, to fill in", "DOCX"]
  ],
  bandH: "Selling into the EU?",
  bandLead: "Lexora Digital builds GDPR-compliant websites and online shops, checks cookie banners and legal texts technically, and translates product and contract texts into five languages.",
  bandCta: "Get in touch",
  bandAlt: "EU compliance kits",
  disclaimer: "The templates and calculator are working tools and do not replace legal, tax or customs advice. Legal status: December 2026. Rules, duty rates and platform fees change: check the current position before you order, pay or sell."
};

export function bookPage(t, key, sizes) {
  const b = BOOKS[key];
  const crumbs = [[path(t, "home"), t.ui.home], [null, b.label]];
  const zipHref = `${b.dir}${b.zip}`;
  return [
    pageHero({ label: b.label, glyph: "§", h1: b.h1, lead: b.lead, crumbs,
      extra: `<div class="hero-cta rise d4"><a class="btn btn-lime" href="${zipHref}" download>${icon("download", 16, 2)}<span>${esc(b.zipCta)}</span></a></div><p class="small dim rise d4">${b.fileType || "ZIP"} · ${kb(sizes[b.zip] || 0)}</p>` }),
    b.chapters.length ? sec(`${head({ h2: b.listH, lead: b.listLead, id: "b1" })}
      <ul class="kit-others reveal">${b.chapters.map(([file, title, sub, type]) => `<li><a class="link" href="${b.dir}${file}" download>${icon("download", 15, 1.8)} ${esc(title)}</a><span class="small dim">${esc(sub)} · ${type || "XLSX"} · ${kb(sizes[file] || 0)}</span></li>`).join("")}</ul>`, "rule", "b1") : "",
    sec(`${head({ h2: b.insideH, id: "b2" })}
      <ul class="kit-inside reveal">${b.inside.map((l) => `<li>${icon("check", 16, 2)}<span>${fmt(l)}</span></li>`).join("")}</ul>`, "rule", "b2"),
    band({ h2: b.bandH, lead: b.bandLead, actions: [{ href: path(t, "contact"), label: b.bandCta, primary: true }, { href: path(t, "shop"), label: b.bandAlt }] }),
    `<div class="wrap fine">${disclaimer(b.disclaimer)}</div>`
  ].join("\n");
}
