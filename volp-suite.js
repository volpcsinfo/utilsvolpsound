(function () {
  'use strict';

  var VOLPSOUND_LINKS = {
    web: 'https://volpcsinfo.github.io/VolpSoundM/',
    youtube: 'https://youtube.com/@volpsound?sub_confirmation=1',
    android: 'https://play.google.com/store/apps/details?id=com.volpcs.volptasksapp',
    apple: 'https://music.apple.com/es/artist/volpsound/1885946987',
    gumroad: 'https://volpsound.gumroad.com/'
  };

  var SUPPORTED_LANGS = [
    { code: 'es', label: 'Español', native: 'Español' },
    { code: 'en', label: 'English', native: 'English' },
    { code: 'de', label: 'Deutsch', native: 'Deutsch' },
    { code: 'fr', label: 'Français', native: 'Français' },
    { code: 'it', label: 'Italiano', native: 'Italiano' },
    { code: 'pt', label: 'Português', native: 'Português' },
    { code: 'nl', label: 'Nederlands', native: 'Nederlands' },
    { code: 'tr', label: 'Türkçe', native: 'Türkçe' },
    { code: 'ru', label: 'Русский', native: 'Русский' },
    { code: 'ko', label: '한국어', native: '한국어' },
    { code: 'ja', label: '日本語', native: '日本語' },
    { code: 'pl', label: 'Polski', native: 'Polski' },
    { code: 'nl-BE', label: 'België (NL)', native: 'België' },
    { code: 'el', label: 'Ελληνικά', native: 'Ελληνικά' },
    { code: 'de-CH', label: 'Schweiz (DE)', native: 'Schweiz' },
    { code: 'ar', label: 'العربية', native: 'العربية' }
  ];

  var TOOL_NAV_ITEMS = [
    { href: 'index.html', id: 'hub', i18n: 'nav.hub', fallback: 'Inicio' },
    { href: 'calculadora-precio-hora.html', id: 'hourly', i18n: 'nav.hourly', fallback: 'Precio / Hora' },
    { href: 'calculadora-cuotas.html', id: 'installments', i18n: 'nav.installments', fallback: 'Cuotas' },
    { href: 'cotizador-recibo.html', id: 'quote', i18n: 'nav.quote', fallback: 'Cotización / PDF' },
    { href: 'generador-hooks-guion.html', id: 'hooks', i18n: 'nav.hooks', fallback: 'Hooks & Guion' },
    { href: 'generador-portadas.html', id: 'covers', i18n: 'nav.covers', fallback: 'Portadas PNG' },
    { href: 'contador-formateador-redes.html', id: 'social', i18n: 'nav.social', fallback: 'Texto Redes' },
    { href: 'calculadora-habitos.html', id: 'habits', i18n: 'nav.habits', fallback: 'Hábitos' },
    { href: 'generador-tonos.html', id: 'tones', i18n: 'nav.tones', fallback: 'Tonos Hz' },
    { href: 'temporizador-enfoque.html', id: 'focus', i18n: 'nav.focus', fallback: 'Enfoque' },
    { href: 'formateador-json-utm.html', id: 'json', i18n: 'nav.json', fallback: 'JSON / UTM' },
    { href: 'limpiador-listas-csv.html', id: 'csv', i18n: 'nav.csv', fallback: 'Listas / CSV' }
  ];

  var COMMON_TRANSLATIONS = {
    es: {
      'lang.label': 'Idioma',
      'nav.hub': 'Inicio',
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
      'eco.title': '🎧 Ecosistema VolpSound y App Android',
      'eco.desc': 'Explora paisajes sonoros, escucha en Apple Music, suscríbete en YouTube o lleva VolpTasks en tu dispositivo Android.',
      'eco.web': 'Web VolpSound',
      'eco.youtube': 'YouTube',
      'eco.android': 'App Android',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Tienda Gumroad',
      'footer.createdBy': 'Una herramienta gratuita creada por',
      'common.open': 'Abrir herramienta →',
      'hub.badge': 'Suite Gratuita • Ecosistema VolpSound',
      'hub.title': 'Todas las Herramientas en un Solo Lugar',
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
      'tool.json.title': 'Formateador y Validador JSON / Texto / UTM',
      'tool.json.desc': 'Embellece o comprime JSON, limpia texto y genera enlaces con parámetros UTM sin errores.',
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
      'eco.title': '🎧 VolpSound Ecosystem & Android App',
      'eco.desc': 'Explore soundscapes, listen on Apple Music, subscribe on YouTube, or get VolpTasks on Android.',
      'eco.web': 'VolpSound Web',
      'eco.youtube': 'YouTube',
      'eco.android': 'Android App',
      'eco.apple': 'Apple Music',
      'eco.gumroad': 'Gumroad Store',
      'footer.createdBy': 'Free tool created by',
      'common.open': 'Open tool →',
      'hub.badge': 'Free Suite • VolpSound Ecosystem',
      'hub.title': 'All Tools in One Place',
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
      'eco.desc': 'Entdecke Klangwelten, höre auf Apple Music, abonniere auf YouTube oder lade VolpTasks für Android.',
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
      'eco.desc': 'Explorez les paysages sonores, écoutez sur Apple Music, suivez sur YouTube ou installez VolpTasks sur Android.',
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
      'eco.desc': 'Scopri paesaggi sonori, ascolta su Apple Music, iscriviti su YouTube o scarica VolpTasks per Android.',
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
      'eco.desc': 'Explore paisagens sonoras, ouça no Apple Music, inscreva-se no YouTube ou baixe o VolpTasks no Android.',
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
      'eco.desc': 'Ontdek klanklandschappen, luister op Apple Music, abonneer op YouTube of download VolpTasks voor Android.',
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
      'eco.desc': 'Ses manzaralarını keşfet, Apple Music’te dinle, YouTube’a abone ol veya Android’de VolpTasks’ı kullan.',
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
      'eco.desc': 'Слушайте звуковые среды, заходите в Apple Music, подписывайтесь на YouTube или скачайте VolpTasks для Android.',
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
      'eco.desc': '사운드스케이프를 탐색하고 Apple Music에서 듣거나 YouTube 구독 및 Android용 VolpTasks를 확인하세요.',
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
      'eco.desc': 'サウンドスケープの探索、Apple Musicでの再生、YouTube登録、Android向けVolpTasksをご確認ください。',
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
      'eco.desc': 'Odkrywaj pejzaże dźwiękowe, słuchaj w Apple Music, subskrybuj YouTube lub pobierz VolpTasks na Androida.',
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
      'eco.desc': 'Ontdek klanklandschappen, luister op Apple Music, abonneer op YouTube of haal VolpTasks voor Android.',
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
      'eco.desc': 'Εξερευνήστε ηχητικά τοπία, ακούστε στο Apple Music, εγγραφείτε στο YouTube ή κατεβάστε το VolpTasks για Android.',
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
      'eco.desc': 'Entdecke Klangwelten, höre auf Apple Music, abonniere auf YouTube oder lade VolpTasks für Android.',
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
      'eco.desc': 'استكشف المقاطع الصوتية، استمع على Apple Music، اشترك في يوتيوب أو احصل على VolpTasks لأندرويد.',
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

      if (lower === 'nl-be' || lower === 'wa-be') return 'nl-BE';
      if (lower === 'de-ch' || lower === 'fr-ch' || lower === 'it-ch' || lower === 'rm-ch') return 'de-CH';

      var base = lower.split('-')[0];
      var match = SUPPORTED_LANGS.find(function (l) {
        return l.code.toLowerCase() === base;
      });
      if (match) return match.code;
    }
    return 'es';
  }

  function getSavedOrDetectedLanguage() {
    try {
      var saved = localStorage.getItem('volpsound_lang');
      if (saved && COMMON_TRANSLATIONS[saved]) return saved;
    } catch (e) {}
    return detectDeviceLanguage();
  }

  function buildLink(key) {
    var url = VOLPSOUND_LINKS[key];
    if (!url) return '';
    if (key === 'gumroad' || key === 'web') {
      var page = (document.body && document.body.getAttribute('data-page')) || 'page';
      url += (url.indexOf('?') === -1 ? '?' : '&') +
        'utm_source=volpsound-tools&utm_medium=referral&utm_campaign=' + encodeURIComponent(page);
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
      var url = buildLink(key);
      if (url) a.href = url;
    });
  }

  function applyLanguage(langCode) {
    var code = COMMON_TRANSLATIONS[langCode] ? langCode : 'es';
    var dict = COMMON_TRANSLATIONS[code];
    var esDict = COMMON_TRANSLATIONS.es;

    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';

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

  function injectSuiteBar() {
    if (document.getElementById('volp-suite-bar')) return;

    var currentPage = document.body.getAttribute('data-page') || '';
    var currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    var style = document.createElement('style');
    style.textContent =
      '#volp-suite-bar{position:sticky;top:0;z-index:60;background:#111520;border-bottom:1px solid rgba(129,140,248,0.25);padding:0.45rem 0.9rem;font-size:0.78rem;color:#e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:0.65rem;flex-wrap:wrap;}' +
      '#volp-suite-bar .volp-nav-list{display:flex;align-items:center;gap:0.35rem;overflow-x:auto;scrollbar-width:none;padding-bottom:2px;max-width:100%;}' +
      '#volp-suite-bar .volp-nav-list::-webkit-scrollbar{display:none;}' +
      '#volp-suite-bar .volp-nav-link{text-decoration:none;color:#cbd5e1;padding:0.28rem 0.6rem;border-radius:7px;font-weight:600;white-space:nowrap;transition:background 0.15s,color 0.15s;}' +
      '#volp-suite-bar .volp-nav-link:hover{background:rgba(99,102,241,0.18);color:#fff;}' +
      '#volp-suite-bar .volp-nav-link.active{background:#6366f1;color:#fff;}' +
      '#volp-suite-bar .volp-lang-wrap{display:flex;align-items:center;gap:0.35rem;flex-shrink:0;}' +
      '#volp-suite-bar select#volp-lang-select{background:#181d2b;color:#f1f5f9;border:1px solid #334155;border-radius:7px;padding:0.25rem 0.5rem;font-size:0.78rem;font-weight:600;cursor:pointer;}' +
      '#volp-suite-bar .volp-right{display:flex;align-items:center;gap:0.5rem;flex-shrink:0;}' +
      '#volp-suite-bar a.volp-store-btn{background:#ff90e8;color:#111;text-decoration:none;font-weight:800;padding:0.3rem 0.65rem;border-radius:7px;white-space:nowrap;}' +
      '#volp-suite-bar a.volp-store-btn:hover{background:#ffb3f0;}' +
      '@media print{#volp-suite-bar{display:none !important;}}';
    document.head.appendChild(style);

    var bar = document.createElement('div');
    bar.id = 'volp-suite-bar';

    var navList = document.createElement('nav');
    navList.className = 'volp-nav-list';
    navList.setAttribute('aria-label', 'Herramientas VolpSound');

    TOOL_NAV_ITEMS.forEach(function (item) {
      var a = document.createElement('a');
      a.href = item.href;
      a.className = 'volp-nav-link';
      a.setAttribute('data-i18n', item.i18n);
      a.textContent = item.fallback;
      if (currentPage === item.id || currentFile === item.href.toLowerCase()) {
        a.classList.add('active');
      }
      navList.appendChild(a);
    });

    var langWrap = document.createElement('div');
    langWrap.className = 'volp-lang-wrap';

    var langLabel = document.createElement('label');
    langLabel.htmlFor = 'volp-lang-select';
    langLabel.setAttribute('data-i18n', 'lang.label');
    langLabel.textContent = 'Idioma';

    var langSelect = document.createElement('select');
    langSelect.id = 'volp-lang-select';
    langSelect.setAttribute('aria-label', 'Seleccionar idioma');

    SUPPORTED_LANGS.forEach(function (l) {
      var opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = l.label;
      langSelect.appendChild(opt);
    });

    langSelect.addEventListener('change', function () {
      applyLanguage(langSelect.value);
    });

    langWrap.appendChild(langLabel);
    langWrap.appendChild(langSelect);

    var store = document.createElement('a');
    store.className = 'volp-store-btn';
    store.setAttribute('data-volpsound-link', 'gumroad');
    store.setAttribute('data-i18n', 'eco.gumroad');
    store.href = VOLPSOUND_LINKS.gumroad;
    store.target = '_blank';
    store.rel = 'noopener';
    store.textContent = '🛍️ Tienda Gumroad';

    var right = document.createElement('div');
    right.className = 'volp-right';
    right.appendChild(store);
    right.appendChild(langWrap);

    bar.appendChild(navList);
    bar.appendChild(right);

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
        '<a data-volpsound-link="apple" href="https://music.apple.com/es/artist/volpsound/1885946987" target="_blank" rel="noopener" data-i18n="eco.apple">Apple Music</a>';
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
