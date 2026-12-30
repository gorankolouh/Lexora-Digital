// Packages & prices page. Same structure in every language. Prices live here so one edit changes the page.
export default {
  en: {
    slug: "packages/",
    nav: "Packages & prices",
    navShort: "Prices",
    meta: {
      title: "Packages & Prices: Websites, GDPR, EU Sellers | Lexora Digital",
      desc: "Fixed prices for websites, GDPR and cookie fixes, product pages for EU online sellers and monthly care. You know the price before we start."
    },
    hero: {
      label: "Packages & prices",
      h1: "Clear packages. *Fixed prices.*",
      lead: "Websites, GDPR, product pages for the EU market and monthly care. You always know what you get and what it costs before we start.",
      cta1: "Start a project",
      cta2: "Free website check"
    },
    jump: "Jump to",
    incl: "Included",
    popular: "Best for shops",
    web: {
      chip: "Websites",
      label: "Websites",
      h2: "A website that brings *enquiries.*",
      lead: "Three sizes, one price each. Your domain is included for the first year in every package, then €20 a year.",
      plans: [
        {
          name: "Starter",
          price: "from €290",
          unit: "one-time",
          svc: "web",
          cta: "Order Starter",
          p: "One page for salons, studios and trades. Ready about 2 days after we have your content.",
          incl: [
            "One page with up to 6 sections",
            "Your texts, photos and logo",
            "Phone, email, map and WhatsApp button",
            "Links to your legal pages, no unnecessary trackers",
            "Page submitted to Google",
            "1 round of changes before launch"
          ]
        },
        {
          name: "Business",
          price: "€490",
          unit: "one-time",
          svc: "web",
          cta: "Order Business",
          hl: true,
          p: "For local companies with several services. Ready in about 2 weeks.",
          incl: [
            "Up to 5 pages",
            "We write your texts after a 30-minute call",
            "Enquiry form",
            "Google Business profile set up",
            "Cookie banner and legal pages from your information",
            "2 rounds of changes, then 14 days of small changes"
          ]
        },
        {
          name: "Professional",
          price: "€990",
          unit: "one-time",
          svc: "web",
          cta: "Order Professional",
          p: "For companies that sell in two languages. Ready in about 4 weeks.",
          incl: [
            "Up to 8 pages in 2 languages, translated by us",
            "We write your texts after a 60-minute call",
            "Booking or quote form",
            "Page titles and texts for your main search words",
            "Cookie banner and legal pages in both languages",
            "3 rounds of changes, then 30 days of small changes"
          ]
        }
      ],
      note: "Extras: one more page €60. One more language for a Business website €190. Online shops get their own quote."
    },
    gdpr: {
      chip: "GDPR",
      label: "GDPR & compliance",
      h2: "Start with a *free check.*",
      lead: "We look first. You only pay if something needs fixing and you want us to do it.",
      plans: [
        {
          name: "Website check",
          price: "€0",
          unit: "free",
          svc: "check",
          check: true,
          cta: "Check my website",
          p: "A short, plain-language list of what we found.",
          incl: [
            "Cookies and banner",
            "Fonts and other external services",
            "Forms",
            "Privacy policy and legal notice"
          ]
        },
        {
          name: "GDPR & cookie fix",
          price: "from €99",
          unit: "one-time",
          svc: "check",
          cta: "Request the fix",
          hl: true,
          p: "We repair what the check found on a standard website.",
          incl: [
            "Cookie banner with equal Accept and Reject",
            "Trackers blocked until consent, where your platform allows it",
            "Privacy policy and legal notice completed from your information",
            "Notices next to your forms",
            "Free second check"
          ]
        },
        {
          name: "Office Setup",
          price: "€390",
          unit: "one-time",
          svc: "compliance",
          cta: "Request Office Setup",
          p: "Website and office paperwork in order, without starting from an empty page.",
          incl: [
            "Everything in the GDPR & cookie fix",
            "GDPR kit and AI policy kit in Word, Excel and PDF",
            "90-minute video call to set up the kits with you",
            "Your first registers started in Excel",
            "List of open points with dates",
            "Follow-up check after 3 months"
          ]
        }
      ],
      note: "Practical work based on your information. Not legal advice and no guarantee of full compliance."
    },
    seller: {
      chip: "Importers & shops",
      label: "Importers & online shops",
      h2: "Your products, ready for the *EU rules.*",
      lead: "Do you sell imported products online? The manufacturer, the responsible person in the EU, the product details and the warnings must already be in the offer. We check your pages and close the gaps.",
      plans: [
        {
          name: "EU Seller Check",
          price: "€290",
          unit: "one-time",
          svc: "compliance",
          cta: "Request the check",
          p: "See where you stand. Ready in 5 working days.",
          incl: [
            "10 product pages checked",
            "Report: what is there, what is missing",
            "Shop cookies and legal pages checked",
            "Letter template for your suppliers",
            "30-minute video call",
            "Deducted if you order the package within 30 days"
          ]
        },
        {
          name: "EU Seller Package",
          price: "€890",
          unit: "one-time",
          svc: "compliance",
          cta: "Request the package",
          hl: true,
          badge: true,
          p: "We check, organise and update. Ready about 3 weeks after we have your information.",
          incl: [
            "25 product pages checked and updated with the information you supply",
            "Excel file with all products, documents and open points",
            "Letter to your suppliers with the missing documents",
            "Up to 1,000 words of warnings translated, German and English",
            "Shop cookies and legal pages fixed",
            "To-do list for packaging rules in Germany",
            "Our importer handbook and a 60-minute video call"
          ]
        }
      ],
      note: "Each further product page €15. Not included: acting as responsible person in the EU, product tests, CE marking, registrations in your name and legal advice."
    },
    month: {
      chip: "Monthly care",
      label: "Monthly care",
      h2: "We keep it running. *You run your business.*",
      lead: "Each level includes the one before it. 3 months minimum, then cancel any month.",
      plans: [
        {
          name: "Care",
          price: "€49",
          unit: "a month",
          svc: "web",
          cta: "Choose Care",
          p: "For every website that should stay up to date.",
          incl: [
            "Updates and 30 minutes of changes a month",
            "Cookie and legal page check every 3 months",
            "Domain renewal included",
            "Short email report every 3 months"
          ]
        },
        {
          name: "Visible",
          price: "€150",
          unit: "a month",
          svc: "design",
          cta: "Choose Visible",
          hl: true,
          p: "For salons, studios and trades that want new customers.",
          incl: [
            "Everything in Care, with 1 hour of changes",
            "8 social media posts a month on 2 channels",
            "2 Google Business updates a month",
            "One-page report every month"
          ]
        },
        {
          name: "Growth",
          price: "€400",
          unit: "a month",
          svc: "design",
          cta: "Choose Growth",
          p: "For shops and companies that publish regularly.",
          incl: [
            "Everything in Visible, with 2 hours of changes",
            "12 posts a month on 3 channels, 4 of them short videos",
            "4 Google Business updates a month",
            "1 article for your website a month",
            "Posts and article in 2 languages",
            "30-minute call every month"
          ]
        }
      ],
      note: "Shops can add up to 10 new product pages a month for €120. Advertising budget is not included."
    },
    faqLabel: "Questions",
    faqH: "Good to know.",
    faq: [
      [
        "How do I pay?",
        "You pay for the Starter website and the GDPR fix when the work is live. For all other one-time packages you pay half at the start and half at delivery. Monthly care is paid at the start of each month."
      ],
      [
        "When does the delivery time start?",
        "As soon as we have your texts, photos and access."
      ],
      [
        "What if I need something else?",
        "Tell us. You get a price before we start, and you decide."
      ],
      [
        "Can I change my monthly level?",
        "Yes, from one month to the next. After the first 3 months you can also cancel any month."
      ],
      [
        "Is this legal advice?",
        "No. We do practical work and prepare texts from your information. For legal advice, please ask a lawyer."
      ]
    ],
    vat: "Prices exclude VAT where applicable.",
    band: {
      h2: "Not sure which one *fits?*",
      lead: "Tell us what you do in two sentences. We suggest the smallest package that works.",
      cta: "Ask us"
    }
  },
  de: {
    slug: "pakete/",
    nav: "Pakete & Preise",
    navShort: "Preise",
    meta: {
      title: "Pakete & Preise: Websites, DSGVO, EU-Händler | Lexora Digital",
      desc: "Feste Preise für Websites, DSGVO- und Cookie-Korrekturen, Produktseiten für Online-Händler und monatliche Betreuung. Sie kennen den Preis vorher."
    },
    hero: {
      label: "Pakete & Preise",
      h1: "Klare Pakete. *Feste Preise.*",
      lead: "Websites, DSGVO, Produktseiten für den EU-Markt und monatliche Betreuung. Sie wissen immer vorher, was Sie bekommen und was es kostet.",
      cta1: "Projekt starten",
      cta2: "Kostenloser Website-Check"
    },
    jump: "Direkt zu",
    incl: "Enthalten",
    popular: "Ideal für Shops",
    web: {
      chip: "Websites",
      label: "Websites",
      h2: "Eine Website, die *Anfragen* bringt.",
      lead: "Drei Größen, je ein Preis. Die Domain ist in jedem Paket im ersten Jahr inklusive, danach kostet sie 20 € pro Jahr.",
      plans: [
        {
          name: "Starter",
          price: "ab 290 €",
          unit: "einmalig",
          svc: "web",
          cta: "Starter bestellen",
          p: "Eine Seite für Salons, Studios und Handwerk. Fertig etwa 2 Tage, nachdem wir Ihre Inhalte haben.",
          incl: [
            "Eine Seite mit bis zu 6 Abschnitten",
            "Ihre Texte, Fotos und Ihr Logo",
            "Telefon, E-Mail, Karte und WhatsApp-Button",
            "Links zu Ihren Rechtstexten, keine unnötigen Tracker",
            "Anmeldung der Seite bei Google",
            "1 Korrekturrunde vor dem Start"
          ]
        },
        {
          name: "Business",
          price: "490 €",
          unit: "einmalig",
          svc: "web",
          cta: "Business bestellen",
          hl: true,
          p: "Für lokale Unternehmen mit mehreren Leistungen. Fertig in etwa 2 Wochen.",
          incl: [
            "Bis zu 5 Seiten",
            "Wir schreiben Ihre Texte nach einem 30-minütigen Gespräch",
            "Anfrageformular",
            "Google-Unternehmensprofil eingerichtet",
            "Cookie-Banner und Rechtstexte aus Ihren Angaben",
            "2 Korrekturrunden, danach 14 Tage kleine Änderungen"
          ]
        },
        {
          name: "Professional",
          price: "990 €",
          unit: "einmalig",
          svc: "web",
          cta: "Professional bestellen",
          p: "Für Unternehmen, die in zwei Sprachen verkaufen. Fertig in etwa 4 Wochen.",
          incl: [
            "Bis zu 8 Seiten in 2 Sprachen, von uns übersetzt",
            "Wir schreiben Ihre Texte nach einem 60-minütigen Gespräch",
            "Buchungs- oder Angebotsformular",
            "Seitentitel und Texte für Ihre wichtigsten Suchbegriffe",
            "Cookie-Banner und Rechtstexte in beiden Sprachen",
            "3 Korrekturrunden, danach 30 Tage kleine Änderungen"
          ]
        }
      ],
      note: "Extras: jede weitere Seite 60 €. Eine weitere Sprache für eine Business-Website 190 €. Online-Shops erhalten ein eigenes Angebot."
    },
    gdpr: {
      chip: "DSGVO",
      label: "DSGVO & Compliance",
      h2: "Beginnen Sie mit einem *kostenlosen Check.*",
      lead: "Wir schauen zuerst nach. Sie zahlen nur, wenn etwas zu beheben ist und wir es für Sie tun sollen.",
      plans: [
        {
          name: "Website-Check",
          price: "0 €",
          unit: "kostenlos",
          svc: "check",
          check: true,
          cta: "Website prüfen lassen",
          p: "Eine kurze, verständliche Liste mit dem, was uns auffällt.",
          incl: [
            "Cookies und Banner",
            "Schriftarten und andere externe Dienste",
            "Formulare",
            "Datenschutzerklärung und Impressum"
          ]
        },
        {
          name: "DSGVO- & Cookie-Behebung",
          price: "ab 99 €",
          unit: "einmalig",
          svc: "check",
          cta: "Behebung anfragen",
          hl: true,
          p: "Wir beheben auf einer Standard-Website, was der Check gefunden hat.",
          incl: [
            "Cookie-Banner mit gleichwertigem Annehmen und Ablehnen",
            "Tracker bis zur Einwilligung blockiert, soweit Ihre Plattform es zulässt",
            "Datenschutzerklärung und Impressum aus Ihren Angaben vervollständigt",
            "Hinweise an Ihren Formularen",
            "Kostenlose zweite Prüfung"
          ]
        },
        {
          name: "Office Setup",
          price: "390 €",
          unit: "einmalig",
          svc: "compliance",
          cta: "Office Setup anfragen",
          p: "Website und Unterlagen in Ordnung, ohne bei null anzufangen.",
          incl: [
            "Alles aus der DSGVO- & Cookie-Behebung",
            "DSGVO-Kit und KI-Richtlinien-Paket in Word, Excel und PDF",
            "90 Minuten Videocall, um die Kits mit Ihnen einzurichten",
            "Ihre ersten Verzeichnisse in Excel begonnen",
            "Liste der offenen Punkte mit Terminen",
            "Nachkontrolle nach 3 Monaten"
          ]
        }
      ],
      note: "Praktische Umsetzung auf Basis Ihrer Angaben. Keine Rechtsberatung und keine Garantie für vollständige Konformität."
    },
    seller: {
      chip: "Importeure & Shops",
      label: "Importeure & Online-Shops",
      h2: "Ihre Produkte, bereit für die *EU-Regeln.*",
      lead: "Verkaufen Sie importierte Produkte online? Hersteller, verantwortliche Person in der EU, Produktangaben und Warnhinweise müssen schon im Angebot stehen. Wir prüfen Ihre Seiten und schließen die Lücken.",
      plans: [
        {
          name: "EU Seller Check",
          price: "290 €",
          unit: "einmalig",
          svc: "compliance",
          cta: "Check anfragen",
          p: "Sehen Sie, wo Sie stehen. Fertig in 5 Arbeitstagen.",
          incl: [
            "10 Produktseiten geprüft",
            "Bericht: was vorhanden ist und was fehlt",
            "Cookies und Rechtstexte im Shop geprüft",
            "Briefvorlage für Ihre Lieferanten",
            "30 Minuten Videocall",
            "Wird angerechnet, wenn Sie das Paket innerhalb von 30 Tagen bestellen"
          ]
        },
        {
          name: "EU Seller Package",
          price: "890 €",
          unit: "einmalig",
          svc: "compliance",
          cta: "Paket anfragen",
          hl: true,
          badge: true,
          p: "Wir prüfen, ordnen und aktualisieren. Fertig etwa 3 Wochen, nachdem wir Ihre Angaben haben.",
          incl: [
            "25 Produktseiten geprüft und mit Ihren Angaben aktualisiert",
            "Excel-Datei mit allen Produkten, Dokumenten und offenen Punkten",
            "Schreiben an Ihre Lieferanten mit den fehlenden Dokumenten",
            "Bis zu 1.000 Wörter Warnhinweise übersetzt, Deutsch und Englisch",
            "Cookies und Rechtstexte im Shop in Ordnung gebracht",
            "Aufgabenliste zu den Verpackungsregeln in Deutschland",
            "Unser Handbuch für Importeure und 60 Minuten Videocall"
          ]
        }
      ],
      note: "Jede weitere Produktseite 15 €. Nicht enthalten: Tätigkeit als verantwortliche Person in der EU, Produkttests, CE-Kennzeichnung, Registrierungen in Ihrem Namen und Rechtsberatung."
    },
    month: {
      chip: "Monatliche Betreuung",
      label: "Monatliche Betreuung",
      h2: "Wir halten alles aktuell. *Sie führen Ihr Geschäft.*",
      lead: "Jede Stufe enthält die vorherige. Mindestens 3 Monate, danach monatlich kündbar.",
      plans: [
        {
          name: "Care",
          price: "49 €",
          unit: "pro Monat",
          svc: "web",
          cta: "Care wählen",
          p: "Für jede Website, die aktuell bleiben soll.",
          incl: [
            "Updates und 30 Minuten Änderungen pro Monat",
            "Prüfung von Cookies und Rechtstexten alle 3 Monate",
            "Domain-Verlängerung inklusive",
            "Kurzer Bericht per E-Mail alle 3 Monate"
          ]
        },
        {
          name: "Visible",
          price: "150 €",
          unit: "pro Monat",
          svc: "design",
          cta: "Visible wählen",
          hl: true,
          p: "Für Salons, Studios und Handwerk, die neue Kunden gewinnen möchten.",
          incl: [
            "Alles aus Care, mit 1 Stunde Änderungen",
            "8 Social-Media-Beiträge pro Monat auf 2 Kanälen",
            "2 Beiträge pro Monat im Google-Unternehmensprofil",
            "Einseitiger Bericht jeden Monat"
          ]
        },
        {
          name: "Growth",
          price: "400 €",
          unit: "pro Monat",
          svc: "design",
          cta: "Growth wählen",
          p: "Für Shops und Unternehmen, die regelmäßig veröffentlichen.",
          incl: [
            "Alles aus Visible, mit 2 Stunden Änderungen",
            "12 Beiträge pro Monat auf 3 Kanälen, davon 4 Kurzvideos",
            "4 Beiträge pro Monat im Google-Unternehmensprofil",
            "1 Artikel pro Monat für Ihre Website",
            "Beiträge und Artikel in 2 Sprachen",
            "30 Minuten Gespräch jeden Monat"
          ]
        }
      ],
      note: "Shops können bis zu 10 neue Produktseiten pro Monat für 120 € ergänzen. Werbebudget ist nicht enthalten."
    },
    faqLabel: "Fragen",
    faqH: "Gut zu wissen.",
    faq: [
      [
        "Wie bezahle ich?",
        "Die Starter-Website und die DSGVO-Behebung bezahlen Sie, wenn die Arbeit online ist. Bei allen anderen einmaligen Paketen zahlen Sie die Hälfte zu Beginn und die Hälfte bei Lieferung. Die monatliche Betreuung wird am Monatsanfang bezahlt."
      ],
      [
        "Ab wann läuft die Lieferzeit?",
        "Sobald wir Ihre Texte, Fotos und Zugänge haben."
      ],
      [
        "Was, wenn ich etwas anderes brauche?",
        "Sagen Sie es uns. Sie erhalten vorher einen Preis und entscheiden dann."
      ],
      [
        "Kann ich die monatliche Stufe wechseln?",
        "Ja, von einem Monat zum nächsten. Nach den ersten 3 Monaten können Sie auch monatlich kündigen."
      ],
      [
        "Ist das Rechtsberatung?",
        "Nein. Wir setzen praktisch um und bereiten Texte aus Ihren Angaben vor. Für Rechtsberatung wenden Sie sich bitte an eine Anwältin oder einen Anwalt."
      ]
    ],
    vat: "Preise zzgl. MwSt., sofern anwendbar.",
    band: {
      h2: "Nicht sicher, welches *passt?*",
      lead: "Beschreiben Sie Ihr Geschäft in zwei Sätzen. Wir schlagen das kleinste Paket vor, das reicht.",
      cta: "Fragen Sie uns"
    }
  },
  nl: {
    slug: "pakketten/",
    nav: "Pakketten & prijzen",
    navShort: "Prijzen",
    meta: {
      title: "Pakketten & prijzen: websites, AVG, EU-verkopers | Lexora Digital",
      desc: "Vaste prijzen voor websites, AVG- en cookieherstel, productpagina's voor webshops en maandelijks onderhoud. U kent de prijs voordat wij beginnen."
    },
    hero: {
      label: "Pakketten & prijzen",
      h1: "Duidelijke pakketten. *Vaste prijzen.*",
      lead: "Websites, AVG, productpagina's voor de EU-markt en maandelijks onderhoud. U weet altijd vooraf wat u krijgt en wat het kost.",
      cta1: "Start een project",
      cta2: "Gratis websitecheck"
    },
    jump: "Ga naar",
    incl: "Inbegrepen",
    popular: "Ideaal voor webshops",
    web: {
      chip: "Websites",
      label: "Websites",
      h2: "Een website die *aanvragen* oplevert.",
      lead: "Drie formaten, elk met één prijs. Uw domein is in elk pakket het eerste jaar inbegrepen, daarna kost het € 20 per jaar.",
      plans: [
        {
          name: "Starter",
          price: "vanaf € 290",
          unit: "eenmalig",
          svc: "web",
          cta: "Starter bestellen",
          p: "Eén pagina voor salons, studio's en vakmensen. Klaar ongeveer 2 dagen nadat wij uw inhoud hebben.",
          incl: [
            "Eén pagina met maximaal 6 onderdelen",
            "Uw teksten, foto's en logo",
            "Telefoon, e-mail, kaart en WhatsApp-knop",
            "Links naar uw juridische pagina's, geen onnodige trackers",
            "Pagina aangemeld bij Google",
            "1 correctieronde vóór de lancering"
          ]
        },
        {
          name: "Business",
          price: "€ 490",
          unit: "eenmalig",
          svc: "web",
          cta: "Business bestellen",
          hl: true,
          p: "Voor lokale bedrijven met meerdere diensten. Klaar in ongeveer 2 weken.",
          incl: [
            "Maximaal 5 pagina's",
            "Wij schrijven uw teksten na een gesprek van 30 minuten",
            "Aanvraagformulier",
            "Google-bedrijfsprofiel ingesteld",
            "Cookiebanner en juridische pagina's op basis van uw gegevens",
            "2 correctierondes, daarna 14 dagen kleine wijzigingen"
          ]
        },
        {
          name: "Professional",
          price: "€ 990",
          unit: "eenmalig",
          svc: "web",
          cta: "Professional bestellen",
          p: "Voor bedrijven die in twee talen verkopen. Klaar in ongeveer 4 weken.",
          incl: [
            "Maximaal 8 pagina's in 2 talen, door ons vertaald",
            "Wij schrijven uw teksten na een gesprek van 60 minuten",
            "Boekings- of offerteformulier",
            "Paginatitels en teksten voor uw belangrijkste zoekwoorden",
            "Cookiebanner en juridische pagina's in beide talen",
            "3 correctierondes, daarna 30 dagen kleine wijzigingen"
          ]
        }
      ],
      note: "Extra's: elke extra pagina € 60. Een extra taal voor een Business-website € 190. Webshops krijgen een eigen offerte."
    },
    gdpr: {
      chip: "AVG",
      label: "AVG & compliance",
      h2: "Begin met een *gratis check.*",
      lead: "Wij kijken eerst. U betaalt alleen als er iets hersteld moet worden en u wilt dat wij het doen.",
      plans: [
        {
          name: "Websitecheck",
          price: "€ 0",
          unit: "gratis",
          svc: "check",
          check: true,
          cta: "Controleer mijn website",
          p: "Een korte lijst in duidelijke taal met wat wij hebben gevonden.",
          incl: [
            "Cookies en banner",
            "Lettertypen en andere externe diensten",
            "Formulieren",
            "Privacyverklaring en bedrijfsgegevens"
          ]
        },
        {
          name: "AVG- & cookieherstel",
          price: "vanaf € 99",
          unit: "eenmalig",
          svc: "check",
          cta: "Herstel aanvragen",
          hl: true,
          p: "Wij herstellen op een standaardwebsite wat de check heeft gevonden.",
          incl: [
            "Cookiebanner met gelijkwaardig Accepteren en Weigeren",
            "Trackers geblokkeerd tot toestemming, waar uw platform dat toelaat",
            "Privacyverklaring en bedrijfsgegevens aangevuld op basis van uw gegevens",
            "Toelichting bij uw formulieren",
            "Gratis tweede check"
          ]
        },
        {
          name: "Office Setup",
          price: "€ 390",
          unit: "eenmalig",
          svc: "compliance",
          cta: "Office Setup aanvragen",
          p: "Website en papierwerk op orde, zonder met een lege pagina te beginnen.",
          incl: [
            "Alles uit het AVG- & cookieherstel",
            "AVG-kit en AI-beleidskit in Word, Excel en PDF",
            "Videogesprek van 90 minuten om de kits samen in te richten",
            "Uw eerste registers gestart in Excel",
            "Lijst met open punten en datums",
            "Vervolgcheck na 3 maanden"
          ]
        }
      ],
      note: "Praktisch werk op basis van uw gegevens. Geen juridisch advies en geen garantie op volledige naleving."
    },
    seller: {
      chip: "Importeurs & webshops",
      label: "Importeurs & webshops",
      h2: "Uw producten, klaar voor de *EU-regels.*",
      lead: "Verkoopt u geïmporteerde producten online? De fabrikant, de verantwoordelijke persoon in de EU, de productgegevens en de waarschuwingen moeten al in het aanbod staan. Wij controleren uw pagina's en vullen aan wat ontbreekt.",
      plans: [
        {
          name: "EU Seller Check",
          price: "€ 290",
          unit: "eenmalig",
          svc: "compliance",
          cta: "Check aanvragen",
          p: "Zie waar u staat. Klaar in 5 werkdagen.",
          incl: [
            "10 productpagina's gecontroleerd",
            "Rapport: wat er is en wat ontbreekt",
            "Cookies en juridische pagina's van de shop gecontroleerd",
            "Voorbeeldbrief voor uw leveranciers",
            "Videogesprek van 30 minuten",
            "Wordt verrekend als u het pakket binnen 30 dagen bestelt"
          ]
        },
        {
          name: "EU Seller Package",
          price: "€ 890",
          unit: "eenmalig",
          svc: "compliance",
          cta: "Pakket aanvragen",
          hl: true,
          badge: true,
          p: "Wij controleren, ordenen en werken bij. Klaar ongeveer 3 weken nadat wij uw gegevens hebben.",
          incl: [
            "25 productpagina's gecontroleerd en bijgewerkt met uw gegevens",
            "Excel-bestand met alle producten, documenten en open punten",
            "Brief aan uw leveranciers met de ontbrekende documenten",
            "Tot 1.000 woorden waarschuwingen vertaald, Duits en Engels",
            "Cookies en juridische pagina's van de shop hersteld",
            "Takenlijst voor de verpakkingsregels in Duitsland",
            "Ons handboek voor importeurs en een videogesprek van 60 minuten"
          ]
        }
      ],
      note: "Elke extra productpagina € 15. Niet inbegrepen: optreden als verantwoordelijke persoon in de EU, producttests, CE-markering, registraties op uw naam en juridisch advies."
    },
    month: {
      chip: "Maandelijks onderhoud",
      label: "Maandelijks onderhoud",
      h2: "Wij houden alles draaiend. *U runt uw bedrijf.*",
      lead: "Elk niveau bevat het vorige. Minimaal 3 maanden, daarna per maand opzegbaar.",
      plans: [
        {
          name: "Care",
          price: "€ 49",
          unit: "per maand",
          svc: "web",
          cta: "Kies Care",
          p: "Voor elke website die actueel moet blijven.",
          incl: [
            "Updates en 30 minuten wijzigingen per maand",
            "Check van cookies en juridische pagina's elke 3 maanden",
            "Domeinverlenging inbegrepen",
            "Kort rapport per e-mail elke 3 maanden"
          ]
        },
        {
          name: "Visible",
          price: "€ 150",
          unit: "per maand",
          svc: "design",
          cta: "Kies Visible",
          hl: true,
          p: "Voor salons, studio's en vakmensen die nieuwe klanten willen.",
          incl: [
            "Alles uit Care, met 1 uur wijzigingen",
            "8 socialmediaberichten per maand op 2 kanalen",
            "2 updates per maand in uw Google-bedrijfsprofiel",
            "Elke maand een rapport van één pagina"
          ]
        },
        {
          name: "Growth",
          price: "€ 400",
          unit: "per maand",
          svc: "design",
          cta: "Kies Growth",
          p: "Voor webshops en bedrijven die regelmatig publiceren.",
          incl: [
            "Alles uit Visible, met 2 uur wijzigingen",
            "12 berichten per maand op 3 kanalen, waarvan 4 korte video's",
            "4 updates per maand in uw Google-bedrijfsprofiel",
            "1 artikel per maand voor uw website",
            "Berichten en artikel in 2 talen",
            "Elke maand een gesprek van 30 minuten"
          ]
        }
      ],
      note: "Webshops kunnen voor € 120 per maand tot 10 nieuwe productpagina's toevoegen. Advertentiebudget is niet inbegrepen."
    },
    faqLabel: "Vragen",
    faqH: "Goed om te weten.",
    faq: [
      [
        "Hoe betaal ik?",
        "De Starter-website en het AVG-herstel betaalt u als het werk online staat. Bij alle andere eenmalige pakketten betaalt u de helft bij de start en de helft bij oplevering. Maandelijks onderhoud betaalt u aan het begin van elke maand."
      ],
      [
        "Wanneer begint de levertijd?",
        "Zodra wij uw teksten, foto's en toegangsgegevens hebben."
      ],
      [
        "En als ik iets anders nodig heb?",
        "Vertel het ons. U krijgt vooraf een prijs en u beslist."
      ],
      [
        "Kan ik van maandniveau wisselen?",
        "Ja, van de ene maand op de andere. Na de eerste 3 maanden kunt u ook elke maand opzeggen."
      ],
      [
        "Is dit juridisch advies?",
        "Nee. Wij doen praktisch werk en stellen teksten op basis van uw gegevens op. Vraag voor juridisch advies een advocaat of jurist."
      ]
    ],
    vat: "Prijzen zijn exclusief btw, indien van toepassing.",
    band: {
      h2: "Niet zeker welk pakket *past?*",
      lead: "Vertel in twee zinnen wat u doet. Wij stellen het kleinste pakket voor dat volstaat.",
      cta: "Vraag het ons"
    }
  },
  es: {
    slug: "precios/",
    nav: "Paquetes y precios",
    navShort: "Precios",
    meta: {
      title: "Paquetes y precios: webs, RGPD, vendedores UE | Lexora Digital",
      desc: "Precios fijos para webs, correcciones de RGPD y cookies, fichas de producto para tiendas online y mantenimiento mensual. Sabe el precio antes de empezar."
    },
    hero: {
      label: "Paquetes y precios",
      h1: "Paquetes claros. *Precios fijos.*",
      lead: "Webs, RGPD, fichas de producto para el mercado de la UE y mantenimiento mensual. Siempre sabe qué recibe y cuánto cuesta antes de empezar.",
      cta1: "Iniciar un proyecto",
      cta2: "Revisión web gratuita"
    },
    jump: "Ir a",
    incl: "Incluido",
    popular: "Ideal para tiendas",
    web: {
      chip: "Webs",
      label: "Webs",
      h2: "Una web que trae *consultas.*",
      lead: "Tres tamaños, un precio para cada uno. El dominio está incluido el primer año en todos los paquetes; después cuesta 20 € al año.",
      plans: [
        {
          name: "Starter",
          price: "desde 290 €",
          unit: "pago único",
          svc: "web",
          cta: "Pedir Starter",
          p: "Una página para salones, estudios y oficios. Lista unos 2 días después de recibir su contenido.",
          incl: [
            "Una página con hasta 6 secciones",
            "Sus textos, fotos y logotipo",
            "Teléfono, correo, mapa y botón de WhatsApp",
            "Enlaces a sus páginas legales, sin rastreadores innecesarios",
            "Página enviada a Google",
            "1 ronda de cambios antes de publicar"
          ]
        },
        {
          name: "Business",
          price: "490 €",
          unit: "pago único",
          svc: "web",
          cta: "Pedir Business",
          hl: true,
          p: "Para empresas locales con varios servicios. Lista en unas 2 semanas.",
          incl: [
            "Hasta 5 páginas",
            "Escribimos sus textos tras una llamada de 30 minutos",
            "Formulario de contacto",
            "Perfil de Empresa en Google configurado",
            "Banner de cookies y páginas legales a partir de sus datos",
            "2 rondas de cambios y después 14 días de pequeños ajustes"
          ]
        },
        {
          name: "Professional",
          price: "990 €",
          unit: "pago único",
          svc: "web",
          cta: "Pedir Professional",
          p: "Para empresas que venden en dos idiomas. Lista en unas 4 semanas.",
          incl: [
            "Hasta 8 páginas en 2 idiomas, traducidas por nosotros",
            "Escribimos sus textos tras una llamada de 60 minutos",
            "Formulario de reserva o presupuesto",
            "Títulos y textos para sus búsquedas más importantes",
            "Banner de cookies y páginas legales en ambos idiomas",
            "3 rondas de cambios y después 30 días de pequeños ajustes"
          ]
        }
      ],
      note: "Extras: cada página adicional, 60 €. Un idioma más para una web Business, 190 €. Las tiendas online reciben un presupuesto propio."
    },
    gdpr: {
      chip: "RGPD",
      label: "RGPD y cumplimiento",
      h2: "Empiece con una *revisión gratuita.*",
      lead: "Primero miramos. Solo paga si hay algo que corregir y quiere que lo hagamos nosotros.",
      plans: [
        {
          name: "Revisión web",
          price: "0 €",
          unit: "gratis",
          svc: "check",
          check: true,
          cta: "Revisar mi web",
          p: "Una lista breve y clara de lo que hemos encontrado.",
          incl: [
            "Cookies y banner",
            "Fuentes y otros servicios externos",
            "Formularios",
            "Política de privacidad y aviso legal"
          ]
        },
        {
          name: "Corrección RGPD y cookies",
          price: "desde 99 €",
          unit: "pago único",
          svc: "check",
          cta: "Solicitar la corrección",
          hl: true,
          p: "Corregimos en una web estándar lo que encontró la revisión.",
          incl: [
            "Banner de cookies con Aceptar y Rechazar al mismo nivel",
            "Rastreadores bloqueados hasta el consentimiento, si su plataforma lo permite",
            "Política de privacidad y aviso legal completados con sus datos",
            "Avisos junto a sus formularios",
            "Segunda revisión gratuita"
          ]
        },
        {
          name: "Office Setup",
          price: "390 €",
          unit: "pago único",
          svc: "compliance",
          cta: "Solicitar Office Setup",
          p: "La web y los documentos de la oficina en orden, sin partir de una página en blanco.",
          incl: [
            "Todo lo de la corrección RGPD y cookies",
            "Kit de RGPD y kit de política de IA en Word, Excel y PDF",
            "Videollamada de 90 minutos para preparar los kits con usted",
            "Sus primeros registros iniciados en Excel",
            "Lista de puntos pendientes con fechas",
            "Nueva revisión a los 3 meses"
          ]
        }
      ],
      note: "Trabajo práctico basado en sus datos. No es asesoramiento jurídico ni garantiza un cumplimiento total."
    },
    seller: {
      chip: "Importadores y tiendas",
      label: "Importadores y tiendas online",
      h2: "Sus productos, listos para las *normas de la UE.*",
      lead: "¿Vende productos importados en internet? El fabricante, la persona responsable en la UE, los datos del producto y las advertencias deben figurar ya en la oferta. Revisamos sus fichas y completamos lo que falta.",
      plans: [
        {
          name: "EU Seller Check",
          price: "290 €",
          unit: "pago único",
          svc: "compliance",
          cta: "Solicitar la revisión",
          p: "Sepa en qué punto está. Listo en 5 días laborables.",
          incl: [
            "10 fichas de producto revisadas",
            "Informe: qué hay y qué falta",
            "Cookies y páginas legales de la tienda revisadas",
            "Modelo de carta para sus proveedores",
            "Videollamada de 30 minutos",
            "Se descuenta si pide el paquete en un plazo de 30 días"
          ]
        },
        {
          name: "EU Seller Package",
          price: "890 €",
          unit: "pago único",
          svc: "compliance",
          cta: "Solicitar el paquete",
          hl: true,
          badge: true,
          p: "Revisamos, ordenamos y actualizamos. Listo unas 3 semanas después de recibir sus datos.",
          incl: [
            "25 fichas de producto revisadas y actualizadas con los datos que nos facilite",
            "Archivo Excel con todos los productos, documentos y puntos pendientes",
            "Carta a sus proveedores con los documentos que faltan",
            "Hasta 1.000 palabras de advertencias traducidas, alemán e inglés",
            "Cookies y páginas legales de la tienda corregidas",
            "Lista de tareas sobre las normas de envases en Alemania",
            "Nuestro manual para importadores y una videollamada de 60 minutos"
          ]
        }
      ],
      note: "Cada ficha adicional, 15 €. No incluido: actuar como persona responsable en la UE, ensayos de producto, marcado CE, registros a su nombre y asesoramiento jurídico."
    },
    month: {
      chip: "Mantenimiento mensual",
      label: "Mantenimiento mensual",
      h2: "Nosotros lo mantenemos. *Usted lleva su negocio.*",
      lead: "Cada nivel incluye el anterior. Mínimo 3 meses; después puede cancelar cualquier mes.",
      plans: [
        {
          name: "Care",
          price: "49 €",
          unit: "al mes",
          svc: "web",
          cta: "Elegir Care",
          p: "Para cualquier web que deba estar al día.",
          incl: [
            "Actualizaciones y 30 minutos de cambios al mes",
            "Revisión de cookies y páginas legales cada 3 meses",
            "Renovación del dominio incluida",
            "Informe breve por correo cada 3 meses"
          ]
        },
        {
          name: "Visible",
          price: "150 €",
          unit: "al mes",
          svc: "design",
          cta: "Elegir Visible",
          hl: true,
          p: "Para salones, estudios y oficios que quieren nuevos clientes.",
          incl: [
            "Todo lo de Care, con 1 hora de cambios",
            "8 publicaciones al mes en 2 redes sociales",
            "2 publicaciones al mes en su Perfil de Empresa en Google",
            "Informe de una página cada mes"
          ]
        },
        {
          name: "Growth",
          price: "400 €",
          unit: "al mes",
          svc: "design",
          cta: "Elegir Growth",
          p: "Para tiendas y empresas que publican con regularidad.",
          incl: [
            "Todo lo de Visible, con 2 horas de cambios",
            "12 publicaciones al mes en 3 redes, 4 de ellas vídeos cortos",
            "4 publicaciones al mes en su Perfil de Empresa en Google",
            "1 artículo al mes para su web",
            "Publicaciones y artículo en 2 idiomas",
            "Llamada de 30 minutos cada mes"
          ]
        }
      ],
      note: "Las tiendas pueden añadir hasta 10 fichas de producto nuevas al mes por 120 €. El presupuesto publicitario no está incluido."
    },
    faqLabel: "Preguntas",
    faqH: "Conviene saberlo.",
    faq: [
      [
        "¿Cómo pago?",
        "La web Starter y la corrección RGPD se pagan cuando el trabajo está publicado. En los demás paquetes de pago único abona la mitad al empezar y la mitad en la entrega. El mantenimiento se paga al inicio de cada mes."
      ],
      [
        "¿Cuándo empieza el plazo de entrega?",
        "En cuanto tenemos sus textos, fotos y accesos."
      ],
      [
        "¿Y si necesito otra cosa?",
        "Díganoslo. Recibe un precio antes de empezar y usted decide."
      ],
      [
        "¿Puedo cambiar de nivel mensual?",
        "Sí, de un mes a otro. Tras los 3 primeros meses también puede cancelar cualquier mes."
      ],
      [
        "¿Es asesoramiento jurídico?",
        "No. Hacemos trabajo práctico y preparamos textos a partir de sus datos. Para asesoramiento jurídico, consulte a un abogado."
      ]
    ],
    vat: "Precios sin IVA, cuando proceda.",
    band: {
      h2: "¿No sabe cuál le *conviene?*",
      lead: "Cuéntenos en dos frases a qué se dedica. Le proponemos el paquete más pequeño que le sirva.",
      cta: "Pregúntenos"
    }
  },
  hr: {
    slug: "cijene/",
    nav: "Paketi i cijene",
    navShort: "Cijene",
    meta: {
      title: "Paketi i cijene: web stranice, GDPR, prodaja u EU | Lexora Digital",
      desc: "Fiksne cijene za web stranice, GDPR i kolačiće, stranice proizvoda za web trgovine i mjesečno održavanje. Cijenu znate prije početka."
    },
    hero: {
      label: "Paketi i cijene",
      h1: "Jasni paketi. *Fiksne cijene.*",
      lead: "Web stranice, GDPR, stranice proizvoda za tržište EU-a i mjesečno održavanje. Uvijek unaprijed znate što dobivate i koliko to stoji.",
      cta1: "Pokrenite projekt",
      cta2: "Besplatna provjera stranice"
    },
    jump: "Idi na",
    incl: "Uključeno",
    popular: "Najbolje za trgovine",
    web: {
      chip: "Web stranice",
      label: "Web stranice",
      h2: "Web stranica koja donosi *upite.*",
      lead: "Tri veličine, svaka s jednom cijenom. Domena je u svakom paketu uključena prvu godinu, nakon toga stoji 20 € godišnje.",
      plans: [
        {
          name: "Starter",
          price: "od 290 €",
          unit: "jednokratno",
          svc: "web",
          cta: "Naručite Starter",
          p: "Jedna stranica za salone, studije i obrte. Gotova otprilike 2 dana nakon što dobijemo vaš sadržaj.",
          incl: [
            "Jedna stranica s najviše 6 cjelina",
            "Vaši tekstovi, fotografije i logotip",
            "Telefon, e-mail, karta i gumb za WhatsApp",
            "Poveznice na pravne stranice, bez nepotrebnog praćenja",
            "Stranica prijavljena Googleu",
            "1 krug izmjena prije objave"
          ]
        },
        {
          name: "Business",
          price: "490 €",
          unit: "jednokratno",
          svc: "web",
          cta: "Naručite Business",
          hl: true,
          p: "Za lokalne tvrtke s više usluga. Gotovo za otprilike 2 tjedna.",
          incl: [
            "Do 5 stranica",
            "Pišemo vaše tekstove nakon razgovora od 30 minuta",
            "Obrazac za upite",
            "Postavljen poslovni profil na Googleu",
            "Obavijest o kolačićima i pravne stranice prema vašim podacima",
            "2 kruga izmjena, zatim 14 dana manjih izmjena"
          ]
        },
        {
          name: "Professional",
          price: "990 €",
          unit: "jednokratno",
          svc: "web",
          cta: "Naručite Professional",
          p: "Za tvrtke koje prodaju na dva jezika. Gotovo za otprilike 4 tjedna.",
          incl: [
            "Do 8 stranica na 2 jezika, prevodimo mi",
            "Pišemo vaše tekstove nakon razgovora od 60 minuta",
            "Obrazac za rezervaciju ili ponudu",
            "Naslovi i tekstovi za vaše najvažnije pojmove pretraživanja",
            "Obavijest o kolačićima i pravne stranice na oba jezika",
            "3 kruga izmjena, zatim 30 dana manjih izmjena"
          ]
        }
      ],
      note: "Dodatno: svaka sljedeća stranica 60 €. Još jedan jezik za Business stranicu 190 €. Web trgovine dobivaju posebnu ponudu."
    },
    gdpr: {
      chip: "GDPR",
      label: "GDPR i usklađenost",
      h2: "Počnite *besplatnom provjerom.*",
      lead: "Prvo pogledamo. Plaćate samo ako nešto treba popraviti i želite da to učinimo mi.",
      plans: [
        {
          name: "Provjera stranice",
          price: "0 €",
          unit: "besplatno",
          svc: "check",
          check: true,
          cta: "Provjerite moju stranicu",
          p: "Kratak popis jasnim jezikom o tome što smo pronašli.",
          incl: [
            "Kolačići i obavijest",
            "Fontovi i druge vanjske usluge",
            "Obrasci",
            "Politika privatnosti i podaci o tvrtki"
          ]
        },
        {
          name: "GDPR i kolačići: popravak",
          price: "od 99 €",
          unit: "jednokratno",
          svc: "check",
          cta: "Zatražite popravak",
          hl: true,
          p: "Na standardnoj stranici popravljamo ono što je provjera pronašla.",
          incl: [
            "Obavijest o kolačićima s ravnopravnim Prihvati i Odbij",
            "Praćenje blokirano do privole, gdje vaša platforma to dopušta",
            "Politika privatnosti i podaci o tvrtki dopunjeni prema vašim podacima",
            "Napomene uz vaše obrasce",
            "Besplatna druga provjera"
          ]
        },
        {
          name: "Office Setup",
          price: "390 €",
          unit: "jednokratno",
          svc: "compliance",
          cta: "Zatražite Office Setup",
          p: "Stranica i uredska dokumentacija u redu, bez kretanja od prazne stranice.",
          incl: [
            "Sve iz popravka za GDPR i kolačiće",
            "GDPR komplet i komplet pravila za AI u Wordu, Excelu i PDF-u",
            "Videopoziv od 90 minuta za postavljanje kompleta s vama",
            "Vaše prve evidencije započete u Excelu",
            "Popis otvorenih točaka s rokovima",
            "Ponovna provjera nakon 3 mjeseca"
          ]
        }
      ],
      note: "Praktičan rad na temelju vaših podataka. Nije pravni savjet i ne jamči potpunu usklađenost."
    },
    seller: {
      chip: "Uvoznici i trgovine",
      label: "Uvoznici i web trgovine",
      h2: "Vaši proizvodi, spremni za *pravila EU-a.*",
      lead: "Prodajete li uvezene proizvode na internetu? Proizvođač, odgovorna osoba u EU-u, podaci o proizvodu i upozorenja moraju već biti u ponudi. Pregledavamo vaše stranice i dopunjujemo ono što nedostaje.",
      plans: [
        {
          name: "EU Seller Check",
          price: "290 €",
          unit: "jednokratno",
          svc: "compliance",
          cta: "Zatražite provjeru",
          p: "Saznajte na čemu ste. Gotovo za 5 radnih dana.",
          incl: [
            "Pregledano 10 stranica proizvoda",
            "Izvještaj: što postoji, a što nedostaje",
            "Pregledani kolačići i pravne stranice trgovine",
            "Predložak pisma za vaše dobavljače",
            "Videopoziv od 30 minuta",
            "Odbija se od cijene ako paket naručite u roku od 30 dana"
          ]
        },
        {
          name: "EU Seller Package",
          price: "890 €",
          unit: "jednokratno",
          svc: "compliance",
          cta: "Zatražite paket",
          hl: true,
          badge: true,
          p: "Pregledavamo, sređujemo i ažuriramo. Gotovo otprilike 3 tjedna nakon što dobijemo vaše podatke.",
          incl: [
            "25 stranica proizvoda pregledano i ažurirano vašim podacima",
            "Excel datoteka sa svim proizvodima, dokumentima i otvorenim točkama",
            "Pismo vašim dobavljačima s popisom dokumenata koji nedostaju",
            "Do 1.000 riječi upozorenja prevedeno, njemački i engleski",
            "Sređeni kolačići i pravne stranice trgovine",
            "Popis zadataka za pravila o ambalaži u Njemačkoj",
            "Naš priručnik za uvoznike i videopoziv od 60 minuta"
          ]
        }
      ],
      note: "Svaka sljedeća stranica proizvoda 15 €. Nije uključeno: uloga odgovorne osobe u EU-u, ispitivanje proizvoda, oznaka CE, registracije na vaše ime i pravni savjeti."
    },
    month: {
      chip: "Mjesečno održavanje",
      label: "Mjesečno održavanje",
      h2: "Mi brinemo o stranici. *Vi vodite posao.*",
      lead: "Svaka razina sadrži prethodnu. Najmanje 3 mjeseca, zatim otkaz svaki mjesec.",
      plans: [
        {
          name: "Care",
          price: "49 €",
          unit: "mjesečno",
          svc: "web",
          cta: "Odaberite Care",
          p: "Za svaku stranicu koja treba ostati ažurna.",
          incl: [
            "Ažuriranja i 30 minuta izmjena mjesečno",
            "Provjera kolačića i pravnih stranica svaka 3 mjeseca",
            "Uključeno produljenje domene",
            "Kratak izvještaj e-poštom svaka 3 mjeseca"
          ]
        },
        {
          name: "Visible",
          price: "150 €",
          unit: "mjesečno",
          svc: "design",
          cta: "Odaberite Visible",
          hl: true,
          p: "Za salone, studije i obrte koji žele nove klijente.",
          incl: [
            "Sve iz razine Care, s 1 satom izmjena",
            "8 objava mjesečno na 2 društvene mreže",
            "2 objave mjesečno na poslovnom profilu na Googleu",
            "Izvještaj na jednoj stranici svaki mjesec"
          ]
        },
        {
          name: "Growth",
          price: "400 €",
          unit: "mjesečno",
          svc: "design",
          cta: "Odaberite Growth",
          p: "Za trgovine i tvrtke koje redovito objavljuju.",
          incl: [
            "Sve iz razine Visible, s 2 sata izmjena",
            "12 objava mjesečno na 3 mreže, od toga 4 kratka videa",
            "4 objave mjesečno na poslovnom profilu na Googleu",
            "1 članak mjesečno za vašu stranicu",
            "Objave i članak na 2 jezika",
            "Razgovor od 30 minuta svaki mjesec"
          ]
        }
      ],
      note: "Trgovine mogu dodati do 10 novih stranica proizvoda mjesečno za 120 €. Budžet za oglase nije uključen."
    },
    faqLabel: "Pitanja",
    faqH: "Dobro je znati.",
    faq: [
      [
        "Kako plaćam?",
        "Starter stranicu i GDPR popravak plaćate kada je posao objavljen. Za sve ostale jednokratne pakete plaćate polovicu na početku i polovicu pri isporuci. Mjesečno održavanje plaća se početkom svakog mjeseca."
      ],
      [
        "Kada počinje rok isporuke?",
        "Čim dobijemo vaše tekstove, fotografije i pristupne podatke."
      ],
      [
        "Što ako trebam nešto drugo?",
        "Recite nam. Prije početka dobivate cijenu i sami odlučujete."
      ],
      [
        "Mogu li promijeniti mjesečnu razinu?",
        "Da, iz mjeseca u mjesec. Nakon prva 3 mjeseca možete i otkazati bilo koji mjesec."
      ],
      [
        "Je li ovo pravni savjet?",
        "Nije. Radimo praktičan posao i pripremamo tekstove prema vašim podacima. Za pravni savjet obratite se odvjetniku."
      ]
    ],
    vat: "Cijene su bez PDV-a, ako se primjenjuje.",
    band: {
      h2: "Niste sigurni što vam *odgovara?*",
      lead: "U dvije rečenice opišite čime se bavite. Predlažemo najmanji paket koji je dovoljan.",
      cta: "Pitajte nas"
    }
  }
};
