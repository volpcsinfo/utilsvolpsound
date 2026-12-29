(function () {
  'use strict';

  var VOLPSOUND_LINKS = {
    web: 'https://volpcsinfo.github.io/VolpSoundM/',
    youtube: 'https://youtube.com/@volpsound?sub_confirmation=1',
    android: 'https://play.google.com/store/apps/details?id=com.volpcs.volptasksapp',
    apple: 'https://music.apple.com/artist/volpsound/1885946987',
    gumroad: 'https://volpsound.gumroad.com/',
    sampler: 'https://volpsound.gumroad.com/l/free-sampler',
    long: 'https://volpsound.gumroad.com/l/uoymaj',
    loops: 'https://volpsound.gumroad.com/l/mlkgtv',
    color: 'https://volpsound.gumroad.com/l/wnuwyt',
    notch: 'https://volpsound.gumroad.com/l/oxpgry'
  };
  var TRACKED_KEYS = ['gumroad', 'sampler', 'long', 'loops', 'color', 'notch', 'web'];

  var SUPPORTED_LANGS = [
    { code: 'es', label: 'Español', native: 'Español' },
    { code: 'en', label: 'English', native: 'English' },
    { code: 'de', label: 'Deutsch', native: 'Deutsch' },
    { code: 'fr', label: 'Français', native: 'Français' },
    { code: 'it', label: 'Italiano', native: 'Italiano' },
    { code: 'pt', label: 'Português', native: 'Português' },
    { code: 'nl', label: 'Nederlands', native: 'Nederlands' },
    { code: 'sv', label: 'Svenska', native: 'Svenska' },
    { code: 'tr', label: 'Türkçe', native: 'Türkçe' },
    { code: 'ru', label: 'Русский', native: 'Русский' },
    { code: 'el', label: 'Ελληνικά', native: 'Ελληνικά' },
    { code: 'ar', label: 'العربية', native: 'العربية' },
    { code: 'hi', label: 'हिन्दी', native: 'हिन्दी' },
    { code: 'zh', label: '中文', native: '中文' },
    { code: 'ja', label: '日本語', native: '日本語' },
    { code: 'ko', label: '한국어', native: '한국어' }
  ];

  var SITE_LANG = document.documentElement.getAttribute('data-site-lang') || 'es';
  var FILE_MAP = {
    'calculadora-precio-hora.html': 'freelance-hourly-rate-calculator.html',
    'calculadora-cuotas.html': 'loan-installment-calculator.html',
    'cotizador-recibo.html': 'quote-receipt-generator.html',
    'generador-hooks-guion.html': 'hook-script-generator.html',
    'generador-portadas.html': 'cover-thumbnail-maker.html',
    'contador-formateador-redes.html': 'social-media-character-counter.html',
    'calculadora-habitos.html': 'habit-goal-calculator.html',
    'generador-tonos.html': 'online-tone-generator.html',
    'temporizador-enfoque.html': 'focus-timer.html',
    'formateador-json-utm.html': 'json-formatter-utm-builder.html',
    'limpiador-listas-csv.html': 'remove-duplicates-list-cleaner.html',
    'calculadora-ganancia.html': 'selling-price-profit-calculator.html',
    'cotizador-whatsapp.html': 'whatsapp-quote-generator.html',
    'calculadora-vuelto-promos.html': 'change-discount-promo-calculator.html',
    'calculadora-promedio-examen.html': 'final-exam-grade-calculator.html',
    'organizador-estudio-repaso.html': 'study-planner-exam-review.html',
    'checklist-tramites-postulacion.html': 'application-requirements-checklist.html'
  };
  function enFile(f) { return FILE_MAP[f] || f; }
  function esFile(f) {
    for (var k in FILE_MAP) { if (FILE_MAP[k] === f) return k; }
    return f;
  }
  function pageFile() { return location.pathname.split('/').pop() || 'index.html'; }

  var TOOL_NAV_ITEMS = [
    { href: 'index.html', id: 'hub', i18n: 'nav.hub', fallback: 'Inicio' },
    { href: 'calculadora-precio-hora.html', id: 'hourly', i18n: 'nav.hourly', fallback: 'Precio / Hora', group: 'work' },
    { href: 'calculadora-cuotas.html', id: 'installments', i18n: 'nav.installments', fallback: 'Cuotas', group: 'work' },
    { href: 'cotizador-recibo.html', id: 'quote', i18n: 'nav.quote', fallback: 'Cotización / PDF', group: 'work' },
    { href: 'generador-hooks-guion.html', id: 'hooks', i18n: 'nav.hooks', fallback: 'Hooks & Guion', group: 'work' },
    { href: 'generador-portadas.html', id: 'covers', i18n: 'nav.covers', fallback: 'Portadas PNG', group: 'work' },
    { href: 'contador-formateador-redes.html', id: 'social', i18n: 'nav.social', fallback: 'Texto Redes', group: 'work' },
    { href: 'calculadora-ganancia.html', id: 'sale', i18n: 'nav.sale', fallback: 'Precio y Ganancia', group: 'shop' },
    { href: 'cotizador-whatsapp.html', id: 'whatsapp', i18n: 'nav.whatsapp', fallback: 'Cotizador WhatsApp', group: 'shop' },
    { href: 'calculadora-vuelto-promos.html', id: 'change', i18n: 'nav.change', fallback: 'Vuelto y Promos', group: 'shop' },
    { href: 'calculadora-promedio-examen.html', id: 'grades', i18n: 'nav.grades', fallback: 'Promedio y Examen', group: 'study' },
    { href: 'organizador-estudio-repaso.html', id: 'study', i18n: 'nav.study', fallback: 'Plan de Estudio', group: 'study' },
    { href: 'checklist-tramites-postulacion.html', id: 'checklist', i18n: 'nav.checklist', fallback: 'Checklist Trámites', group: 'study' },
    { href: 'calculadora-habitos.html', id: 'habits', i18n: 'nav.habits', fallback: 'Hábitos', group: 'utils' },
    { href: 'generador-tonos.html', id: 'tones', i18n: 'nav.tones', fallback: 'Tonos Hz', group: 'utils' },
    { href: 'temporizador-enfoque.html', id: 'focus', i18n: 'nav.focus', fallback: 'Enfoque', group: 'utils' },
    { href: 'formateador-json-utm.html', id: 'json', i18n: 'nav.json', fallback: 'JSON / UTM', group: 'utils' },
    { href: 'limpiador-listas-csv.html', id: 'csv', i18n: 'nav.csv', fallback: 'Listas / CSV', group: 'utils' }
  ];

  var COMMON_TRANSLATIONS = {
    es: {
      'lang.label': 'Idioma',
      'nav.hub': 'Inicio',
      'nav.tools': 'Herramientas',
      'nav.hourly': 'Precio / Hora',
      'nav.installments': 'Cuotas',
      'nav.quote': 'Cotización / PDF',
      'nav.hooks': 'Hooks & Guion',
      'nav.covers': 'Portadas PNG',
      'nav.social': 'Texto Redes',
      'nav.habits': 'Hábitos',
      'nav.tones': 'Tonos Hz',
      'nav.focus': 'Enfoque',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Listas / CSV',
      'nav.sale': 'Precio y Ganancia',
      'nav.whatsapp': 'Cotizador WhatsApp',
      'nav.change': 'Vuelto y Promos',
      'nav.grades': 'Promedio y Examen',
      'nav.study': 'Plan de Estudio',
      'nav.checklist': 'Checklist Trámites',
      'nav.g.work': 'Freelancers y creadores',
      'nav.g.shop': 'Comercios',
      'nav.g.study': 'Estudiantes',
      'nav.g.utils': 'Utilidades y audio',
      'cat.shop': '🏪 Comercios y Ventas',
      'cat.study': '🎓 Estudiantes y Postulantes',
      'tool.sale.title': 'Calculadora de Precio de Venta y Ganancia Real (USD)',
      'tool.sale.desc': 'Calcula precio de venta, descuento, margen real y ganancia neta por unidad o lote, desde catálogo o desde costo.',
      'tool.whatsapp.title': 'Cotizador y Proforma Rápida para WhatsApp',
      'tool.whatsapp.desc': 'Arma pedidos y cotizaciones, cópialos listos para WhatsApp o guárdalos como PDF.',
      'tool.change.title': 'Calculadora de Vuelto, Descuentos y Promos 3x2',
      'tool.change.desc': 'Calcula ofertas Lleva 3 paga 2, descuentos por porcentaje y el vuelto exacto en efectivo.',
      'tool.grades.title': 'Calculadora de Promedio y Nota Necesaria en Examen',
      'tool.grades.desc': 'Calcula tu promedio ponderado y la nota que necesitas en el examen final para aprobar.',
      'tool.study.title': 'Organizador de Estudio y Repaso por Temas',
      'tool.study.desc': 'Reparte tus temas según los días que faltan para el examen y marca tu avance.',
      'tool.checklist.title': 'Checklist de Requisitos y Postulaciones',
      'tool.checklist.desc': 'Organiza documentos y fechas límite de tu matrícula, beca o trámite en una lista editable.',
      'eco.title': '🎧 Ecosistema VolpSound y App Android',
      'eco.desc': 'Explora paisajes sonoros, escucha en Apple Music, suscríbete en YouTube, lleva VolpSound: Notch y Ambiente en Android o empieza con el pack de muestra WAV gratis.',
      'eco.web': 'Web VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'App Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Tienda Gumroad',
      'eco.sample': 'Pack de muestra WAV gratis',
      'eco.pack.long': 'Pack WAV de 1h y 3h de ambiente y lluvia ($9)',
      'eco.pack.loops': 'Pack WAV de loops ambientales ($5)',
      'eco.pack.color': 'Pack WAV de ruidos de color en loops ($5)',
      'eco.pack.notch': 'Pack WAV de notch acústico 4–12 kHz ($10)',
      'footer.createdBy': 'Una herramienta gratuita creada por',
      'common.open': 'Abrir herramienta →',
      'hub.badge': 'Suite Gratuita • Ecosistema VolpSound',
      'hub.title': 'Herramientas gratuitas para creadores y freelancers',
      'hub.subtitle': 'Utilidades rápidas en tu navegador para freelancers, presupuestos, datos, enfoque y creación de contenido.',
      'hub.search': 'Buscar herramienta (ej. cuotas, cotización, CSV, JSON, tonos...)',
      'cat.freelance': '💼 Freelancers, Creadores y Presupuestos',
      'cat.data': '⚙️ Utilidades Técnicas, de Datos y Productividad',
      'cat.audio': '🎧 Audio, Bienestar y Creadores de Contenido',
      'tool.hourly.title': 'Calculadora de Precio por Hora y Margen Real',
      'tool.hourly.desc': 'Calcula precio final, ganancia neta y margen real considerando costos, horas, impuestos e imprevistos.',
      'tool.installments.title': 'Calculadora de Cuotas y Amortización Rápida',
      'tool.installments.desc': 'Calcula cuotas, intereses totales y tabla de amortización según monto, tasa, plazo y frecuencia.',
      'tool.quote.title': 'Generador de Cotizaciones y Recibos en PDF',
      'tool.quote.desc': 'Crea cotizaciones o recibos simples con cálculo automático y guarda un PDF limpio para imprimir o enviar.',
      'tool.hooks.title': 'Generador de Hooks y Estructuras de Guion',
      'tool.hooks.desc': 'Organiza aperturas y estructuras de guion para videos cortos, hilos, carruseles y tutoriales.',
      'tool.covers.title': 'Generador de Portadas, Miniaturas y Carruseles',
      'tool.covers.desc': 'Diseña portadas en tamaño exacto (1080×1350, 1080×1920, 1280×720) y descárgalas en PNG.',
      'tool.csv.title': 'Limpiador de Listas y CSV en Navegador',
      'tool.csv.desc': 'Quita duplicados, limpia espacios y vacíos, ordena y exporta a .TXT o .CSV sin subir datos.',
      'tool.json.title': 'Formateador y Validador JSON / UTM',
      'tool.json.desc': 'Embellece y valida JSON y genera enlaces con parámetros UTM sin errores.',
      'tool.focus.title': 'Temporizador de Intervalos y Enfoque',
      'tool.focus.desc': 'Bloques de trabajo y descanso con tono suave sintetizado mediante Web Audio API.',
      'tool.tones.title': 'Generador de Tonos con Web Audio API',
      'tool.tones.desc': 'Ajusta frecuencia en Hz, forma de onda, volumen y temporizador de apagado automático.',
      'tool.habits.title': 'Calculadora de Hábitos o Metas Acumulativas',
      'tool.habits.desc': 'Proyecta avances diarios o semanales a 30, 90 o 365 días con una gráfica interactiva.',
      'tool.social.title': 'Contador y Formateador para Redes',
      'tool.social.desc': 'Prepara y limpia textos para publicaciones sociales con vista previa y copia rápida.'
    },
    en: {
      'lang.label': 'Language',
      'nav.hub': 'Home',
      'nav.tools': 'Tools',
      'nav.hourly': 'Hourly Rate',
      'nav.installments': 'Installments',
      'nav.quote': 'Quote / PDF',
      'nav.hooks': 'Hooks & Script',
      'nav.covers': 'PNG Covers',
      'nav.social': 'Social Text',
      'nav.habits': 'Habits',
      'nav.tones': 'Tone Gen',
      'nav.focus': 'Focus Timer',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Lists / CSV',
      'nav.sale': 'Price & Profit',
      'nav.whatsapp': 'WhatsApp Quote',
      'nav.change': 'Change & Promos',
      'nav.grades': 'Grades & Final',
      'nav.study': 'Study Planner',
      'nav.checklist': 'Paperwork Checklist',
      'nav.g.work': 'Freelancers & creators',
      'nav.g.shop': 'Small business',
      'nav.g.study': 'Students',
      'nav.g.utils': 'Utilities & audio',
      'cat.shop': '🏪 Small Business & Sales',
      'cat.study': '🎓 Students & Applicants',
      'tool.sale.title': 'Selling Price & Real Profit Calculator (USD)',
      'tool.sale.desc': 'Calculate selling price, discount, real margin and net profit per unit or batch, from catalog price or from cost.',
      'tool.whatsapp.title': 'Quick Quote & Proforma for WhatsApp',
      'tool.whatsapp.desc': 'Build orders and quotes, copy them ready for WhatsApp or save them as PDF.',
      'tool.change.title': 'Change, Discount & 3x2 Promo Calculator',
      'tool.change.desc': 'Calculate buy 3 pay 2 offers, percentage discounts and exact cash change.',
      'tool.grades.title': 'Weighted Grade & Final Exam Score Calculator',
      'tool.grades.desc': 'Calculate your weighted average and the score you need on the final exam to pass.',
      'tool.study.title': 'Study & Review Planner by Topic',
      'tool.study.desc': 'Spread your topics across the days left before the exam and track your progress.',
      'tool.checklist.title': 'Application Requirements Checklist',
      'tool.checklist.desc': 'Organize documents and deadlines for your enrollment, scholarship or paperwork in an editable list.',
      'eco.title': '🎧 VolpSound Ecosystem & Android App',
      'eco.desc': 'Explore soundscapes, listen on Apple Music, subscribe on YouTube, get VolpSound: Acoustic Notch on Android, or start with the free WAV sample pack.',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android App',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad Store',
      'eco.sample': 'Free WAV sample pack',
      'eco.pack.long': '1h & 3h ambient & rain WAV pack ($9)',
      'eco.pack.loops': 'Seamless ambient loops WAV pack ($5)',
      'eco.pack.color': 'Color noise 60s loops WAV pack ($5)',
      'eco.pack.notch': '4–12 kHz acoustic notch WAV pack ($10)',
      'footer.createdBy': 'Free tool created by',
      'common.open': 'Open tool →',
      'hub.badge': 'Free Suite • VolpSound Ecosystem',
      'hub.title': 'Free Online Tools for Creators & Freelancers',
      'hub.subtitle': 'Fast browser utilities for freelancers, pricing, data, focus, and content creation.',
      'hub.search': 'Search tool (e.g. installments, quote, rate, CSV, JSON, tones...)',
      'tool.installments.title': 'Loan Installment & Amortization Calculator',
      'tool.installments.desc': 'Calculate payments, total interest, and amortization schedule by amount, rate, term, and frequency.',
      'tool.quote.title': 'Quote & Receipt PDF Generator',
      'tool.quote.desc': 'Create quotes or simple receipts with automatic totals and save a clean printable PDF.'
    },
    de: {
      'lang.label': 'Sprache',
      'nav.hub': 'Start',
      'nav.tools': 'Tools',
      'nav.hourly': 'Stundensatz',
      'nav.installments': 'Raten',
      'nav.quote': 'Angebot / PDF',
      'nav.hooks': 'Hooks & Skript',
      'nav.covers': 'PNG-Cover',
      'nav.social': 'Social Text',
      'nav.habits': 'Gewohnheiten',
      'nav.tones': 'Tongenerator',
      'nav.focus': 'Fokus-Timer',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Listen / CSV',
      'eco.title': '🎧 VolpSound Ökosystem & Android-App',
      'eco.desc': 'Entdecke Klangwelten, höre auf Apple Music, abonniere auf YouTube oder lade VolpSound: Acoustic Notch für Android.',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android-App',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad-Shop',
      'footer.createdBy': 'Kostenloses Tool erstellt von',
      'common.open': 'Tool öffnen →',
      'hub.title': 'Alle Tools an einem Ort',
      'hub.subtitle': 'Schnelle Browser-Tools für Freelancer, Kalkulation, Daten, Fokus und Content.',
      'hub.search': 'Tool suchen (z. B. Raten, Angebot, Stundensatz, CSV, JSON...)'
    },
    fr: {
      'lang.label': 'Langue',
      'nav.hub': 'Accueil',
      'nav.tools': 'Outils',
      'nav.hourly': 'Tarif Horaire',
      'nav.installments': 'Mensualités',
      'nav.quote': 'Devis / PDF',
      'nav.hooks': 'Hooks & Script',
      'nav.covers': 'Couvertures PNG',
      'nav.social': 'Texte Social',
      'nav.habits': 'Habitudes',
      'nav.tones': 'Générateur Tons',
      'nav.focus': 'Minuteur Focus',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Listes / CSV',
      'eco.title': '🎧 Écosystème VolpSound & App Android',
      'eco.desc': 'Explorez les paysages sonores, écoutez sur Apple Music, suivez sur YouTube ou installez VolpSound: Acoustic Notch sur Android.',
      'eco.web': 'Site VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'App Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Boutique Gumroad',
      'footer.createdBy': 'Outil gratuit créé par',
      'common.open': 'Ouvrir l’outil →',
      'hub.title': 'Tous les Outils au Même Endroit',
      'hub.subtitle': 'Outils rapides dans le navigateur pour freelances, devis, données, concentration et création.',
      'hub.search': 'Rechercher un outil (ex. mensualités, devis, tarif, CSV, JSON...)'
    },
    it: {
      'lang.label': 'Lingua',
      'nav.hub': 'Home',
      'nav.tools': 'Strumenti',
      'nav.hourly': 'Tariffa Ora',
      'nav.installments': 'Rate',
      'nav.quote': 'Preventivo / PDF',
      'nav.hooks': 'Hook & Script',
      'nav.covers': 'Cover PNG',
      'nav.social': 'Testo Social',
      'nav.habits': 'Abitudini',
      'nav.tones': 'Generatore Toni',
      'nav.focus': 'Timer Focus',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Liste / CSV',
      'eco.title': '🎧 Ecosistema VolpSound & App Android',
      'eco.desc': 'Scopri paesaggi sonori, ascolta su Apple Music, iscriviti su YouTube o scarica VolpSound: Acoustic Notch per Android.',
      'eco.web': 'Sito VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'App Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Negozio Gumroad',
      'footer.createdBy': 'Strumento gratuito creato da',
      'common.open': 'Apri strumento →',
      'hub.title': 'Tutti gli Strumenti in un Unico Posto',
      'hub.subtitle': 'Utility rapide nel browser per freelance, preventivi, dati, focus e creazione contenuti.',
      'hub.search': 'Cerca strumento (es. rate, preventivo, tariffa, CSV, JSON...)'
    },
    pt: {
      'lang.label': 'Idioma',
      'nav.hub': 'Início',
      'nav.tools': 'Ferramentas',
      'nav.hourly': 'Valor / Hora',
      'nav.installments': 'Parcelas',
      'nav.quote': 'Orçamento / PDF',
      'nav.hooks': 'Hooks & Roteiro',
      'nav.covers': 'Capas PNG',
      'nav.social': 'Texto Social',
      'nav.habits': 'Hábitos',
      'nav.tones': 'Gerador Tons',
      'nav.focus': 'Timer Foco',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Listas / CSV',
      'eco.title': '🎧 Ecossistema VolpSound & App Android',
      'eco.desc': 'Explore paisagens sonoras, ouça no Apple Music, inscreva-se no YouTube ou baixe o VolpSound: Acoustic Notch no Android.',
      'eco.web': 'Site VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'App Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Loja Gumroad',
      'footer.createdBy': 'Ferramenta gratuita criada por',
      'common.open': 'Abrir ferramenta →',
      'hub.title': 'Todas as Ferramentas em um Só Lugar',
      'hub.subtitle': 'Utilitários rápidos no navegador para freelancers, orçamentos, dados, foco e conteúdo.',
      'hub.search': 'Buscar ferramenta (ex. parcelas, orçamento, valor hora, CSV, JSON...)'
    },
    nl: {
      'lang.label': 'Taal',
      'nav.hub': 'Start',
      'nav.tools': 'Tools',
      'nav.hourly': 'Uurtarief',
      'nav.installments': 'Termijnen',
      'nav.quote': 'Offerte / PDF',
      'nav.hooks': 'Hooks & Script',
      'nav.covers': 'PNG-Covers',
      'nav.social': 'Sociale Tekst',
      'nav.habits': 'Gewoonten',
      'nav.tones': 'ToonGenerator',
      'nav.focus': 'Focustimer',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Lijsten / CSV',
      'eco.title': '🎧 VolpSound Ecosysteem & Android-App',
      'eco.desc': 'Ontdek klanklandschappen, luister op Apple Music, abonneer op YouTube of download VolpSound: Acoustic Notch voor Android.',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android-App',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad-winkel',
      'footer.createdBy': 'Gratis tool gemaakt door',
      'common.open': 'Tool openen →',
      'hub.title': 'Alle Tools op Één Plek',
      'hub.subtitle': 'Snelle browsertools voor freelancers, tarieven, data, focus en contentcreatie.',
      'hub.search': 'Zoek tool (bijv. termijnen, offerte, uurtarief, CSV, JSON...)'
    },
    tr: {
      'lang.label': 'Dil',
      'nav.hub': 'Ana Sayfa',
      'nav.tools': 'Araçlar',
      'nav.hourly': 'Saatlik Ücret',
      'nav.installments': 'Taksit',
      'nav.quote': 'Teklif / PDF',
      'nav.hooks': 'Hook & Senaryo',
      'nav.covers': 'PNG Kapaklar',
      'nav.social': 'Sosyal Metin',
      'nav.habits': 'Alışkanlıklar',
      'nav.tones': 'Ton Üreteci',
      'nav.focus': 'Odak Zamanlayıcı',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Listeler / CSV',
      'eco.title': '🎧 VolpSound Ekosistemi ve Android Uygulaması',
      'eco.desc': 'Ses manzaralarını keşfet, Apple Music’te dinle, YouTube’a abone ol veya Android’de VolpSound: Acoustic Notch uygulamasını kullan.',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android Uygulaması',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad Mağazası',
      'footer.createdBy': 'Ücretsiz aracı oluşturan:',
      'common.open': 'Aracı aç →',
      'hub.title': 'Tüm Araçlar Tek Bir Yerde',
      'hub.subtitle': 'Freelancerlar, bütçe, veri, odaklanma ve içerik üretimi için hızlı tarayıcı araçları.',
      'hub.search': 'Araç ara (ör. taksit, teklif, ücret, CSV, JSON...)'
    },
    ru: {
      'lang.label': 'Язык',
      'nav.hub': 'Главная',
      'nav.tools': 'Инструменты',
      'nav.hourly': 'Ставка / Час',
      'nav.installments': 'Платежи',
      'nav.quote': 'Смета / PDF',
      'nav.hooks': 'Хуки и Сценарий',
      'nav.covers': 'Обложки PNG',
      'nav.social': 'Текст для Соцсетей',
      'nav.habits': 'Привычки',
      'nav.tones': 'Генератор Тона',
      'nav.focus': 'Таймер Фокуса',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Списки / CSV',
      'eco.title': '🎧 Экосистема VolpSound и приложение Android',
      'eco.desc': 'Слушайте звуковые среды, заходите в Apple Music, подписывайтесь на YouTube или скачайте VolpSound: Acoustic Notch для Android.',
      'eco.web': 'Сайт VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'Приложение Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Магазин Gumroad',
      'footer.createdBy': 'Бесплатный инструмент от',
      'common.open': 'Открыть →',
      'hub.title': 'Все Инструменты в Одном Месте',
      'hub.subtitle': 'Быстрые инструменты в браузере для фрилансеров, расчётов, данных, фокуса и контента.',
      'hub.search': 'Поиск инструмента (платежи, смета, ставка, CSV, JSON...)'
    },
    ko: {
      'lang.label': '언어',
      'nav.hub': '홈',
      'nav.tools': '도구',
      'nav.hourly': '시간당 요금',
      'nav.installments': '할부 계산',
      'nav.quote': '견적 / PDF',
      'nav.hooks': '훅 & 스크립트',
      'nav.covers': 'PNG 커버',
      'nav.social': 'SNS 텍스트',
      'nav.habits': '습관 계산기',
      'nav.tones': '톤 생성기',
      'nav.focus': '집중 타이머',
      'nav.json': 'JSON / UTM',
      'nav.csv': '목록 / CSV',
      'eco.title': '🎧 VolpSound 에코시스템 & Android 앱',
      'eco.desc': '사운드스케이프를 탐색하고 Apple Music에서 듣거나 YouTube 구독 및 Android용 VolpSound: Acoustic Notch를 확인하세요.',
      'eco.web': 'VolpSound 웹',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android 앱',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad 스토어',
      'footer.createdBy': '무료 도구 제작:',
      'common.open': '도구 열기 →',
      'hub.title': '모든 도구를 한곳에서',
      'hub.subtitle': '프리랜서, 견적, 데이터, 집중 및 콘텐츠 제작을 위한 빠른 브라우저 도구입니다.',
      'hub.search': '도구 검색 (예: 할부, 견적, 요금, CSV, JSON...)'
    },
    ja: {
      'lang.label': '言語',
      'nav.hub': 'ホーム',
      'nav.tools': 'ツール',
      'nav.hourly': '時間単価',
      'nav.installments': '分割計算',
      'nav.quote': '見積 / PDF',
      'nav.hooks': 'フック＆台本',
      'nav.covers': 'PNGカバー',
      'nav.social': 'SNSテキスト',
      'nav.habits': '習慣計算',
      'nav.tones': 'トーン生成',
      'nav.focus': '集中タイマー',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'リスト / CSV',
      'eco.title': '🎧 VolpSound エコシステム＆Androidアプリ',
      'eco.desc': 'サウンドスケープの探索、Apple Musicでの再生、YouTube登録、Android向けVolpSound: Acoustic Notchをご確認ください。',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Androidアプリ',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroadストア',
      'footer.createdBy': '無料ツール提供：',
      'common.open': 'ツールを開く →',
      'hub.title': 'すべてのツールを1か所に',
      'hub.subtitle': 'フリーランス、見積もり、データ、集中、コンテンツ制作向けの高速ブラウザツール。',
      'hub.search': 'ツールを検索（例：分割、見積、単価、CSV、JSON…）'
    },
    pl: {
      'lang.label': 'Język',
      'nav.hub': 'Start',
      'nav.tools': 'Narzędzia',
      'nav.hourly': 'Stawka / Godz.',
      'nav.installments': 'Raty',
      'nav.quote': 'Oferta / PDF',
      'nav.hooks': 'Hooki i Skrypt',
      'nav.covers': 'Okładki PNG',
      'nav.social': 'Tekst Social',
      'nav.habits': 'Nawyki',
      'nav.tones': 'Generator Tonów',
      'nav.focus': 'Timer Skupienia',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Listy / CSV',
      'eco.title': '🎧 Ekosystem VolpSound i aplikacja Android',
      'eco.desc': 'Odkrywaj pejzaże dźwiękowe, słuchaj w Apple Music, subskrybuj YouTube lub pobierz VolpSound: Acoustic Notch na Androida.',
      'eco.web': 'Strona VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'Aplikacja Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Sklep Gumroad',
      'footer.createdBy': 'Darmowe narzędzie stworzone przez',
      'common.open': 'Otwórz narzędzie →',
      'hub.title': 'Wszystkie Narzędzia w Jednym Miejscu',
      'hub.subtitle': 'Szybkie narzędzia w przeglądarce dla freelancerów, wycen, danych, skupienia i twórców.',
      'hub.search': 'Szukaj narzędzia (np. raty, oferta, stawka, CSV, JSON...)'
    },
    'nl-BE': {
      'lang.label': 'Taal',
      'nav.hub': 'Start',
      'nav.tools': 'Tools',
      'nav.hourly': 'Uurtarief',
      'nav.installments': 'Termijnen',
      'nav.quote': 'Offerte / PDF',
      'nav.hooks': 'Hooks & Script',
      'nav.covers': 'PNG-Covers',
      'nav.social': 'Sociale Tekst',
      'nav.habits': 'Gewoonten',
      'nav.tones': 'ToonGenerator',
      'nav.focus': 'Focustimer',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Lijsten / CSV',
      'eco.title': '🎧 VolpSound Ecosysteem & Android-App',
      'eco.desc': 'Ontdek klanklandschappen, luister op Apple Music, abonneer op YouTube of haal VolpSound: Acoustic Notch voor Android.',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android-App',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad-winkel',
      'footer.createdBy': 'Gratis tool gemaakt door',
      'common.open': 'Tool openen →',
      'hub.title': 'Alle Tools op Één Plek',
      'hub.subtitle': 'Snelle browsertools voor freelancers, offertes, data, focus en contentcreatie.',
      'hub.search': 'Zoek tool (bijv. termijnen, offerte, uurtarief, CSV, JSON...)'
    },
    el: {
      'lang.label': 'Γλώσσα',
      'nav.hub': 'Αρχική',
      'nav.tools': 'Εργαλεία',
      'nav.hourly': 'Ωριαία Χρέωση',
      'nav.installments': 'Δόσεις',
      'nav.quote': 'Προσφορά / PDF',
      'nav.hooks': 'Hooks & Σενάριο',
      'nav.covers': 'Εξώφυλλα PNG',
      'nav.social': 'Κείμενο Social',
      'nav.habits': 'Συνήθειες',
      'nav.tones': 'Γεννήτρια Τόνων',
      'nav.focus': 'Χρονόμετρο Focus',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Λίστες / CSV',
      'eco.title': '🎧 Οικοσύστημα VolpSound & Εφαρμογή Android',
      'eco.desc': 'Εξερευνήστε ηχητικά τοπία, ακούστε στο Apple Music, εγγραφείτε στο YouTube ή κατεβάστε το VolpSound: Acoustic Notch για Android.',
      'eco.web': 'Ιστοσελίδα VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'Εφαρμογή Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Κατάστημα Gumroad',
      'footer.createdBy': 'Δωρεάν εργαλείο από',
      'common.open': 'Άνοιγμα εργαλείου →',
      'hub.title': 'Όλα τα Εργαλεία σε Ένα Σημείο',
      'hub.subtitle': 'Γρήγορα εργαλεία στον browser για freelancers, κοστολόγηση, δεδομένα, συγκέντρωση και δημιουργία.',
      'hub.search': 'Αναζήτηση εργαλείου (π.χ. δόσεις, προσφορά, χρέωση, CSV, JSON...)'
    },
    'de-CH': {
      'lang.label': 'Sprache',
      'nav.hub': 'Start',
      'nav.tools': 'Tools',
      'nav.hourly': 'Stundensatz',
      'nav.installments': 'Raten',
      'nav.quote': 'Angebot / PDF',
      'nav.hooks': 'Hooks & Skript',
      'nav.covers': 'PNG-Cover',
      'nav.social': 'Social Text',
      'nav.habits': 'Gewohnheiten',
      'nav.tones': 'Tongenerator',
      'nav.focus': 'Fokus-Timer',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'Listen / CSV',
      'eco.title': '🎧 VolpSound Ökosystem & Android-App',
      'eco.desc': 'Entdecke Klangwelten, höre auf Apple Music, abonniere auf YouTube oder lade VolpSound: Acoustic Notch für Android.',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android-App',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad-Shop',
      'footer.createdBy': 'Kostenloses Tool erstellt von',
      'common.open': 'Tool öffnen →',
      'hub.title': 'Alle Tools an einem Ort',
      'hub.subtitle': 'Schnelle Browser-Tools für Freelancer, Kalkulation, Daten, Fokus und Content.',
      'hub.search': 'Tool suchen (z. B. Raten, Angebot, Stundensatz, CSV, JSON...)'
    },
    ar: {
      'lang.label': 'اللغة',
      'nav.hub': 'الرئيسية',
      'nav.tools': 'الأدوات',
      'nav.hourly': 'سعر الساعة',
      'nav.installments': 'الأقساط',
      'nav.quote': 'عرض سعر / PDF',
      'nav.hooks': 'مقدمات ونصوص',
      'nav.covers': 'أغلفة PNG',
      'nav.social': 'نصوص التواصل',
      'nav.habits': 'العادات',
      'nav.tones': 'مولد النغمات',
      'nav.focus': 'مؤقت التركيز',
      'nav.json': 'JSON / UTM',
      'nav.csv': 'قوائم / CSV',
      'eco.title': '🎧 منظومة VolpSound وتطبيق أندرويد',
      'eco.desc': 'استكشف المقاطع الصوتية، استمع على Apple Music، اشترك في يوتيوب أو احصل على VolpSound: Acoustic Notch لأندرويد.',
      'eco.web': 'موقع VolpSound',
      'eco.youtube': 'يوتيوب',
      'eco.android': 'تطبيق أندرويد',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'متجر Gumroad',
      'footer.createdBy': 'أداة مجانية من إنشاء',
      'common.open': 'فتح الأداة ←',
      'hub.title': 'جميع الأدوات في مكان واحد',
      'hub.subtitle': 'أدوات سريعة في المتصفح للمستقلين والتسعير والبيانات والتركيز وصناعة المحتوى.',
      'hub.search': 'ابحث عن أداة (مثل الأقساط، عرض السعر، السعر، CSV، JSON...)'
    },
    sv: {
      "lang.label": "Språk",
      "nav.hub": "Start",
      "nav.tools": "Verktyg",
      "nav.hourly": "Timpris",
      "nav.installments": "Avbetalningar",
      "nav.quote": "Offert / PDF",
      "nav.hooks": "Hooks & manus",
      "nav.covers": "PNG-omslag",
      "nav.social": "Sociala texter",
      "nav.habits": "Vanor",
      "nav.tones": "Tongenerator",
      "nav.focus": "Fokustimer",
      "nav.json": "JSON / UTM",
      "nav.csv": "Listor / CSV",
      "eco.title": "🎧 VolpSound-ekosystem & Android-app",
      "eco.desc": "Utforska ljudlandskap, lyssna på Apple Music, prenumerera på YouTube eller skaffa VolpSound: Acoustic Notch på Android.",
      "eco.web": "VolpSound Webb",
      "eco.youtube": "YouTube",
      "eco.android": "Android-app",
      "eco.apple": "Apple Music",
      "eco.gumroad": "Gumroad-butik",
      "footer.createdBy": "Ett gratisverktyg skapat av",
      "common.open": "Öppna verktyget →",
      "hub.title": "Alla verktyg på ett ställe",
      "hub.subtitle": "Snabba webbverktyg för frilansare, kalkyler, data, fokus och innehåll.",
      "hub.search": "Sök verktyg (t.ex. avbetalningar, offert, timpris, CSV, JSON...)"
    },
    hi: {
      "lang.label": "भाषा",
      "nav.hub": "होम",
      "nav.tools": "टूल्स",
      "nav.hourly": "प्रति घंटा दर",
      "nav.installments": "किश्तें",
      "nav.quote": "कोटेशन / PDF",
      "nav.hooks": "हुक और स्क्रिप्ट",
      "nav.covers": "PNG कवर",
      "nav.social": "सोशल टेक्स्ट",
      "nav.habits": "आदतें",
      "nav.tones": "टोन जनरेटर",
      "nav.focus": "फ़ोकस टाइमर",
      "nav.json": "JSON / UTM",
      "nav.csv": "सूची / CSV",
      "eco.title": "🎧 VolpSound इकोसिस्टम और Android ऐप",
      "eco.desc": "साउंडस्केप खोजें, Apple Music पर सुनें, YouTube पर सब्सक्राइब करें या Android पर VolpSound: Acoustic Notch पाएँ।",
      "eco.web": "VolpSound वेब",
      "eco.youtube": "YouTube",
      "eco.android": "Android ऐप",
      "eco.apple": "Apple Music",
      "eco.gumroad": "Gumroad स्टोर",
      "footer.createdBy": "द्वारा बनाया गया निःशुल्क टूल",
      "common.open": "टूल खोलें →",
      "hub.title": "सभी टूल एक ही जगह",
      "hub.subtitle": "फ्रीलांसरों, गणना, डेटा, फ़ोकस और कंटेंट के लिए तेज़ ब्राउज़र टूल।",
      "hub.search": "टूल खोजें (जैसे किश्तें, कोटेशन, प्रति घंटा दर, CSV, JSON...)"
    },
    zh: {
      "lang.label": "语言",
      "nav.hub": "首页",
      "nav.tools": "工具",
      "nav.hourly": "时薪",
      "nav.installments": "分期",
      "nav.quote": "报价 / PDF",
      "nav.hooks": "开场钩子与脚本",
      "nav.covers": "PNG 封面",
      "nav.social": "社交文案",
      "nav.habits": "习惯",
      "nav.tones": "音调生成器",
      "nav.focus": "专注计时器",
      "nav.json": "JSON / UTM",
      "nav.csv": "列表 / CSV",
      "eco.title": "🎧 VolpSound 生态与 Android 应用",
      "eco.desc": "探索声音景观，在 Apple Music 收听，订阅 YouTube，或在 Android 上获取 VolpSound: Acoustic Notch。",
      "eco.web": "VolpSound 网站",
      "eco.youtube": "YouTube",
      "eco.android": "Android 应用",
      "eco.apple": "Apple Music",
      "eco.gumroad": "Gumroad 商店",
      "footer.createdBy": "免费工具，创建者",
      "common.open": "打开工具 →",
      "hub.title": "所有工具，一站式",
      "hub.subtitle": "适用于自由职业者、计算、数据、专注和内容创作的快速浏览器工具。",
      "hub.search": "搜索工具（如分期、报价、时薪、CSV、JSON…）"
    }
  };

  function detectDeviceLanguage() {
    var candidates = [];
    if (Array.isArray(navigator.languages)) {
      candidates = candidates.concat(navigator.languages);
    }
    if (navigator.language) {
      candidates.push(navigator.language);
    }
    if (navigator.userLanguage) {
      candidates.push(navigator.userLanguage);
    }

    for (var i = 0; i < candidates.length; i++) {
      var raw = String(candidates[i] || '').trim();
      if (!raw) continue;
      var lower = raw.toLowerCase();

      if (lower === 'nl-be' || lower === 'wa-be') return 'nl';
      if (lower === 'de-ch') return 'de';
      if (lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-hans' || lower === 'zh-hant') return 'zh';

      var base = lower.split('-')[0];
      var match = SUPPORTED_LANGS.find(function (l) {
        return l.code.toLowerCase() === base;
      });
      if (match) return match.code;
    }
    return 'es';
  }

  function getSavedOrDetectedLanguage() {
    var saved = null;
    try { saved = localStorage.getItem('volpsound_lang'); } catch (e) {}
    var pick = (saved && COMMON_TRANSLATIONS[saved]) ? saved : detectDeviceLanguage();
    // Localized pages (de/, fr/, sv/...) always keep their own language; only the en/es roots follow the device language.
    if (SITE_LANG !== 'en' && SITE_LANG !== 'es') return SITE_LANG;
    return (pick === 'en' || pick === 'es') ? SITE_LANG : pick;
  }

  function buildLink(key, el) {
    var url = VOLPSOUND_LINKS[key];
    if (!url) return '';
    if (TRACKED_KEYS.indexOf(key) !== -1) {
      var page = (document.body && document.body.getAttribute('data-page')) || 'page';
      var medium = (el && el.getAttribute('data-utm-content')) || 'link';
      url += (url.indexOf('?') === -1 ? '?' : '&') +
        'utm_source=utils&utm_medium=' + encodeURIComponent(medium) +
        '&utm_campaign=' + encodeURIComponent(page + '_' + SITE_LANG);
    }
    return url;
  }

  function ensureGumroadButtons() {
    document.querySelectorAll('a[data-i18n="eco.apple"]').forEach(function (apple) {
      var parent = apple.parentNode;
      if (!parent || parent.querySelector('[data-volpsound-link="gumroad"]')) return;
      var g = apple.cloneNode(true);
      g.setAttribute('data-volpsound-link', 'gumroad');
      g.setAttribute('data-i18n', 'eco.gumroad');
      g.setAttribute('target', '_blank');
      g.setAttribute('rel', 'noopener');
      g.textContent = 'Tienda Gumroad';
      apple.parentNode.insertBefore(g, apple.nextSibling);
    });
  }

  function applyLinks() {
    document.querySelectorAll('[data-volpsound-link]').forEach(function (a) {
      var key = a.getAttribute('data-volpsound-link');
      var url = buildLink(key, a);
      if (url) a.href = url;
    });
  }

  function applyLanguage(langCode) {
    var code = COMMON_TRANSLATIONS[langCode] ? langCode : 'es';
    var dict = COMMON_TRANSLATIONS[code];
    var esDict = COMMON_TRANSLATIONS[SITE_LANG] || COMMON_TRANSLATIONS.es;

    // Keep the page's real language/direction for crawlers and screen readers; only the UI chrome is translated.
    if (code === SITE_LANG) {
      document.documentElement.lang = code;
      document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      } else if (esDict[key] !== undefined) {
        el.textContent = esDict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.placeholder = dict[key];
      } else if (esDict[key] !== undefined) {
        el.placeholder = esDict[key];
      }
    });

    var selectEl = document.getElementById('volp-lang-select');
    if (selectEl && selectEl.value !== code) {
      selectEl.value = code;
    }

    try {
      localStorage.setItem('volpsound_lang', code);
    } catch (e) {}

    window.dispatchEvent(new CustomEvent('volpsound:langchange', { detail: { lang: code } }));
  }

  var NAV_ICONS = { sale: '🏷️', whatsapp: '💬', change: '💵', grades: '📝', study: '📚', checklist: '✅', hub: '🏠', hourly: '💼', installments: '🏦', quote: '🧾', hooks: '🪝', covers: '🖼️', social: '💬', habits: '📈', tones: '🎚️', focus: '⏱️', json: '{ }', csv: '📋' };

  function injectSuiteBar() {
    if (document.getElementById('volp-suite-bar')) return;

    var currentPage = document.body.getAttribute('data-page') || '';
    var currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    var style = document.createElement('style');
    style.textContent =
      '#volp-suite-bar{position:sticky;top:0;z-index:60;background:#111520;border-bottom:1px solid rgba(129,140,248,0.25);font-size:0.82rem;color:#e2e8f0;}' +
      '#volp-suite-bar .volp-bar-inner{display:flex;align-items:center;gap:0.5rem;padding:0.5rem 0.8rem;max-width:1200px;margin:0 auto;}' +
      '#volp-suite-bar a.volp-home{color:#fff;text-decoration:none;font-weight:800;font-size:1rem;white-space:nowrap;padding:0.35rem 0.4rem;border-radius:8px;}' +
      '#volp-suite-bar .volp-menu-btn{display:inline-flex;align-items:center;gap:0.4rem;background:#1b2133;color:#f1f5f9;border:1px solid #334155;border-radius:8px;padding:0.4rem 0.7rem;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap;}' +
      '#volp-suite-bar .volp-menu-btn[aria-expanded="true"]{background:#6366f1;border-color:#6366f1;}' +
      '#volp-suite-bar .volp-right{margin-left:auto;display:flex;align-items:center;gap:0.5rem;min-width:0;}' +
      '#volp-suite-bar a.volp-store-btn{display:inline-flex;align-items:center;gap:0.35rem;background:#ff90e8;color:#111;text-decoration:none;font-weight:800;padding:0.4rem 0.7rem;border-radius:8px;white-space:nowrap;}' +
      '#volp-suite-bar a.volp-store-btn:hover{background:#ffb3f0;}' +
      '#volp-suite-bar .volp-lang-wrap{display:flex;align-items:center;gap:0.35rem;}' +
      '#volp-suite-bar select#volp-lang-select{background:#181d2b;color:#f1f5f9;border:1px solid #334155;border-radius:8px;padding:0.38rem 0.45rem;font-size:0.8rem;font-weight:600;cursor:pointer;max-width:112px;}' +
      '#volp-suite-bar .volp-menu-panel{position:absolute;left:0;right:0;top:100%;background:#111520;border-bottom:1px solid rgba(129,140,248,0.25);box-shadow:0 18px 32px rgba(0,0,0,0.5);max-height:calc(100vh - 56px);max-height:calc(100dvh - 56px);overflow-y:auto;padding:0.7rem 0.8rem 1rem;}' +
      '#volp-suite-bar .volp-menu-panel[hidden]{display:none;}' +
      '#volp-suite-bar .volp-menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:0.4rem;max-width:1200px;margin:0 auto;}' +
      '#volp-suite-bar .volp-nav-link,#volp-suite-bar .volp-panel-store{display:flex;align-items:center;gap:0.55rem;min-height:44px;padding:0.55rem 0.75rem;border-radius:10px;background:#181d2b;color:#e2e8f0;text-decoration:none;font-weight:600;}' +
      '#volp-suite-bar .volp-nav-link:hover{background:rgba(99,102,241,0.25);color:#fff;}' +
      '#volp-suite-bar .volp-nav-link.active{background:#6366f1;color:#fff;}' +
      '#volp-suite-bar .volp-menu-group{grid-column:1/-1;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.07em;color:#94a3b8;font-weight:800;margin:0.55rem 0.2rem 0;}' +
      '#volp-suite-bar .volp-panel-store{background:#ff90e8;color:#111;font-weight:800;grid-column:1/-1;justify-content:center;margin-top:0.3rem;}' +
      '@media(max-width:560px){#volp-suite-bar .volp-lang-wrap label{display:none;}#volp-suite-bar .volp-store-text{display:none;}#volp-suite-bar a.volp-store-btn{padding:0.4rem 0.55rem;}#volp-suite-bar .volp-menu-grid{grid-template-columns:1fr 1fr;}}' +
      '@media(max-width:420px){#volp-suite-bar .volp-home-text{display:none;}#volp-suite-bar .volp-bar-inner{padding:0.45rem 0.55rem;gap:0.4rem;}#volp-suite-bar select#volp-lang-select{max-width:96px;}}' +
      '@media print{#volp-suite-bar{display:none !important;}}';
    document.head.appendChild(style);

    var bar = document.createElement('div');
    bar.id = 'volp-suite-bar';

    var inner = document.createElement('div');
    inner.className = 'volp-bar-inner';

    var home = document.createElement('a');
    home.className = 'volp-home';
    home.href = 'index.html';
    home.setAttribute('aria-label', 'VolpSound Tools');
    home.innerHTML = '🎧<span class="volp-home-text"> VolpSound</span>';

    var menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'volp-menu-btn';
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-controls', 'volp-menu-panel');
    menuBtn.innerHTML = '<span aria-hidden="true">☰</span><span data-i18n="nav.tools">Herramientas</span><span aria-hidden="true">▾</span>';

    var panel = document.createElement('nav');
    panel.id = 'volp-menu-panel';
    panel.className = 'volp-menu-panel';
    panel.setAttribute('aria-label', 'Herramientas VolpSound');
    panel.hidden = true;

    var grid = document.createElement('div');
    grid.className = 'volp-menu-grid';

    var lastGroup = '';
    var GROUP_FALLBACK = { work: 'Freelancers y creadores', shop: 'Comercios', study: 'Estudiantes', utils: 'Utilidades y audio' };
    TOOL_NAV_ITEMS.forEach(function (item) {
      if (item.group && item.group !== lastGroup) {
        var gh = document.createElement('div');
        gh.className = 'volp-menu-group';
        gh.setAttribute('data-i18n', 'nav.g.' + item.group);
        gh.textContent = GROUP_FALLBACK[item.group];
        grid.appendChild(gh);
        lastGroup = item.group;
      }
      var a = document.createElement('a');
      a.href = SITE_LANG === 'en' ? enFile(item.href) : item.href;
      a.className = 'volp-nav-link';
      var ico = document.createElement('span');
      ico.setAttribute('aria-hidden', 'true');
      ico.textContent = NAV_ICONS[item.id] || '•';
      var label = document.createElement('span');
      label.setAttribute('data-i18n', item.i18n);
      label.textContent = item.fallback;
      a.appendChild(ico);
      a.appendChild(label);
      if (currentPage === item.id || currentFile === a.getAttribute('href').toLowerCase()) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
      grid.appendChild(a);
    });

    var panelStore = document.createElement('a');
    panelStore.className = 'volp-panel-store';
    panelStore.setAttribute('data-volpsound-link', 'gumroad');
    panelStore.setAttribute('data-utm-content', 'menu');
    panelStore.href = VOLPSOUND_LINKS.gumroad;
    panelStore.target = '_blank';
    panelStore.rel = 'noopener';
    panelStore.innerHTML = '<span aria-hidden="true">🛍️</span><span data-i18n="eco.gumroad">Tienda Gumroad</span>';
    grid.appendChild(panelStore);
    panel.appendChild(grid);

    var langWrap = document.createElement('div');
    langWrap.className = 'volp-lang-wrap';

    var langLabel = document.createElement('label');
    langLabel.htmlFor = 'volp-lang-select';
    langLabel.setAttribute('data-i18n', 'lang.label');
    langLabel.textContent = 'Idioma';

    var langSelect = document.createElement('select');
    langSelect.id = 'volp-lang-select';
    langSelect.setAttribute('aria-label', 'Language / Idioma');

    SUPPORTED_LANGS.forEach(function (l) {
      var opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = l.label;
      langSelect.appendChild(opt);
    });

    langSelect.addEventListener('change', function () {
      var v = langSelect.value;
      try { localStorage.setItem('volpsound_lang', v); } catch (e) {}
      var alt = document.querySelector('link[rel="alternate"][hreflang="' + v + '"]');
      if (alt && alt.href && alt.href.split('#')[0] !== location.href.split('#')[0].split('?')[0]) {
        location.href = alt.href;
        return;
      }
      var isHome = pageFile() === 'index.html';
      if (v === 'es' && SITE_LANG === 'en') {
        location.href = 'es/' + (isHome ? '' : esFile(pageFile()));
        return;
      }
      if (v === 'en' && SITE_LANG === 'es') {
        location.href = '../' + (isHome ? '' : enFile(pageFile()));
        return;
      }
      applyLanguage(v);
    });

    langWrap.appendChild(langLabel);
    langWrap.appendChild(langSelect);

    var store = document.createElement('a');
    store.className = 'volp-store-btn';
    store.setAttribute('data-volpsound-link', 'sampler');
    store.setAttribute('data-utm-content', 'header');
    store.setAttribute('aria-label', 'Gumroad');
    store.href = VOLPSOUND_LINKS.sampler;
    store.target = '_blank';
    store.rel = 'noopener';
    store.innerHTML = '<span aria-hidden="true">🎁</span><span class="volp-store-text" data-i18n="eco.sample">Pack de muestra WAV gratis</span>';

    var right = document.createElement('div');
    right.className = 'volp-right';
    right.appendChild(store);
    right.appendChild(langWrap);

    inner.appendChild(home);
    inner.appendChild(menuBtn);
    inner.appendChild(right);
    bar.appendChild(inner);
    bar.appendChild(panel);

    function setOpen(open) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
    }
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', function (e) {
      if (!bar.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        menuBtn.focus();
      }
    });

    document.body.insertBefore(bar, document.body.firstChild);
  }

  function enrichFootersAndCards() {
    document.querySelectorAll('footer').forEach(function (footer) {
      if (footer.querySelector('.volp-ecosystem-footer-links')) return;
      if (footer.querySelector('[data-volpsound-link="apple"]')) return;
      var nav = document.createElement('nav');
      nav.className = 'volp-ecosystem-footer-links';
      nav.setAttribute('aria-label', 'Enlaces oficiales VolpSound');
      nav.style.cssText = 'display:flex;justify-content:center;flex-wrap:wrap;gap:0.95rem;margin-top:0.65rem;font-size:0.82rem;';
      nav.innerHTML =
        '<a data-volpsound-link="web" href="https://volpcsinfo.github.io/VolpSoundM/" target="_blank" rel="noopener" data-i18n="eco.web">Web VolpSound</a>' +
        '<a data-volpsound-link="youtube" href="https://youtube.com/@volpsound?sub_confirmation=1" target="_blank" rel="noopener" data-i18n="eco.youtube">YouTube</a>' +
        '<a data-volpsound-link="android" href="https://play.google.com/store/apps/details?id=com.volpcs.volptasksapp" target="_blank" rel="noopener" data-i18n="eco.android">App Android</a>' +
        '<a data-volpsound-link="apple" href="https://music.apple.com/artist/volpsound/1885946987" target="_blank" rel="noopener" data-i18n="eco.apple">Apple Music</a>' +
        '<a data-volpsound-link="sampler" data-utm-content="footer" href="https://volpsound.gumroad.com/l/free-sampler" target="_blank" rel="noopener" data-i18n="eco.sample">Pack de muestra WAV gratis</a>' +
        '<a data-volpsound-link="gumroad" data-utm-content="footer" href="https://volpsound.gumroad.com/" target="_blank" rel="noopener" data-i18n="eco.gumroad">Tienda Gumroad</a>';
      footer.appendChild(nav);
    });
  }

  window.VolpSuite = {
    links: VOLPSOUND_LINKS,
    languages: SUPPORTED_LANGS,
    setLanguage: applyLanguage,
    getLanguage: function () { return document.documentElement.lang || 'es'; }
  };

  function ensureCanonical() {
    if (document.querySelector('link[rel="canonical"]')) return;
    if (!/^https?:$/.test(location.protocol)) return;
    var url = location.origin + location.pathname.replace(/index\.html$/, '');
    var link = document.createElement('link');
    link.rel = 'canonical';
    link.href = url;
    document.head.appendChild(link);
    if (!document.querySelector('meta[property="og:url"]')) {
      var og = document.createElement('meta');
      og.setAttribute('property', 'og:url');
      og.content = url;
      document.head.appendChild(og);
    }
  }

  ensureCanonical();
  injectSuiteBar();
  enrichFootersAndCards();
  ensureGumroadButtons();
  applyLinks();
  applyLanguage(getSavedOrDetectedLanguage());
})();


