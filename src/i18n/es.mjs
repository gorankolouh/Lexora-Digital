// Español — misma estructura que en.mjs
export default {
  lang: "es",
  locale: "es_ES",
  slugs: {
    home: "", web: "diseno-web/", compliance: "cumplimiento-digital/", check: "revision-rgpd-cookies/", language: "traducciones/",
    creative: "servicios-creativos/", work: "proyectos/", journal: "journal/", about: "sobre-nosotros/", contact: "contacto/",
    privacy: "privacidad/", cookies: "cookies/", imprint: "aviso-legal/", accessibility: "accesibilidad/", shop: "tienda/"
  },
  ui: {
    skip: "Saltar al contenido", home: "Inicio", mainNav: "Navegación principal", contents: "Contenido",
    menu: "Menú", language: "Idioma", soon: "pronto", services: "Servicios", startProject: "Iniciar un proyecto"
  },
  nav: {
    work: "Proyectos", journal: "Journal", about: "Sobre nosotros", contact: "Contacto", shop: "Tienda",
    web: ["Diseño y desarrollo web", "Webs, landing pages, lanzamiento", "</>"],
    compliance: ["Cumplimiento digital", "RGPD, cookies, normas digitales de la UE", "§"],
    check: ["Revisión RGPD y cookies", "Revisión gratuita · corrección desde 99 €", "✓"],
    language: ["Traducciones", "Cinco idiomas, en todas las direcciones", "⇄"],
    creative: ["Servicios creativos", "Identidad, gráfica, edición multimedia", "Aa"]
  },
  meta: {
    home: { title: "Lexora Digital — webs, RGPD y traducciones para Europa", desc: "Estudio digital independiente de webs, cumplimiento del RGPD y de cookies, traducción y diseño — para empresas de toda Europa, en cinco idiomas." },
    web: { title: "Diseño web para pymes — webs conformes al RGPD desde 290 €", desc: "Webs y landing pages a medida para pymes. Web básica desde 290 €, adaptable a móviles, respetuosa con la privacidad y publicada en su dominio." },
    compliance: { title: "Cumplimiento digital: RGPD, cookies y normas UE — Lexora Digital", desc: "Ayuda práctica con el RGPD, las cookies y la política de privacidad de su web — información e implementación, no asesoramiento jurídico." },
    check: { title: "Revisión RGPD y cookies gratuita, corrección desde 99 €", desc: "GDPR, Cookies & Co.: revisión gratuita del consentimiento, el seguimiento y los textos legales de su web. Si encontramos problemas, los corregimos desde 99 €." },
    language: { title: "Traducción jurídica y empresarial: inglés, alemán, neerlandés", desc: "Traducción de webs, documentos empresariales y textos jurídicos entre inglés, alemán, neerlandés, español y croata — precisa y natural." },
    creative: { title: "Servicios creativos: identidad y diseño gráfico — Lexora Digital", desc: "Identidad visual, materiales de marca, diseño gráfico y edición seleccionada de foto, vídeo, audio y voz para empresas." },
    work: { title: "Proyectos — webs seleccionadas | Lexora Digital", desc: "Webs diseñadas y desarrolladas por Lexora Digital: una organización jurídica sin ánimo de lucro, una agencia de producción de Londres y una clínica de la piel irlandesa." },
    journal: { title: "Journal — guías sobre RGPD, DSA y Ley de IA | Lexora Digital", desc: "Guías claras sobre las normas europeas que afectan a las webs de empresa: RGPD y cookies, la Ley de Servicios Digitales y la Ley de IA de la UE." },
    about: { title: "Sobre nosotros — Lexora Digital", desc: "Un estudio digital independiente que combina diseño web, conocimiento práctico de las normas digitales europeas, traducción y trabajo creativo." },
    contact: { title: "Contacto — Lexora Digital", desc: "Cuéntenos su proyecto: web, diseño, cumplimiento del RGPD y de cookies o traducción. Respondemos en su idioma." },
    privacy: { title: "Política de privacidad — Lexora Digital", desc: "Cómo trata Lexora Digital los datos personales en esta web." },
    cookies: { title: "Política de cookies — Lexora Digital", desc: "Esta web no utiliza cookies de seguimiento ni de publicidad. Aquí se explica exactamente qué se guarda y por qué." },
    imprint: { title: "Aviso legal — Lexora Digital", desc: "Información del titular de lexoradigital.com." },
    shop: {
      title: "Tienda — Kits de RGPD y Ley de IA y manuales prácticos",
      desc: "Kits de cumplimiento listos para usar para el RGPD, la Ley de IA, NIS2, la factura electrónica y más — en Notion o Word, Excel y PDF — y manuales prácticos en papel. En cinco idiomas."
    },
    accessibility: { title: "Declaración de accesibilidad — Lexora Digital", desc: "Nuestros objetivos de accesibilidad para esta web, limitaciones conocidas y cómo enviarnos comentarios." }
  },

  home: {
    hero: {
      eyebrow: "Estudio digital independiente · Europa y más allá",
      h1: ["Webs, RGPD y traducción.", "Hechas para *Europa.*"],
      lead: "Creamos webs cuidadas, las adaptamos al RGPD y a la normativa de cookies, las traducimos a cinco idiomas y damos vida a ideas creativas — con una comunicación clara más allá de las fronteras.",
      cta1: "Ver nuestros proyectos", cta2: "Hablemos de su proyecto",
      langs: "Trabajamos en"
    },
    intro: {
      statement: "Un buen trabajo digital no solo se ve bien. ~Genera confianza, funciona para todos y habla el idioma de sus clientes.~",
      p: [
        "Una web suele ser la primera conversación entre un cliente y su empresa. Debe transmitir cuidado, cargar rápido, funcionar en cualquier pantalla, tratar los datos con respeto — y leerse con naturalidad en el idioma de su cliente.",
        "Por eso unimos diseño, desarrollo, cumplimiento digital y traducción en un solo proceso. El resultado es una web que hace su empresa más creíble, más accesible y preparada para clientes de toda Europa."
      ],
      facts: [
        ["Creíble", "Una presencia clara y segura que refleja la calidad de su trabajo."],
        ["Conforme", "Privacidad, cookies y normas digitales de la UE desde el principio."],
        ["Multilingüe", "Contenido natural y preciso en inglés, alemán, neerlandés, español y croata."]
      ]
    },
    disc: {
      label: "Qué hacemos",
      h2: "Cuatro disciplinas. Un estudio.",
      lead: "La mayoría de las empresas necesitan algo más que una web. Combinamos capacidades que suelen estar en cuatro sitios distintos — y el mejor trabajo surge donde se cruzan.",
      core: "LEXORA",
      caption: "Donde se cruzan web, derecho, idioma y diseño: webs que se ven bien, funcionan bien, cuidan los datos y hablan a cada cliente.",
      cards: [
        { key: "web", route: "web", g: "</>", word: "Web", title: "Webs que hacen que su empresa inspire confianza.",
          p: "Webs y landing pages a medida, diseño adaptable, mejoras de webs existentes, publicación y una entrega clara. Webs básicas desde 290 €.",
          tags: ["Webs a medida", "Landing pages", "Diseño adaptable", "Mejoras", "Publicación"], link: "Diseño y desarrollo web" },
        { key: "law", route: "compliance", g: "§", word: "Derecho", title: "Webs que respetan a quienes las usan.",
          p: "Consultoría y apoyo práctico en RGPD, cookies y políticas de privacidad — con una revisión gratuita de su web y corrección desde 99 €.",
          tags: ["RGPD y cookies", "Configuración del consentimiento", "Textos legales", "Normas digitales de la UE"],
          note: "Información general e implementación práctica en webs. No somos un despacho de abogados y no prestamos asesoramiento ni representación jurídica.", link: "Cumplimiento digital" },
        { key: "language", route: "language", g: "⇄", word: "Idioma", title: "Textos que suenan como si se hubieran escrito en su idioma.",
          p: "Traducción de webs, documentos empresariales y textos jurídicos entre inglés, alemán, neerlandés, español y croata.",
          tags: ["Localización web", "Documentos empresariales", "Textos jurídicos", "Revisión"], link: "Traducciones" },
        { key: "design", route: "creative", g: "Aa", word: "Diseño", title: "Trabajo visual con un criterio claro.",
          p: "Identidad visual, materiales de marca y diseño gráfico — además de edición seleccionada de foto, vídeo, audio y voz.",
          tags: ["Identidad visual", "Materiales de marca", "Diseño gráfico", "Foto y vídeo", "Audio y voz"], link: "Servicios creativos" }
      ]
    },
    focus: { label: "En detalle", h2: "Tres servicios, *un mismo nivel.*", lead: "Webs, cumplimiento del RGPD y de cookies, y traducción — todos con el mismo cuidado por el detalle.", tile: ["RGPD y cumplimiento UE", "Revisión gratuita de su web"] },
    work: {
      label: "Proyectos seleccionados",
      h2: "Proyectos reales, hechos con cuidado.",
      p: "Tres webs que hemos diseñado y desarrollado — para una iniciativa jurídica, una agencia de producción y una clínica de la piel. Cada una es trabajo real, no una plantilla.",
      all: "Ver todos los proyectos", badge: "Proyecto real", count: "3 proyectos · más en preparación", cta: "Ver caso",
      items: [
        { slug: "equalfaith-europe", img: "equalfaith", cat: "Jurídico y sin ánimo de lucro", title: "EqualFaith Europe",
          p: "Una web seria y centrada en los documentos para una iniciativa jurídica europea: tipografía editorial con serifa, una paleta sobria de azul marino y dorado y una estructura construida en torno al trabajo jurídico publicado.",
          svc: ["Diseño web", "Estructura de contenidos", "Desarrollo adaptable"], alt: "Web de EqualFaith Europe en escritorio y móvil" },
        { slug: "production-hub", img: "production-hub", cat: "Agencia y medios", title: "Production Hub",
          p: "Una web oscura y con carácter para una agencia de producción de Londres: titulares potentes, color cinematográfico y diez servicios presentados como un solo equipo.",
          svc: ["Diseño web", "Dirección de arte", "Desarrollo adaptable"], alt: "Web de la agencia Production Hub en escritorio y móvil" },
        { slug: "skin-shed", img: "skin-shed-v2", cat: "Belleza y cuidado de la piel", title: "Skin Shed by FMZ",
          p: "Una web de una página, serena y elegante, para una clínica privada de la piel en Kildare, Irlanda: tratamientos con precios, pequeña tienda, paquetes y vales regalo, todo reservable por WhatsApp.",
          svc: ["Diseño web", "Reservas por WhatsApp", "RGPD y cookies"], alt: "Web de la clínica de la piel Skin Shed by FMZ en escritorio y móvil" }
      ]
    },
    trust: {
      label: "Cumplimiento digital",
      h2: "Diseño y cumplimiento forman parte de la misma conversación.",
      lead: "Los banners de cookies, los formularios de contacto y las políticas de privacidad forman parte de la experiencia de usuario. Le ayudamos a entender qué normas europeas pueden aplicarse a su web — y a integrarlas bien desde el principio, en lugar de añadirlas al final.",
      cta: "Descubrir el cumplimiento digital",
      disclaimer: "Información general, no asesoramiento jurídico. Que una norma se aplique depende de su empresa, de su web y de su país. Para asesoramiento sobre su caso, consulte a un abogado.",
      cols: { req: "Se aplica a la mayoría de webs de empresa", ctx: "Depende de su empresa", gp: "Buena práctica" },
      reviewed: "Última revisión: octubre de 2026 · fuentes: EUR-Lex",
      topics: [
        { t: "Datos personales y RGPD", s: "req", ref: "Reglamento (UE) 2016/679", p: "Se aplica siempre que una web trata datos personales — formularios de contacto, boletines, analítica e incluso registros del servidor." },
        { t: "Consentimiento de cookies y seguimiento", s: "req", ref: "Directiva 2002/58/CE, art. 5.3", p: "Las cookies no esenciales y el seguimiento similar suelen requerir consentimiento previo. El almacenamiento estrictamente necesario, no." },
        { t: "Política de privacidad", s: "req", ref: "RGPD art. 13–14", p: "Los visitantes deben saber quién trata sus datos, para qué, con qué base jurídica y cuáles son sus derechos." },
        { t: "Formularios y recogida de datos", s: "req", ref: "RGPD art. 5, 25, 32", p: "Recoja solo lo necesario, protéjalo durante la transmisión y decida cuánto tiempo lo conserva." },
        { t: "Información del titular", s: "ctx", ref: "Directiva 2000/31/CE, art. 5 · DE: § 5 DDG", p: "Las webs comerciales deben identificar al titular. Alemania y Austria tienen normas de aviso legal (Impressum) especialmente detalladas." },
        { t: "Accesibilidad digital", s: "ctx", ref: "Directiva (UE) 2019/882", p: "Desde junio de 2025, el Acta Europea de Accesibilidad cubre ciertos productos y servicios, como el comercio electrónico. Las microempresas que prestan servicios están exentas." },
        { t: "Ley de Servicios Digitales", s: "ctx", ref: "Reglamento (UE) 2022/2065", p: "Relevante si aloja contenido de usuarios o gestiona una plataforma o un marketplace. Una web de empresa típica no suele estar afectada." },
        { t: "Ley de IA de la UE", s: "ctx", ref: "Reglamento (UE) 2024/1689, modificado por el (UE) 2026/1744", p: "Relevante si desarrolla o utiliza sistemas de IA, como chatbots o contenido generado por IA. Las obligaciones se aplican por fases; varias fechas se aplazaron en 2026." },
        { t: "Diseño accesible", s: "gp", ref: "WCAG 2.2, nivel AA", p: "Un contraste legible, la navegación con teclado y una estructura clara ayudan a todos los visitantes — aunque no sea obligatorio." },
        { t: "Privacidad por defecto", s: "gp", ref: "Estándar Lexora Digital", p: "Sin rastreadores innecesarios, fuentes alojadas en el propio servidor y opciones de consentimiento honestas, con Aceptar y Rechazar al mismo nivel." }
      ]
    },
    checkBand: {
      label: "GDPR, Cookies & Co.",
      h2: "¿Cumple su web el RGPD y la normativa de cookies? *Descúbralo gratis.*",
      lead: "Revisamos el consentimiento, el seguimiento, la política de privacidad y los textos legales. Si encontramos problemas, los corregimos desde 99 €, con el precio claro antes de empezar.",
      priceFree: "0 €", priceFix: "desde 99 €", free: "La revisión", fix: "La corrección — pago único", cta: "Revisar mi web"
    },
    process: {
      label: "Nuestro método",
      h2: "Un proceso claro, sin sorpresas.",
      lead: "Cada proyecto sigue los mismos cuatro pasos, con un alcance definido y un precio acordado antes de empezar.",
      steps: [
        ["Descubrir", "Conocemos su empresa, su público y sus objetivos — y acordamos qué incluye el proyecto."],
        ["Diseñar", "Desarrollamos una dirección visual y una estructura de páginas cuidadas, y las ajustamos con sus comentarios."],
        ["Construir", "Desarrollamos la web, la probamos en dispositivos y navegadores reales y corregimos lo necesario."],
        ["Lanzar", "Publicamos la web y le entregamos información clara sobre cómo funciona y cuáles son los siguientes pasos."]
      ]
    },
    langs: {
      label: "Cinco idiomas",
      h2: "Su proyecto, en su idioma.",
      lead: "Trabajamos con clientes en cinco idiomas — desde la primera conversación hasta la propuesta, el contenido de la web y la documentación de entrega.",
      note: "En todas las direcciones entre los cinco idiomas",
      link: "Traducciones",
      list: [["EN", "Let's talk.", "English"], ["DE", "Lassen Sie uns sprechen.", "Deutsch"], ["NL", "Laten we praten.", "Nederlands"], ["ES", "Hablemos.", "Español"], ["HR", "Razgovarajmo.", "Hrvatski"]]
    },
    journal: {
      label: "El journal",
      h2: "Guías claras sobre las normas digitales de Europa.",
      lead: "Escritas para empresarios, no para juristas: qué dicen las normas, a quién se aplican y qué hacer a continuación.",
      soon: "En preparación", kind: "Guía",
      posts: [
        { tag: "RGPD", t: "RGPD y cookies: lo que realmente necesita la web de una pequeña empresa", d: "Consentimiento, cookies, políticas de privacidad y formularios — qué es obligatorio, qué es opcional y en qué fallan la mayoría de las webs." },
        { tag: "DSA", t: "La Ley de Servicios Digitales: lo que las empresas deben entender", d: "A quién se aplica la DSA, qué obligaciones importan a las empresas más pequeñas y cuándo afecta a una web de empresa normal." },
        { tag: "Ley de IA", t: "La Ley de IA de la UE: normas, ámbito de aplicación y calendario", d: "Categorías de riesgo, obligaciones de transparencia y el calendario por fases — incluidas las fechas aplazadas en 2026." }
      ]
    },
    about: {
      label: "Sobre Lexora Digital",
      h2: "Un estudio independiente que trabaja sin fronteras.",
      p: [
        "Lexora Digital es un estudio digital independiente para pequeñas y medianas empresas. Combinamos diseño y desarrollo web, conocimiento práctico de las normas digitales europeas, traducción y producción creativa.",
        "Hablamos claro: un alcance definido, consejos honestos sobre lo que necesita — y lo que no — y explicaciones sencillas, en el idioma en que usted trabaja."
      ],
      link: "Más sobre Lexora Digital",
      values: [
        ["Comunicación clara", "Sin jerga ni pasos ocultos. Siempre sabe en qué punto está su proyecto."],
        ["Diseño cuidado", "Cada elemento tiene un motivo — nada se añade solo para impresionar."],
        ["Alcance honesto", "Paquetes y precios transparentes; los extras se indican antes de que cuesten nada."],
        ["Cumplimiento práctico", "Privacidad y accesibilidad integradas, sin promesas que nadie puede cumplir."]
      ]
    },
    final: {
      label: "Iniciar un proyecto",
      h2: "¿Tiene una buena idea? *Construyámosla bien.*",
      lead: "Cuéntenos qué quiere conseguir. Hablaremos de sus necesidades y del siguiente paso más práctico.",
      cta1: "Iniciar un proyecto", cta2: "Contactar con Lexora Digital"
    }
  },

  pages: {
    web: {
      hero: { label: "Diseño y desarrollo web", h1: "Webs que hacen que su empresa *inspire confianza.*", lead: "Desde una web de una página bien enfocada hasta una web a medida con varias páginas — diseñada con cuidado, preparada para cualquier pantalla y publicada con una entrega clara.", cta1: "Iniciar un proyecto web", cta2: "Ver nuestros proyectos" },
      what: {
        label: "Qué creamos", h2: "Todo lo que necesita una web de empresa. Nada que sobre.", lead: "Diseñamos y desarrollamos webs rápidas, legibles, respetuosas con la privacidad y fáciles de mantener.",
        items: [
          { g: "01", t: "Webs de una página", p: "Una presencia completa y enfocada en una sola página — ideal para oficios, estudios y negocios locales." },
          { g: "02", t: "Webs a medida", p: "Webs de varias páginas con una estructura pensada para sus servicios, clientes y objetivos." },
          { g: "03", t: "Landing pages", p: "Páginas con un único objetivo — para una campaña, una oferta o un servicio nuevo." },
          { g: "04", t: "Rediseños y mejoras", p: "Una estructura más clara, mejor experiencia móvil y páginas más rápidas para una web existente." },
          { g: "05", t: "Webs multilingües", p: "Webs en hasta cinco idiomas, traducidas por nosotros — no por un plugin automático." },
          { g: "06", t: "Configuración respetuosa con la privacidad", p: "Sin rastreadores innecesarios, consentimiento correcto cuando hace falta y textos legales completos." }
        ]
      },
      pricing: {
        label: "Paquetes", h2: "Transparencia desde el principio.", lead: "Un paquete de entrada bien definido para pequeñas empresas y presupuestos individuales para todo lo demás.",
        incl: "Incluido", extra: "No incluido / extra",
        starter: { name: "Web básica", price: "desde 290 €", unit: "pago único", svc: "web", cta: "Pedir una web básica",
          p: "Una web profesional de una página para una pequeña empresa, normalmente lista en 48 horas desde que recibimos todo el contenido.",
          incl: ["Una página adaptable con hasta 6 secciones", "Sus textos, fotos y logotipo, cuidadosamente maquetados", "Sección de contacto con teléfono, email, dirección y enlace al mapa", "Configuración respetuosa con la privacidad y enlaces a sus textos legales", "Dominio incluido el primer año, o publicación en su dominio actual"],
          extra: ["Renovación del dominio a partir del segundo año (20 € al año)", "Redacción o traducción de sus textos", "Páginas adicionales, reservas o tienda online", "Producción de logotipo o fotografías", "Cambios continuos tras la publicación"] },
        custom: { name: "Web a medida", price: "A consultar", unit: "presupuesto por proyecto", svc: "web", cta: "Pedir presupuesto",
          p: "Para empresas que necesitan varias páginas, más idiomas o funciones especiales. Tras una breve conversación recibe un presupuesto cerrado.",
          incl: ["Reunión inicial y estructura de páginas", "Diseño visual a medida", "Desarrollo multipágina y multilingüe", "Pruebas en dispositivos y navegadores reales", "Publicación, entrega y documentación"] },
        note: "Precios sin IVA cuando proceda. Todo lo que quede fuera de un paquete se presupuesta antes de empezar — usted decide si lo quiere."
      },
      after: {
        label: "Tras el lanzamiento", h2: "Una entrega limpia y límites claros.", lead: "Debe saber exactamente qué recibe — y qué ocurre cuando la web ya está publicada.",
        items: [
          { g: "→", t: "Publicación", p: "Publicamos la web en su dominio y comprobamos que todo funciona en producción." },
          { g: "→", t: "Entrega", p: "Recibe los accesos y una breve guía de cómo está construida su web." },
          { g: "→", t: "Mantenimiento", p: "Las actualizaciones y cambios tras el lanzamiento no están incluidos en los paquetes. Los ofrecemos bajo petición, con precio previo." }
        ]
      },
      work: { label: "Proyectos seleccionados", h2: "Así son nuestras webs en la práctica." },
      band: { h2: "¿Listo para una web que *funcione de verdad?*", lead: "Cuéntenos sobre su empresa y qué debe conseguir la web." }
    },

    compliance: {
      hero: { label: "Cumplimiento digital", h1: "RGPD, cookies y normas digitales de la UE — *explicados y aplicados.*", lead: "Ayudamos a las empresas a entender qué normas europeas afectan a su web y las llevamos a la práctica: consentimiento, seguimiento, políticas de privacidad, formularios y textos legales.", cta1: "Revisión gratuita de la web", cta2: "Solicitar una consulta" },
      help: {
        label: "Cómo ayudamos", h2: "Apoyo práctico, desde la primera pregunta hasta la web funcionando.", lead: "Información general e implementación concreta — claramente separadas del asesoramiento jurídico formal.",
        items: [
          { g: "01", t: "Consultoría", p: "Una explicación clara de qué normas probablemente importan para su web — en lenguaje sencillo y en su idioma." },
          { g: "02", t: "Configuración del consentimiento", p: "Un banner con Aceptar y Rechazar al mismo nivel y control real de cada categoría." },
          { g: "03", t: "Auditoría de seguimiento", p: "Detectamos analítica, píxeles, contenido incrustado y recursos externos que se cargan antes del consentimiento." },
          { g: "04", t: "Formularios respetuosos con la privacidad", p: "Formularios de contacto y reserva que solo piden lo necesario, con los avisos adecuados." },
          { g: "05", t: "Política de privacidad y aviso legal", p: "Textos completos y bien estructurados a partir de la información que nos facilite." },
          { g: "06", t: "Revisión de accesibilidad", p: "Una revisión práctica según WCAG 2.2 y, cuando corresponda, el Acta Europea de Accesibilidad." }
        ]
      },
      overview: { h2: "Las normas, de un vistazo.", lead: "Qué requisitos europeos suelen aplicarse a una web de empresa — y cuáles dependen de lo que usted hace." },
      national: {
        label: "Normas nacionales", h2: "Normas de la UE, aplicadas en cada país.", lead: "El RGPD se aplica en toda la UE, pero el consentimiento de cookies y la información del titular se regulan en leyes nacionales. Estas son las que más trabajamos.",
        head: ["País", "Cookies y seguimiento", "Información del titular"],
        rows: [
          ["Alemania", "§ 25 TDDDG + RGPD", "§ 5 DDG (Impressum)"],
          ["Austria", "§ 165 TKG 2021 + RGPD", "§ 5 ECG, § 25 MedienG"],
          ["Países Bajos", "Art. 11.7a Telecommunicatiewet + AVG (RGPD)", "Art. 3:15d BW"],
          ["España", "Art. 22.2 LSSI-CE + RGPD / LOPDGDD", "Art. 10 LSSI-CE"],
          ["Croacia", "Zakon o elektroničkim komunikacijama + RGPD", "Zakon o elektroničkoj trgovini"],
          ["Reino Unido", "PECR, reg. 6 + UK GDPR", "Electronic Commerce Regulations 2002, reg. 6"]
        ],
        note: "Resumen orientativo. Las normas cambian y las autoridades nacionales las interpretan de forma distinta; al revisar su web tenemos en cuenta las normas vigentes en su país."
      },
      bounds: {
        label: "Límites", h2: "Qué hacemos — y qué no.",
        doT: "Qué hacemos", do: ["Explicar de forma sencilla las normas que probablemente se aplican", "Revisar su web en busca de problemas de cumplimiento habituales", "Corregir consentimiento, seguimiento y formularios en su web", "Estructurar la política de privacidad y el aviso legal con la información que nos dé", "Volver a revisar la web tras los cambios"],
        dontT: "Qué no hacemos", dont: ["Asesoramiento o representación jurídica", "Garantizar que una web cumple \"al 100 %\"", "Actuar como su delegado de protección de datos", "Redactar contratos o representarle ante autoridades"]
      },
      band: { h2: "Empiece con una *revisión gratuita* de su web.", lead: "Revisamos el consentimiento, el seguimiento, la política de privacidad y los textos legales. Si encontramos problemas, los corregimos desde 99 €.", cta: "Revisar mi web" }
    },

    check: {
      hero: { label: "GDPR, Cookies & Co.", h1: "Revisión RGPD y cookies gratuita. *La corregimos desde 99 €.*", lead: "Envíenos su web. Revisamos el consentimiento, el seguimiento, la política de privacidad y los textos legales según las normas de la UE y de su país. Si todo está bien, no cuesta nada. Si no, adaptamos su web desde 99 €, con el precio claro antes de empezar.",
        points: ["Sin cuenta ni tarjeta", "Gratis si no hay problemas", "Precio acordado antes de empezar", "Nueva revisión gratuita después"] },
      areas: {
        label: "Qué revisamos", h2: "Las cuatro áreas que más reclamaciones y multas generan.", lead: "Revisamos lo que sus visitantes ven realmente y lo que su web carga realmente.",
        items: [
          { g: "01", t: "Bases del RGPD", p: "Cómo se recogen y presentan los datos personales — formularios, avisos y la configuración de privacidad visible." },
          { g: "02", t: "Consentimiento de cookies", p: "Si el consentimiento es claro, si rechazar es tan fácil como aceptar y si el seguimiento espera a la decisión." },
          { g: "03", t: "Privacidad y textos legales", p: "Su política de privacidad, su aviso legal y los formularios que enlazan a ellos." },
          { g: "04", t: "Seguimiento de terceros", p: "Analítica, píxeles publicitarios, vídeos incrustados, mapas, fuentes y otros recursos externos." }
        ]
      },
      how: {
        label: "Cómo funciona", h2: "Cuatro pasos de la revisión al cumplimiento.", lead: "Usted mantiene el control: no se cambia nada en su web hasta que acepte la oferta.",
        steps: [
          ["Envíe su web", "Indique la dirección de su web, su email y su país — no necesitamos más."],
          ["La revisamos", "Revisamos consentimiento, seguimiento, política de privacidad y textos legales según las normas de la UE y de su país."],
          ["Recibe el resultado", "Sin coste. Si todo está bien, ahí termina. Si no, recibe una lista breve y clara de los problemas."],
          ["Lo corregimos desde 99 €", "Con su aprobación, hacemos las correcciones en su web y después la volvemos a revisar gratis."]
        ]
      },
      example: {
        label: "Ejemplo de resultado", h2: "Un resultado claro, *no un tratado jurídico.*", lead: "Ve qué falla, por qué importa y qué ocurre después — en lenguaje sencillo y en su idioma.",
        site: "suempresa.es", tag: "Ilustración", status: { bad: "Problema", warn: "Incompleto", ok: "OK" },
        items: [
          { s: "bad", t: "La analítica se carga antes del consentimiento", p: "El seguimiento empieza al abrir la página, antes de que el visitante haya decidido." },
          { s: "warn", t: "La política de privacidad está incompleta", p: "No se indican los plazos de conservación ni los proveedores de servicios." },
          { s: "ok", t: "El aviso legal está presente", p: "Enlazado desde todas las páginas y con los datos obligatorios." }
        ],
        note: "Ejemplo solo ilustrativo — no es una web real."
      },
      pricing: {
        label: "Precios", h2: "Dos precios. Sin sorpresas.", lead: "La revisión es siempre gratuita. Solo paga si encontramos problemas y quiere que los corrijamos.",
        plans: [
          { name: "La revisión", price: "0 €", unit: "gratis", cta: "Solicitar revisión gratuita", p: "Una revisión de su web realizada por nosotros.", incl: ["Consentimiento, seguimiento, política de privacidad y textos legales", "Según las normas de la UE y de su país", "Lista breve y clara de los posibles problemas", "Sin compromiso"] },
          { name: "La corrección", price: "desde 99 €", unit: "pago único", cta: "Empezar con la revisión gratuita", p: "Adaptamos su web al RGPD y a la normativa de cookies de la UE y de su país.",
            incl: ["Banner de consentimiento bien configurado — Aceptar y Rechazar al mismo nivel, elección real", "Rastreadores y contenido incrustado bloqueados hasta el consentimiento, si su plataforma lo permite", "Política de privacidad y aviso legal completados con la información que nos facilite", "Avisos en los formularios y enlaces a los textos legales en todas las páginas", "Nueva revisión gratuita y un breve resumen de los cambios"] }
        ],
        scope: "La corrección desde 99 € cubre webs estándar en plataformas habituales como WordPress, Wix, Squarespace, Shopify, Webflow, Jimdo o HTML, y requiere acceso a su web o a su desarrollador. Si su web necesita más — por ejemplo plugins a medida, pasarelas de pago de tiendas online o un cambio de alojamiento — se lo decimos antes de empezar, con un precio aparte. Precios sin IVA cuando proceda."
      },
      countries: { label: "Países", h2: "Revisada según las normas que le afectan.", lead: "Indíquenos dónde está su empresa. Revisamos su web según las normas de la UE y la legislación nacional de ese país." },
      faq: {
        label: "Preguntas", h2: "Preguntas frecuentes.",
        items: [
          ["¿La revisión es realmente gratuita?", "Sí. La revisión no cuesta nada. Si no encontramos problemas, no paga absolutamente nada."],
          ["¿Qué incluye la corrección desde 99 €?", "Configuramos bien el consentimiento, bloqueamos los rastreadores hasta el consentimiento si su plataforma lo permite, completamos su política de privacidad y aviso legal con la información que nos facilite, añadimos avisos en los formularios y enlaces a los textos legales, y después revisamos la web de nuevo."],
          ["¿Cambian mi web sin preguntar?", "No. Solo hacemos cambios después de que acepte la oferta, y únicamente los que se describen en ella."],
          ["¿Qué necesitan de mí?", "Acceso a su web (por ejemplo, un usuario de administración temporal) o el contacto de su desarrollador — además de los datos de la empresa que deben figurar en la política de privacidad y el aviso legal."],
          ["¿Es asesoramiento jurídico?", "No. La revisión y la corrección son un trabajo práctico y técnico basado en las normas de la UE y nacionales. No constituyen asesoramiento jurídico ni garantizan el cumplimiento. Para asesoramiento jurídico, consulte a un abogado."],
          ["¿Qué países cubren?", "Webs dirigidas a clientes de la UE y del Reino Unido, con especial experiencia en Alemania, Austria, Países Bajos, España y Croacia."],
          ["¿Cómo se paga?", "Recibe una oferta con el precio antes de empezar. Solo paga después de aceptarla."]
        ]
      },
      band: { h2: "Descubra en qué punto está su web — *gratis.*", lead: "Enviar su web lleva un minuto. Nosotros hacemos el resto.", cta: "Revisar mi web" },
      disclaimer: "GDPR, Cookies & Co. es un servicio de Lexora Digital. La revisión y la corrección son revisiones e implementaciones prácticas; no constituyen asesoramiento jurídico ni garantizan el cumplimiento."
    },

    language: {
      hero: { label: "Traducciones", h1: "Cinco idiomas. *En todas las direcciones.*", lead: "Traducción de webs, documentos empresariales y textos jurídicos entre inglés, alemán, neerlandés, español y croata — precisa, natural y coherente con su marca.", cta1: "Solicitar una traducción", cta2: "Combinaciones de idiomas" },
      pairs: {
        label: "Combinaciones", h2: "Veinte combinaciones de idiomas, un único contacto.", lead: "Traducimos entre cualquier par de nuestros cinco idiomas — una web alemana puede pasar al neerlandés, un contrato croata al inglés o un folleto español al alemán.",
        aria: "Cuadrícula de las veinte combinaciones entre inglés, alemán, neerlandés, español y croata",
        langs: [["EN", "English", "Reino Unido e internacional"], ["DE", "Deutsch", "Alemania, Austria, Suiza"], ["NL", "Nederlands", "Países Bajos y Flandes"], ["ES", "Español", "España"], ["HR", "Hrvatski", "Croacia"]]
      },
      services: {
        label: "Qué traducimos", h2: "De una sola página web a un conjunto completo de documentos.", lead: "Cada traducción la hace y la revisa una persona — nunca se deja en manos de un plugin.",
        items: [
          { g: "01", t: "Localización web", p: "El contenido de su web adaptado a cada mercado — incluidos títulos, botones, formularios y textos SEO." },
          { g: "02", t: "Documentos empresariales", p: "Ofertas, presentaciones, información de producto, emails y documentos internos." },
          { g: "03", t: "Textos jurídicos y contratos", p: "Contratos, condiciones generales, políticas de privacidad y correspondencia oficial." },
          { g: "04", t: "Textos de marketing", p: "Folletos, campañas y textos para redes sociales que mantienen su tono en cada idioma." },
          { g: "05", t: "Revisión y corrección", p: "Una segunda lectura cuidadosa de las traducciones que ya tiene." },
          { g: "06", t: "Webs multilingües", p: "Junto con nuestro servicio web: una web, hasta cinco idiomas, construida y traducida en un solo proyecto." }
        ]
      },
      focus: {
        label: "Nuestra especialidad", h2: "Lenguaje jurídico y empresarial para los mercados DACH y Benelux.",
        p: ["Nuestra mayor experiencia está en la traducción jurídica y empresarial para empresas que trabajan en Alemania, Austria, Suiza, Países Bajos y Bélgica — y entre esos mercados y el inglés y el croata.",
          "Tratamos con cuidado la terminología jurídica y técnica, y mantenemos sus propios términos coherentes en cada documento y cada idioma."]
      },
      how: {
        label: "Cómo funciona", h2: "Sencillo, con presupuesto cerrado.", lead: "Conoce el precio y la fecha de entrega antes de empezar.",
        steps: [
          ["Envíe su texto", "Suba o describa los documentos, la combinación de idiomas y su plazo."],
          ["Reciba un presupuesto", "Recibe un precio cerrado y una fecha de entrega — normalmente según el número de palabras."],
          ["Traducción y revisión", "Traducimos y revisamos el texto en cuanto a precisión, terminología y tono."],
          ["Entrega", "Recibe la traducción en el formato acordado, lista para usar."]
        ]
      },
      faq: {
        label: "Preguntas", h2: "Sobre nuestras traducciones.",
        items: [
          ["¿Cuánto cuesta una traducción?", "El precio depende de la combinación de idiomas, el tipo de texto y el plazo. Recibe un presupuesto cerrado antes de empezar."],
          ["¿Ofrecen traducciones juradas?", "Indíquenos si necesita una traducción jurada para una administración o un tribunal. Le diremos con honestidad si podemos ofrecerla — o le recomendaremos un traductor jurado en el país adecuado."],
          ["¿Se tratan mis documentos de forma confidencial?", "Sí. Sus documentos se usan solo para la traducción y se eliminan tras el proyecto en un plazo de 30 días tras la entrega."],
          ["¿Usan traducción automática?", "Cada texto lo traduce y lo revisa una persona. Nunca entregamos traducción automática sin editar."]
        ]
      },
      band: { h2: "¿Necesita un texto *en otro idioma?*", lead: "Indíquenos la combinación de idiomas, el tipo de texto y su plazo.", cta: "Solicitar una traducción" }
    },

    creative: {
      hero: { label: "Servicios creativos", h1: "Trabajo visual con *un criterio claro.*", lead: "Identidad, gráfica y edición multimedia para empresas que quieren verse tan bien como trabajan — con coherencia en la web, en impresión y en redes sociales.", cta1: "Hablar de un proyecto creativo", cta2: "Ver nuestros proyectos" },
      services: {
        label: "Qué ofrecemos", h2: "Servicios creativos seleccionados.", lead: "Servicios concretos que refuerzan su web y su marca.",
        items: [
          { g: "01", t: "Identidad visual", p: "Ajuste de logotipo, paleta de colores, tipografía y una guía de marca sencilla." },
          { g: "02", t: "Materiales de marca", p: "Tarjetas de visita, plantillas para redes sociales, papelería y plantillas de presentación." },
          { g: "03", t: "Diseño gráfico", p: "Flyers, carteles, folletos y gráficos para campañas." },
          { g: "04", t: "Edición fotográfica", p: "Corrección de color, retoque y un tratamiento de imagen coherente para su web." },
          { g: "05", t: "Edición de vídeo", p: "Vídeos cortos para la web y las redes — montados, rotulados y listos para publicar." },
          { g: "06", t: "Edición de audio y voz", p: "Limpieza y edición de grabaciones de voz, podcasts y audio para vídeo." }
        ]
      },
      approach: {
        label: "Enfoque", h2: "Diseño al servicio del negocio.",
        items: [
          ["Un solo lenguaje visual", "Web, impresión y redes sociales comparten colores, tipografía y tono."],
          ["Archivos prácticos", "Recibe los archivos en los formatos que de verdad necesita, nombrados y ordenados."],
          ["Alcance claro", "Cada proyecto creativo tiene un alcance y un precio acordados antes de empezar."]
        ]
      },
      work: { label: "Proyectos seleccionados", h2: "La dirección de arte, en la práctica." },
      band: { h2: "Demos a su marca *una imagen clara.*", lead: "Cuéntenos qué necesita y dónde se va a usar." }
    },

    work: {
      hero: { label: "Proyectos", h1: "Proyectos reales, *hechos con cuidado.*", lead: "Webs que hemos diseñado y desarrollado para una organización jurídica sin ánimo de lucro, una agencia de producción de Londres y una clínica de la piel irlandesa — cada una con su propio tono, estructura y público." },
      filter: "Filtrar por sector", all: "Todos", empty: "Todavía no hay proyectos en esta categoría.",
      soon: { label: "En preparación", items: ["Alojamientos vacacionales", "Servicios profesionales", "Proyectos creativos y digitales"], p: "Añadiremos nuevos proyectos a medida que los terminemos." },
      band: { h2: "¿Una web como esta *para su empresa?*", lead: "Cada proyecto parte de su empresa — con su contenido, su marca y sus idiomas." }
    },

    caseUi: { visit: "Ver la web en directo",
      overview: "Resumen", goals: "Objetivos de negocio", approach: "Enfoque de diseño", system: "Sistema de diseño", palette: "Paleta de colores", type2: "Tipografía",
      roles: { display: "Títulos", body: "Texto", both: "Títulos y texto", mono: "Etiquetas y referencias" },
      type: "Tipo", sector: "Sector", services: "Servicios", lang: "Idioma",
      desk: "Escritorio — secciones de la página de inicio", mob: "Móvil — el diseño se recompone para pantallas pequeñas, no solo se reduce.",
      deskAlt: "Web de %s — vista de escritorio de la página de inicio", mobAlt: "Web de %s — vista móvil",
      note: "Las capturas muestran la web tal como la desarrolló Lexora Digital. Se han eliminado algunos datos personales de las vistas previas.",
      next: "Siguiente proyecto", cta: "Hablar de una web similar",
      band: { h2: "¿Una web como esta *para su empresa?*", lead: "Adaptamos el enfoque a su empresa, su contenido y sus idiomas." }
    },
    cases: {
      "equalfaith-europe": {
        lead: "Una web seria y editorial para una iniciativa de la sociedad civil que trabaja en la aplicación del derecho antidiscriminatorio de la UE — pensada para que el trabajo jurídico sea fácil de encontrar, leer y citar.", lang: "Inglés",
        svc: ["Diseño web", "Estructura de contenidos", "Desarrollo adaptable"],
        overview: "EqualFaith Europe investiga, redacta y presenta escritos jurídicos sobre el derecho antidiscriminatorio de la UE, los derechos digitales y la IA. La web debía sostener contenidos largos y formales sin resultar pesada — y transmitir credibilidad a reguladores, periodistas y simpatizantes por igual.",
        goals: ["Transmitir credibilidad a instituciones y prensa desde el primer vistazo", "Facilitar la búsqueda y descarga de denuncias, escritos e informes", "Explicar una misión compleja en un lenguaje claro", "Informar con transparencia sobre financiación, estatus y gobernanza"],
        approach: ["Un fondo blanco papel, un azul marino profundo y un acento dorado apagado dan a la web la calma de una publicación jurídica. Los títulos van en una serifa clásica, el texto en una tipografía de palo seco limpia y las referencias en una monoespaciada, como citas.", "Publicaciones, prioridades, transparencia, artículos y una página del libro comparten una misma retícula estricta. Cada escrito se muestra con su base jurídica y su estado, para que el trabajo hable por sí solo."]
      },
      "production-hub": {
        lead: "Una web de una página, audaz y cinematográfica, para una agencia de producción integral con sede en Londres — vídeo, audio, web y marketing presentados como un solo equipo.", lang: "Inglés",
        svc: ["Diseño web", "Dirección de arte", "Desarrollo adaptable"],
        overview: "Production Hub ofrece diez servicios, desde edición de vídeo y pódcast hasta desarrollo web y marketing digital. La web debía hacer que esa variedad se percibiera como una sola oferta segura y no como una lista larga — y parecer el trabajo de un estudio que produce las cosas bien.",
        goals: ["Causar una impresión fuerte desde la primera pantalla", "Presentar diez servicios sin abrumar al visitante", "Mostrar a las personas y el lugar que hay detrás de la agencia", "Conducir con claridad a la solicitud de un proyecto"],
        approach: ["Un escenario casi negro con acentos en rojo, azul real y dorado alude a las raíces británicas de la agencia sin convertirse en una bandera. Los titulares en Archivo de gran peso llevan la voz; Inter mantiene legibles los detalles.", "La página avanza como un showreel: una cabecera con un retrato en el estudio, cifras clave, una cuadrícula de servicios llena de color, razones para elegir la agencia, el proceso y un breve formulario de contacto."]
      },
      "skin-shed": {
        lead: "Una web serena y elegante para una clínica de la piel atendida por su dueña en Sallins, Irlanda, creada para convertir la primera visita en una reserva.", lang: "Inglés",
        svc: ["Diseño web", "Reservas por WhatsApp", "RGPD y cookies"],
        overview: "Skin Shed by FMZ es una clínica privada de la piel cerca de Naas, en el condado irlandés de Kildare, atendida por su propietaria. Las clientas eligen a la persona tanto como el tratamiento, así que la web debía mostrar su cuidado y experiencia, responder a las preguntas habituales y hacer fácil la reserva.",
        goals: ["Mostrar con claridad los tratamientos y los precios desde", "Permitir reservar con un toque por WhatsApp", "Presentar paquetes, productos de cuidado en casa y vales regalo", "Aparecer en las búsquedas de tratamientos de la piel en Kildare"],
        approach: ["El verde azulado profundo, el blanco suave y una serifa elegante dan a la página la calma de una sala de tratamiento. Un vídeo en primer plano abre la página y los espacios amplios facilitan la lectura en el móvil.", "Cada tratamiento, producto y paquete tiene su propio botón de WhatsApp. Los mapas, las fuentes web y el widget de reseñas se cargan solo con el consentimiento del visitante, y la página de privacidad formó parte del proyecto."]
      }
    },

    journal: {
      hero: { label: "Journal", h1: "Guías sobre *las normas digitales de Europa.*", lead: "Artículos claros sobre RGPD y cookies, la Ley de Servicios Digitales y la Ley de IA de la UE — qué dicen las normas, a quién se aplican y qué hacer." },
      note: { label: "Sobre el journal", p: "Escrito por **Goran Kolouh**, fundador de Lexora Digital — con formación jurídica, crea sitios web. Cada guía se contrasta con los textos oficiales y se actualiza cuando cambian las normas. Información general, no asesoramiento jurídico." },
      article: { by: "Por", min: "min de lectura", read: "Leer el artículo", back: "Todos los artículos", sources: "Fuentes", more: "Seguir leyendo", talk: "Hablemos", all: "Todos los artículos", bio: "Formación jurídica, creador de webs de profesión. Goran escribe sobre el derecho digital de la UE — el RGPD, la DSA y la Ley de IA — y lo que significa para quienes crean y gestionan sitios web.", disclaimer: "Este artículo es información general, no asesoramiento jurídico. Refleja la normativa vigente en la fecha de publicación." },
      band: { h2: "¿Quiere saber en qué punto está su web?", lead: "Nuestra revisión gratuita de RGPD y cookies le da una respuesta clara." }
    },

    about: {
      photoAlt: "Retrato de Goran Kolouh, fundador y director de Lexora Digital", photoCap: "Goran Kolouh — Fundador y director", photoLine: "Una mitad derecho e idiomas, la otra mitad digital.",
      hero: { label: "Sobre Lexora Digital", h1: "Un estudio independiente que *trabaja sin fronteras.*", lead: "Lexora Digital une diseño web, conocimiento práctico de las normas digitales europeas, traducción y trabajo creativo — para pequeñas y medianas empresas de toda Europa." },
      story: {
        label: "Nuestra historia", h2: "Por qué web, derecho, idioma y diseño van juntos.",
        p: ["A las pequeñas empresas se les dice que necesitan una web, un banner de cookies, una política de privacidad, contenido traducido y una imagen coherente — normalmente de cuatro proveedores distintos que nunca hablan entre sí.",
          "Lexora Digital nació de una idea sencilla: estas cosas funcionan mejor cuando se planifican juntas. Una web bonita que carga rastreadores sin consentimiento es un riesgo. Una política de privacidad que nadie entiende no ayuda a nadie. Una traducción que ignora el diseño rompe la maqueta.",
          "El estudio reúne experiencia en derecho, traducción profesional y diseño web. Trabajamos en cinco idiomas y explicamos cada paso de forma sencilla."]
      },
      four: {
        label: "Cuatro disciplinas", h2: "WEB · LAW · LANGUAGE · DESIGN", lead: "Un estudio, cuatro capacidades — combinadas en cada proyecto.",
        items: [
          { g: "</>", t: "Web", p: "Webs y landing pages rápidas, claras y fáciles de mantener." },
          { g: "§", t: "Derecho", p: "Cumplimiento práctico del RGPD y de cookies — información e implementación, no asesoramiento jurídico." },
          { g: "⇄", t: "Idioma", p: "Traducción entre inglés, alemán, neerlandés, español y croata." },
          { g: "Aa", t: "Diseño", p: "Identidad visual, gráfica y edición multimedia con un criterio claro." }
        ]
      },
      values: { h2: "Cómo trabajamos." },
      bounds: {
        doT: "Qué puede esperar", do: ["Un alcance y un precio definidos antes de empezar", "Explicaciones sencillas en su idioma", "Consejos honestos — también cuando algo no le hace falta", "Webs respetuosas con la privacidad por defecto"],
        dontT: "Qué no somos", dont: ["Un despacho de abogados — no prestamos asesoramiento ni representación jurídica", "Una agencia de traducción jurada — traducciones juradas solo cuando se indique expresamente", "Una agencia que le vende más de lo que necesita"]
      }
    },

    contact: {
      hero: { label: "Contacto", h1: "Empecemos con *una conversación.*", lead: "Cuéntenos qué quiere conseguir — una web, una revisión de cumplimiento, una traducción o un proyecto creativo. Respondemos en su idioma." },
      direct: { label: "Correo y teléfono", p: "Solemos responder en un plazo de dos días laborables." },
      next: { label: "Qué pasa después", steps: [["Leemos su mensaje", "y le preguntamos si algo no está claro."], ["Le proponemos un siguiente paso", "— una llamada breve, un presupuesto o una revisión gratuita."], ["Usted decide", "No empieza nada sin su aprobación."]] },
      check: { t: "¿Solo quiere saber si su web cumple el RGPD?", p: "Utilice entonces la revisión gratuita de RGPD y cookies." }
    },

    shop: {
      hero: {
        label: "Tienda",
        h1: "Libros y kits de cumplimiento, *para empresas europeas.*",
        lead: "Ocho manuales prácticos y nueve kits listos para usar para las normas con las que trabajan hoy las pequeñas y medianas empresas: el RGPD, la Ley de IA de la UE, NIS2, la importación, la factura electrónica y más. En cinco idiomas, pago único.",
        cta1: "Ver el pack",
        cta2: "Ver todos los kits",
        cta3: "Ver los libros",
        points: ["Español, inglés, alemán, neerlandés, croata", "Plantilla de Notion o Word, Excel y PDF", "Acceso inmediato tras la compra", "Pago único, sin suscripción"]
      },
      kits: { label: "Kits de cumplimiento", h2: "Nueve kits. *Un paquete para empezar.*", lead: "Cada kit cubre una ley de la UE con listas de control, registros, políticas y plantillas listas para usar. Los cinco kits principales están disponibles como espacio de trabajo de Notion o como archivos Word, Excel y PDF, y también juntos en un paquete. Los cuatro kits nacionales son plantillas de Notion, en una edición adaptada a la ley de su país." },
      countryTag: "Edición nacional",
      feat: { badge: "N.º 1 en ventas", rank: "N.º 1 en Derecho europeo en Amazon", note: "Edición Kindle, diciembre de 2026", cta: "Comprar en Amazon" },
      tabs: { label: "Secciones de la tienda", books: "Libros", bundles: "Packs", kits: "Kits de Notion", dl: "Descargas", notionTag: "Notion" },
      bun: { label: "Packs", h2: "Cinco kits, *un solo precio.*", lead: "RGPD, cumplimiento de IA, política de IA en el trabajo, transparencia retributiva y evaluación de proveedores en una sola compra: {bundle} en lugar de {full}. Como espacio de Notion o en archivos Word, Excel y PDF." },
      dl: { label: "Descargas", h2: "Word, Excel y PDF, *sin necesidad de Notion.*", lead: "Los mismos kits en archivos editables: documentos Word, un libro de Excel con registros y plazos automáticos, y PDF para imprimir.", note: "Los cuatro kits nacionales (NIS2, factura electrónica, canal de denuncias, accesibilidad) están disponibles por ahora como plantillas de Notion." },
      cat: "Plantilla de Notion",
      notion: "Hecho para Notion · también en Word, Excel y PDF",
      edNotion: "Plantilla de Notion",
      edDl: "Word · Excel · PDF",
      bundleCat: "Pack · 5 kits",
      num: "5 kits",
      vs: "{bundle} en lugar de {full}",
      buy: "Comprar en Gumroad",
      more: { label: "Ediciones por país", h2: "Cuatro kits más, *hechos para su país.*", lead: "NIS2, factura electrónica, canal de denuncias y accesibilidad. Estos kits son plantillas de Notion, con una edición por país: la edición española adaptada a la normativa nacional, además de una edición europea en inglés y ediciones para Alemania y Austria, Países Bajos y Croacia. Se venden por separado y no forman parte del pack." },
      books: { label: "Libros", h2: "Ocho manuales, *en papel y en Kindle.*", lead: "Guías completas para pequeñas y medianas empresas: cumplimiento en la UE, IA en el trabajo, creación de empresas, importación y dirección de empresas, con listas de control, plantillas y ejemplos prácticos. Disponibles en Amazon.", format: "Tapa blanda", buy: "Comprar en Amazon", formats: { paperback: "Tapa blanda", kindle: "Kindle", hardcover: "Tapa dura", both: "Tapa blanda y Kindle" }, filter: "Filtrar libros por idioma", all: "Todos", langNames: { en: "Inglés", de: "Alemán" },
        items: {
          en: { t: "The European Business Compliance Handbook: 2027 Edition", cover: "The European Business Compliance Handbook", ed: "2027 Edition", lang: "Inglés", s: "GDPR · AI Act · NIS2 · DSA · Accessibility · Whistleblowing · E-invoicing · Pay transparency", p: "Diez capítulos, del RGPD y el Reglamento de IA a NIS2 y la factura electrónica, con 52 registros prácticos, listas de control y modelos para empresas de toda Europa." },
          de: { t: "Compliance-Handbuch für KMU", cover: "Compliance-Handbuch für KMU", ed: "Ausgabe 2027", lang: "Alemán", s: "DSGVO · KI-Verordnung · NIS2 · DSA · Barrierefreiheit · Hinweisgeberschutz · E-Rechnung · Entgelttransparenz", p: "La edición alemana para empresas en **Alemania y Austria**: los mismos temas, explicados según el derecho nacional." },
          atlas: { t: "The Incorporation Atlas: 2027 Edition", cover: "The Incorporation Atlas", ed: "2027 Edition", lang: "Inglés", s: "20 jurisdictions · Eligibility · Banking · Tax · Three-year costs", p: "Dónde registrar una empresa, cuánto cuesta y cómo funcionan los impuestos: **20 jurisdicciones** comparadas por requisitos, banca y coste real a tres años, con cuatro casos prácticos y un libro de Excel gratuito." },
          ki: { t: "KI im Unternehmen: Das Praxishandbuch 2027", cover: "KI im Unternehmen", ed: "Ausgabe 2027", lang: "Alemán", s: "EU AI Act · DSGVO · KI-Richtlinie · Arbeitsrecht · Haftung", p: "Para pequeñas y medianas empresas en **Alemania y Austria**: el Reglamento europeo de IA, el RGPD y el derecho laboral en la práctica, con una política de IA modelo completa, 15 plantillas, listas de control y un plan de implantación de 30 días." },
          china: { t: "Import aus China: Das Praxishandbuch 2027", cover: "Import aus China", ed: "Ausgabe 2027", lang: "Alemán", s: "Zoll · Einfuhrumsatzsteuer · Produktsicherheit · Kalkulation", p: "Para empresas alemanas que compran en China: verificar proveedores, calcular aranceles y coste hasta el almacén y aclarar la normativa de producto antes de pagar. 30 pasos, 5 ejemplos calculados y 20 plantillas." },
          importer: { t: "EU Importer Obligations 2027: The Practical Handbook", cover: "EU Importer Obligations", ed: "2027 Edition", lang: "Inglés", s: "GPSR · Envases (PPWR) · Responsabilidad por productos · Aduanas", p: "Para importadores y vendedores online que introducen mercancías en la UE: seguridad de los productos, envases, las nuevas normas de responsabilidad por productos y aduanas, con un resumen de seis países, seis casos prácticos y **20 plantillas y listas de control**." },
          pflichten: { t: "Importeur-Pflichten 2027: Das Praxishandbuch", cover: "Importeur-Pflichten", ed: "Ausgabe 2027", lang: "Alemán", s: "Produktsicherheit · Verpackung · Produkthaftung · Zoll", p: "El original alemán del manual para importadores, para importadores y vendedores online en **Alemania**, con 20 plantillas y listas de control." },
          gf: { t: "Das Geschäftsführer-Handbuch 2027", cover: "Geschäftsführer-Handbuch", ed: "Ausgabe 2027", lang: "Alemán", s: "GmbH · UG · Haftung · Pflichten · Krise", p: "Para administradores de una **GmbH o UG en Alemania**: obligaciones, responsabilidad, finanzas, personal, cumplimiento y crisis, con 12 plantillas, listas de control y casos prácticos." }
        } },
      items: {
        nis2: { t: "Kit NIS2 España", s: "NIS2 · RDL 12/2018 · ENS", p: "Análisis de aplicabilidad, marco legal y autoridades, registro de medidas con correspondencia al ENS, registros de riesgos y proveedores, y registro de incidentes con plazos de 24 h, 72 h y 1 mes." },
        einv: { t: "Kit Factura Electrónica España", s: "Crea y Crece · VERI*FACTU · FACe", p: "Análisis de obligaciones y fechas, calendario, plan de adaptación, contenido obligatorio de la factura (RD 1619/2012 ↔ EN 16931) y comparativa de programas." },
        wb: { t: "Kit Sistema Interno de Información", s: "Ley 2/2023", p: "Lista de implantación, Responsable del Sistema, libro-registro con acuse en 7 días y respuesta en 3 meses, modelo de procedimiento y plantillas de comunicación." },
        eaa: { t: "Kit de accesibilidad España", s: "Ley 11/2023", p: "Análisis de aplicabilidad, autoridades, la lista WCAG 2.1 AA con los 50 criterios, gestión de incidencias y plantilla de información de accesibilidad." },
        bundle: {
          t: "EU Compliance Bundle",
          s: "5 kits",
          p: "Los cinco kits en una sola compra: RGPD, cumplimiento en IA, política de IA en el trabajo, transparencia retributiva y evaluación de proveedores."
        },
        gdpr: {
          t: "GDPR Compliance Kit",
          s: "RGPD",
          p: "Una lista de verificación con referencias a artículos y registros de actividades de tratamiento, solicitudes de interesados, brechas de datos, encargados y cookies."
        },
        ai: {
          t: "AI Compliance Toolkit",
          s: "Reglamento de IA + RGPD",
          p: "Un registro de herramientas de IA, controles del RGPD, una política de IA para empleados, guiones para vídeos de formación y un registro de formación."
        },
        policy: {
          t: "AI Workplace Policy Pack",
          s: "Reglamento de IA + RGPD",
          p: "Una política de uso de IA, una guía rápida para el personal, un formulario de acuse de recibo, solicitudes de herramientas de IA y un registro de formación."
        },
        pay: {
          t: "EU Pay Transparency Kit",
          s: "Directiva (UE) 2023/970",
          p: "Política retributiva, arquitectura de puestos y bandas salariales, una calculadora de brecha salarial, solicitudes de información del personal y textos listos para usar."
        },
        vendor: {
          t: "Vendor & AI Supplier Assessment Kit",
          s: "RGPD + Reglamento de IA",
          p: "Un cuestionario para proveedores, una guía de evaluación, una lista de verificación del contrato de encargo (art. 28 RGPD), un registro de proveedores y un registro de evaluaciones."
        }
      },
      how: {
        label: "Cómo funciona",
        h2: "Del pago al trabajo *en dos minutos.*",
        lead: "Sin instalación ni cuenta con nosotros — duplica la plantilla en Notion o descarga los archivos.",
        steps: [
          ["Elija kit, edición e idioma", "Elija un kit o el pack, la edición de Notion o la de Word, Excel y PDF, y su idioma al pagar en Gumroad."],
          ["Reciba el acceso", "Justo después del pago recibe el enlace de Notion o la descarga."],
          ["Duplique o abra", "Notion: haga clic en «Duplicar» para copiar la plantilla en su propio espacio — el plan gratuito es suficiente. Descarga: descomprima el archivo y abra primero la guía."],
          ["Complétela", "Siga la guía de configuración y los ejemplos y añada sus propios datos."]
        ]
      },
      bounds: {
        label: "Límites",
        h2: "Lo que hacen los kits — y lo que no.",
        doT: "Lo que hacen",
        do: ["Dan una estructura clara para registros, inventarios y políticas", "Incluyen ejemplos que muestran cómo rellenar cada registro", "Explican las normas europeas relevantes en lenguaje claro", "Le ayudan a documentar lo que ha hecho"],
        dontT: "Lo que no hacen",
        dont: ["Sustituir el asesoramiento jurídico para su caso concreto", "Hacer que su empresa cumpla la normativa por sí solos", "Presentar notificaciones o informes ante las autoridades por usted", "Clasificar sistemas de IA o tomar decisiones jurídicas por usted"]
      },
      faq: {
        label: "Preguntas",
        h2: "Antes de comprar.",
        items: [
          ["¿Necesito Notion?", "No. Cada kit está disponible también en archivos Word, Excel y PDF. Para la edición de Notion basta con el plan gratuito. Los cuatro kits por país (NIS2, factura electrónica, canal de denuncias y accesibilidad) están disponibles por ahora solo como plantilla de Notion."],
          ["¿En qué idiomas están disponibles?", "Cada kit está disponible en español, inglés, alemán, neerlandés y croata. Usted elige su versión al pagar. Los kits por país son productos distintos para cada país: la edición europea en inglés y ediciones nacionales para Alemania y Austria, Países Bajos, España y Croacia."],
          ["¿Cómo recibo el kit?", "El pago y el recibo se gestionan a través de Gumroad. Justo después de la compra recibe un enlace para duplicar la plantilla en su espacio de Notion, o un archivo ZIP con los archivos Word, Excel y PDF."],
          ["¿Qué diferencia hay entre las dos ediciones?", "El contenido y el precio son los mismos. La edición de Notion es un espacio conectado con vistas y campos automáticos. La edición descargable incluye documentos Word editables, un libro de Excel con los registros y plazos y controles automáticos, y PDF para imprimir."],
          ["¿Puedo usar un kit para varias empresas?", "Una compra cubre el uso dentro de una empresa. Si necesita kits para varias empresas o para sus clientes, escríbanos."],
          ["¿Es asesoramiento jurídico?", "No. Los kits son herramientas organizativas y un punto de partida práctico. No constituyen asesoramiento jurídico ni hacen que su empresa cumpla la normativa por sí solos. Para usos de alto riesgo — por ejemplo, IA en procesos de selección — haga revisar sus documentos finales por un profesional cualificado."],
          ["¿Me rastrean al hacer clic en «Comprar»?", "Esta web no. No carga scripts de Gumroad ni instala cookies. Los botones de compra son enlaces normales; en la página de pago se aplica la política de privacidad de Gumroad."]
        ]
      },
      band: { h2: "Los cinco kits *por un solo precio.*", lead: "{bundle} en lugar de {full} — elija su versión de idioma al pagar.", cta: "Ver el pack" },
      disclaimer: "Los kits son herramientas organizativas y un punto de partida práctico. No constituyen asesoramiento jurídico ni garantizan el cumplimiento del RGPD, del Reglamento de IA de la UE ni de ninguna otra ley."
    },

    privacy: {
      label: "Legal", h1: "Política de privacidad", lead: "Cómo tratamos los datos personales cuando visita esta web o se pone en contacto con nosotros.", updated: "Última actualización: octubre de 2026",
      draft: "",
      blocks: [
        ["h2", "Responsable del tratamiento"],
        ["p", "El responsable del tratamiento de datos en esta web es: Lexora Digital (Goran Kolouh), Rue Jean Robbie 44, 1060 Saint-Gilles (Bruxelles), Bélgica, gdpr@lexoradigital.com. Encontrará más datos en el aviso legal."],
        ["h2", "Alojamiento y registros del servidor"],
        ["p", "Esta web está alojada en Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, EE. UU.. Al visitarla, el proveedor trata automáticamente datos técnicos como la dirección IP, la fecha y hora, la página solicitada, el navegador y el sistema operativo, para servir la web y mantenerla segura."],
        ["p", "Base jurídica: art. 6.1.f RGPD (nuestro interés legítimo en una web segura y operativa). Las transferencias a EE. UU. se basan en el Marco de Privacidad de Datos UE-EE. UU. y/o en cláusulas contractuales tipo. Conservación: un máximo de 30 días."],
        ["h2", "Formulario de contacto y revisión RGPD y cookies"],
        ["p", "Cuando utiliza uno de nuestros formularios, tratamos los datos que introduce (por ejemplo nombre, email, dirección web, país y mensaje) para responder a su consulta o realizar la revisión que ha solicitado."],
        ["p", "Base jurídica: art. 6.1.b RGPD (medidas precontractuales a petición suya) y art. 6.1.f RGPD (atención de consultas). Los formularios los procesa Formspree, Inc., EE. UU., sobre la base de un contrato de encargo del tratamiento y del Marco de Privacidad de Datos UE-EE. UU. y/o cláusulas contractuales tipo."],
        ["p", "Eliminamos su consulta cuando ya no es necesaria, salvo que existan obligaciones legales de conservación como máximo 12 meses después de cerrar la consulta."],
        ["h2", "Email"],
        ["p", "Si nos escribe por email, tratamos su dirección y su mensaje para responderle. Base jurídica: art. 6.1.b o f RGPD."],
        ["h2", "Cookies y almacenamiento local"],
        ["p", "Esta web no utiliza cookies de analítica, publicidad ni seguimiento. Si elige un idioma, esa elección se guarda en el almacenamiento local de su navegador para que la web se abra en su idioma la próxima vez. Es estrictamente necesario para una función que usted solicita y no se nos envía. Encontrará los detalles en nuestra política de cookies."],
        ["h2", "Fuentes y recursos externos"],
        ["p", "Todas las fuentes y scripts se alojan en nuestro propio servidor. Al visitar esta web no se envían datos a Google Fonts ni a otras redes de terceros."],
        ["h2", "Sus derechos"],
        ["ul", ["Acceso (art. 15 RGPD)", "Rectificación (art. 16 RGPD)", "Supresión (art. 17 RGPD)", "Limitación del tratamiento (art. 18 RGPD)", "Portabilidad (art. 20 RGPD)", "Oposición al tratamiento basado en intereses legítimos (art. 21 RGPD)"]],
        ["p", "También tiene derecho a presentar una reclamación ante una autoridad de control de protección de datos, en particular en el Estado miembro de su residencia habitual o lugar de trabajo la Autoridad belga de Protección de Datos (Autorité de protection des données / Gegevensbeschermingsautoriteit), Rue de la Presse 35, 1000 Bruselas, www.dataprotectionauthority.be."],
        ["h2", "Cambios"],
        ["p", "Actualizamos esta política cuando cambian nuestra web o la ley. La versión vigente está siempre disponible en esta página."]
      ]
    },

    cookies: {
      label: "Legal", h1: "Política de cookies", lead: "En resumen: no usamos cookies de seguimiento, analítica ni publicidad.", updated: "Última actualización: octubre de 2026",
      draft: "",
      blocks: [
        ["h2", "Qué utilizamos"],
        ["p", "Esta web no instala cookies. Guarda un único dato en el almacenamiento local de su navegador, y solo si usted elige un idioma:"],
        ["ul", ["**lexora-lang** — el idioma elegido (por ejemplo \"es\"). Finalidad: abrir la web en ese idioma la próxima vez. Se conserva hasta que lo borre. No se envía ni a nosotros ni a terceros."]],
        ["p", "Como este almacenamiento es estrictamente necesario para una función que usted solicita expresamente, no requiere un banner de consentimiento."],
        ["h2", "Qué no utilizamos"],
        ["ul", ["Sin analítica (por ejemplo Google Analytics)", "Sin píxeles de publicidad ni de redes sociales", "Sin vídeos, mapas ni fuentes de terceros incrustados", "Ningún tipo de seguimiento entre sitios"]],
        ["h2", "Formularios"],
        ["p", "Cuando envía uno de nuestros formularios, sus datos se transmiten a nuestro proveedor de formularios. El envío no instala cookies en esta web. Consulte la política de privacidad para más detalles."],
        ["h2", "Su configuración"],
        ["p", "Puede consultar y borrar en cualquier momento la preferencia de idioma guardada en **Configuración de privacidad**, en el pie de página, o borrando los datos del sitio en su navegador."]
      ]
    },

    imprint: {
      label: "Legal", h1: "Aviso legal", lead: "Información del titular de lexoradigital.com.", updated: "Última actualización: octubre de 2026",
      draft: "",
      blocks: [
        ["h2", "Titular"],
        ["p", "**Lexora Digital**  \nRue Jean Robbie 44  \n1060 Saint-Gilles (Bruxelles), Bélgica  \nRepresentada por: Goran Kolouh, Fundador y director"],
        ["h2", "Contacto"],
        ["p", "Teléfono: +31 970 1027 9680  \nGeneral: info@lexoradigital.com  \nProtección de datos: gdpr@lexoradigital.com  \nFundador: kolouh@lexoradigital.com"],
        ["h2", "Número de IVA"],
        ["p", "17636920948"],
        ["h2", "Sociedad en EE. UU."],
        ["p", "**Lexora Digital C-Corp.**  \n1401 Pennsylvania Ave  \nWilmington, DE 19806  \nDelaware, EE. UU."],
        ["h2", "Responsable del contenido"],
        ["p", "Responsable de los contenidos periodísticos y editoriales (§ 18.2 MStV): Goran Kolouh, Rue Jean Robbie 44, 1060 Saint-Gilles (Bruxelles), Bélgica"],
        ["h2", "Resolución de litigios de consumo"],
        ["p", "No estamos dispuestos ni obligados a participar en procedimientos de resolución de litigios ante una entidad de arbitraje de consumo."],
        ["h2", "Responsabilidad por contenidos y enlaces"],
        ["p", "Elaboramos el contenido de esta web con cuidado, pero no podemos garantizar que sea completo, correcto y actual. Los artículos y resúmenes de cumplimiento son información general y no asesoramiento jurídico. No somos responsables del contenido de las webs externas a las que enlazamos."]
      ]
    },

    accessibility: {
      label: "Legal", h1: "Declaración de accesibilidad", lead: "Queremos que todas las personas puedan usar esta web.", updated: "Última actualización: octubre de 2026",
      draft: "",
      blocks: [
        ["h2", "Nuestro objetivo"],
        ["p", "Aspiramos a cumplir las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2 en el nivel AA."],
        ["h2", "Qué hemos hecho"],
        ["ul", ["Estructura semántica con títulos, regiones y enlace para saltar al contenido", "Navegación completa con teclado y foco visible", "Contraste del texto comprobado según WCAG AA", "Las animaciones se reducen o desactivan cuando su dispositivo solicita movimiento reducido", "Formularios con etiquetas visibles y mensajes de error claros", "Textos alternativos descriptivos para las imágenes"]],
        ["h2", "Limitaciones conocidas"],
        ["ul", ["El planeta animado es decorativo y está oculto para los lectores de pantalla.", "Las capturas de los proyectos contienen texto pequeño que se describe en el texto que las acompaña y no se lee completo."]],
        ["h2", "Comentarios"],
        ["p", "Si encuentra una barrera en esta web, escríbanos a info@lexoradigital.com. Le responderemos y trabajaremos en una solución."],
        ["h2", "Estado"],
        ["p", "Esta declaración se basa en una autoevaluación realizada en octubre de 2026."]
      ]
    }
  },

  form: {
    optional: "(opcional)", privacyLink: "política de privacidad", note: "Respondemos en su idioma.",
    js: {
      required: "Rellene este campo.", email: "Introduzca una dirección de email válida.", url: "Introduzca una dirección web válida, p. ej. ejemplo.es.",
      consent: "Confirme para que podamos tramitar su solicitud.",
      fix: "Revise los campos marcados.", sending: "Enviando…",
      error: "Algo ha fallado. Inténtelo de nuevo — o escríbanos directamente por email.",
      notConnected: "Este formulario todavía no está conectado. Por ahora, escríbanos directamente por email."
    },
    contact: {
      title: "Cuéntenos su proyecto", intro: "Los campos opcionales pueden quedar vacíos.",
      submit: "Enviar mensaje", subject: "Nueva consulta desde lexoradigital.com",
      consent: "Acepto que Lexora Digital utilice mis datos para responder a mi consulta. Más información en la {privacy}.",
      success: ["Gracias — su mensaje se ha enviado.", "Le responderemos lo antes posible, en su idioma."],
      f: { name: "Nombre", email: "Email", company: "Empresa", language: "Idioma preferido", service: "¿En qué podemos ayudarle?", budget: "Presupuesto", message: "Su mensaje", messagePh: "¿Qué quiere conseguir?", choose: "Seleccione una opción" },
      services: [["web", "Web (diseño y desarrollo)"], ["design", "Servicios creativos y de diseño"], ["compliance", "Consultoría RGPD y cookies"], ["check", "Revisión RGPD y cookies / corrección desde 99 €"], ["translation", "Traducción"], ["other", "Otra cosa"]],
      budgets: [["<500", "Menos de 500 €"], ["500-1500", "500–1.500 €"], ["1500-5000", "1.500–5.000 €"], ["5000+", "Más de 5.000 €"], ["unsure", "Aún no lo sé"]]
    },
    check: {
      title: "Solicite su revisión gratuita", intro: "Le enviamos el resultado a su email.",
      submit: "Revisar mi web gratis", subject: "Solicitud de revisión RGPD y cookies",
      consent: "Acepto que mis datos se utilicen solo para realizar la revisión y enviarme el resultado. Más información en la {privacy}.",
      success: ["Gracias — hemos recibido su solicitud.", "Le enviaremos el resultado por email. Si encontramos problemas, recibirá una oferta para la corrección (desde 99 €) — no se cambia nada en su web sin su aprobación."],
      f: { website: "Dirección web", email: "Email para el resultado", country: "País de su empresa", platform: "Plataforma de la web", message: "¿Algo que debamos saber?", choose: "Seleccione una opción" },
      countries: [["DE", "Alemania"], ["AT", "Austria"], ["CH", "Suiza"], ["NL", "Países Bajos"], ["BE", "Bélgica"], ["ES", "España"], ["HR", "Croacia"], ["UK", "Reino Unido"], ["EU", "Otro país de la UE"], ["other", "Otro país"]],
      platforms: [["wordpress", "WordPress"], ["wix", "Wix"], ["squarespace", "Squarespace"], ["shopify", "Shopify"], ["webflow", "Webflow"], ["jimdo", "Jimdo"], ["html", "A medida / HTML"], ["unknown", "No lo sé"]]
    }
  },

  footer: {
    pos: "Un estudio digital independiente de webs, cumplimiento digital, traducción y diseño — para empresas de toda Europa y más allá.",
    studio: "Estudio", services: "Servicios", legal: "Legal", email: "Email", emailPh: "dirección de email",
    privacy: "Política de privacidad", cookies: "Política de cookies", imprint: "Aviso legal", accessibility: "Accesibilidad", settings: "Configuración de privacidad", langs: "Idiomas"
  },
  privacyDialog: {
    title: "Configuración de privacidad",
    p: "Esta web no utiliza cookies de analítica, publicidad ni seguimiento, y no carga fuentes ni scripts de terceros. No hay nada que aceptar.",
    rows: [["Estrictamente necesarias", "Siempre activas"], ["Analítica", "No se usa"], ["Marketing", "No se usa"]],
    pref: "Si elige un idioma, se recuerda en el almacenamiento local de su navegador para que la web se abra en ese idioma la próxima vez. Nunca se nos envía.",
    prefSet: "Preferencia de idioma guardada: %s", prefNone: "No hay ninguna preferencia de idioma guardada.",
    clear: "Borrar preferencia guardada", close: "Cerrar", more: "Leer la política de cookies"
  },
  notFound: {
    title: "Página no encontrada — Lexora Digital",
    h1: "Esta página se ha salido *de su órbita.*",
    lead: "La página que busca no existe o se ha movido. Le ayudamos a volver al rumbo.",
    home: "Volver al inicio", contact: "Contactar"
  }
};