// VolpSound Smart CTA routing.
// Android -> Google Play (with UTM referrer). iOS / desktop keep the static Gumroad + Apple Music buttons.
// Only elements marked data-smart-cta are touched (tone generator and focus timer bridges): no floating bar,
// so creator and calculator tools are never interrupted. Labels are localized for all 16 site languages.
(function initSmartCTARouting() {
  var LBL = {"en": ["Get on Google Play", "Offline Pack (Gumroad)"], "es": ["Descargar en Google Play", "Pack Offline (Gumroad)"], "de": ["Bei Google Play laden", "Offline-Pack (Gumroad)"], "fr": ["Télécharger sur Google Play", "Pack hors ligne (Gumroad)"], "it": ["Scarica su Google Play", "Pack offline (Gumroad)"], "pt": ["Baixar no Google Play", "Pacote offline (Gumroad)"], "nl": ["Downloaden op Google Play", "Offline pakket (Gumroad)"], "tr": ["Google Play’den indir", "Çevrimdışı paket (Gumroad)"], "ru": ["Скачать в Google Play", "Офлайн-пакет (Gumroad)"], "ko": ["Google Play에서 받기", "오프라인 팩 (Gumroad)"], "ja": ["Google Playで入手", "オフラインパック (Gumroad)"], "el": ["Λήψη στο Google Play", "Πακέτο Offline (Gumroad)"], "ar": ["احصل عليه من Google Play", "حزمة أوفلاين (Gumroad)"], "zh": ["在 Google Play 下载", "离线包 (Gumroad)"], "hi": ["Google Play पर पाएं", "ऑफ़लाइन पैक (Gumroad)"], "sv": ["Hämta på Google Play", "Offlinepaket (Gumroad)"]};
  var ua = (navigator.userAgent || navigator.vendor || window.opera || "").toLowerCase();
  var isAndroid = /android/i.test(ua);
  var isIOS = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var root = document.documentElement;
  var lang = (root.getAttribute("data-site-lang") || root.getAttribute("lang") || "en").slice(0, 2).toLowerCase();
  var L = LBL[lang] || LBL.en;

  var playBase = "https://play.google.com/store/apps/details?id=com.volpcs.volptasksapp";
  var page = (document.body && document.body.getAttribute("data-page")) || "page";
  var referrer = encodeURIComponent("utm_source=utils&utm_medium=web&utm_campaign=smart_cta_" + page + "_" + lang);
  var playUrl = playBase + "&referrer=" + referrer;
  var gumroadUrl = "https://volpsound.gumroad.com/?utm_source=utils&utm_medium=web&utm_campaign=smart_cta_" + page + "_" + lang;
  var appleUrl = "https://music.apple.com/artist/volpsound/1885946987";
  var youtubeUrl = "https://youtube.com/@volpsound?sub_confirmation=1";

  window.VOLPSOUND_SMART_CTA = {
    device: isAndroid ? "android" : (isIOS ? "ios" : "desktop"),
    primaryUrl: isAndroid ? playUrl : gumroadUrl,
    secondaryUrl: isAndroid ? gumroadUrl : appleUrl,
    youtubeUrl: youtubeUrl, playUrl: playUrl, gumroadUrl: gumroadUrl, appleUrl: appleUrl
  };

  function applyToDOM() {
    // Tag every Play link with the UTM referrer so installs can be attributed.
    document.querySelectorAll('a[href*="play.google.com/store/apps/details?id=com.volpcs.volptasksapp"]').forEach(function (a) {
      if (a.href.indexOf("referrer=") === -1) a.href = playUrl;
    });
    if (isIOS) { // the app is Android-only: Apple Music first, Gumroad second (swaps the localized static labels)
      var p = document.querySelector("[data-smart-cta='primary']");
      var q = document.querySelector("[data-smart-cta='secondary']");
      if (p && q) {
        var gumroadText = p.textContent;
        p.textContent = q.textContent;
        p.setAttribute("href", appleUrl);
        q.textContent = gumroadText;
        q.setAttribute("href", gumroadUrl);
      }
      return;
    }
    if (!isAndroid) return; // static markup already holds the right desktop buttons
    document.querySelectorAll("[data-smart-cta='primary']").forEach(function (el) {
      el.setAttribute("href", playUrl);
      el.textContent = L[0];
    });
    document.querySelectorAll("[data-smart-cta='secondary']").forEach(function (el) {
      el.setAttribute("href", gumroadUrl);
      el.textContent = L[1];
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyToDOM);
  } else {
    applyToDOM();
  }
})();
