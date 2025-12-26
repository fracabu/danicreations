// i18n translations for DaniCreations

export const languages = {
  it: 'Italiano',
  en: 'English',
} as const;

export const defaultLang = 'it';

export type Lang = keyof typeof languages;

export const translations = {
  it: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'Chi Sono',
    'nav.collection': 'Collezione',
    'nav.custom': 'Custom',
    'nav.contact': 'Contatti',

    // Common
    'common.unique_piece': 'Pezzo Unico',
    'common.read_more': 'Scopri di più',
    'common.contact_me': 'Contattami',
    'common.request_info': 'Richiedi Info',
    'common.send': 'Invia',
    'common.back': 'Indietro',
    'common.roma': 'Roma, Italia',

    // Hero
    'hero.subtitle': '// Artigiano',
    'hero.title_1': 'Anelli Che',
    'hero.title_2': 'Nessun Altro',
    'hero.title_3': 'Possiederà Mai',
    'hero.description': 'Forgio pezzi unici da materiali recuperati. Ogni anello è una singolarità – zero repliche, zero compromessi.',
    'hero.cta_primary': 'Esplora la Collezione',
    'hero.cta_secondary': 'Il Mio Processo',
    'hero.scroll': 'Scopri',

    // Materials
    'materials.subtitle': '// Materiali',
    'materials.title': 'Materia Prima',
    'materials.description': 'Recupero e trasformo. Ogni materiale ha una storia prima di diventare un anello.',
    'materials.metal': 'Metallo',
    'materials.metal_desc': 'Leghe recuperate, acciaio, ottone. Resistenza industriale.',
    'materials.resin': 'Resina',
    'materials.resin_desc': 'Epossidica cristallina con pigmenti. Profondità infinita.',
    'materials.organic': 'Organico',
    'materials.organic_desc': 'Legno, osso, fibre naturali. Texture uniche.',
    'materials.pigments': 'Pigmenti',
    'materials.pigments_desc': 'Colori che non sbiadiscono. Neon, metallici, cangianti.',

    // Process
    'process.subtitle': '// Processo',
    'process.title': 'Come Nasce Un Anello',
    'process.step1_title': 'Raccolta',
    'process.step1_desc': 'Recupero materiali da fonti sostenibili. Ogni pezzo ha una provenienza.',
    'process.step2_title': 'Design',
    'process.step2_desc': 'Schizzo, prototipo, test. Il concept prende forma sulla carta.',
    'process.step3_title': 'Forgiatura',
    'process.step3_desc': 'Lavoro manuale con strumenti artigianali. Nessun stampo industriale.',
    'process.step4_title': 'Finish',
    'process.step4_desc': 'Lucidatura, trattamento, controllo qualità. Solo il meglio passa.',

    // About Preview
    'about.subtitle': '// About',
    'about.title': 'L\'Artigiano',
    'about.description': 'Sono Daniele, creo anelli nel mio laboratorio romano. Ogni pezzo nasce da materiali che altri scartano – li trasformo in qualcosa che dura.',
    'about.quote': '"Non vendo anelli. Creo pezzi unici che raccontano storie."',
    'about.cta': 'La Mia Storia',
    'about.stats.pieces': 'Pezzi Creati',
    'about.stats.materials': 'Materiali Diversi',
    'about.stats.years': 'Anni di Pratica',

    // Contact CTA
    'contact.subtitle': '// Contatto',
    'contact.title_1': 'Hai Un\'Idea',
    'contact.title_2': 'Grezza?',
    'contact.description': 'Creo anelli personalizzati su richiesta. Raccontami cosa hai in mente e insieme lo forgieremo.',
    'contact.unique': 'Ogni creazione è un pezzo unico.',
    'contact.email': 'email:',

    // Footer
    'footer.description': 'Gioielli artigianali unici forgiati a mano a Roma. Ogni pezzo racconta una storia irripetibile.',
    'footer.navigation': 'Navigazione',
    'footer.legal': 'Legale',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Termini e Condizioni',
    'footer.follow': 'Seguimi',
    'footer.rights': 'Tutti i diritti riservati.',
    'footer.handmade': 'Fatto a mano a',

    // Collection page
    'collection.subtitle': '// Collezione',
    'collection.title': 'Pezzi Unici',
    'collection.description': 'Ogni anello è una singolarità. Quando è venduto, non esisterà mai più.',
    'collection.filter.all': 'Tutti',
    'collection.view_details': 'Dettagli',

    // Chi Sono page
    'chisono.subtitle': '// Chi Sono',
    'chisono.title_1': 'Daniele Pellegri',
    'chisono.title_2': 'Artigiano',
    'chisono.intro': 'Creo anelli che nessun altro possiederà mai. Ogni pezzo è un atto di trasformazione – prendo ciò che altri scartano e lo rendo desiderabile.',
    'chisono.philosophy_subtitle': '// Filosofia',
    'chisono.philosophy_title': 'Zero Repliche',
    'chisono.philosophy_text': 'Non uso stampi. Non produco in serie. Ogni anello nasce unico e muore unico. Quando qualcuno lo acquista, quel pezzo esce dal mondo per sempre – nessun\'altra mano lo indosserà mai nella stessa forma.',

    // Personalizzazioni page
    'custom.subtitle': '// Custom',
    'custom.title_1': 'Forgia Il Tuo',
    'custom.title_2': 'Pezzo Unico',
    'custom.description': 'Hai un\'idea? Insieme la trasformiamo in un anello che nessun altro avrà mai.',
    'custom.tell_me': 'Raccontami cosa hai in mente.',
    'custom.process_subtitle': '// Processo',
    'custom.process_title': 'Come Funziona',
    'custom.step1': 'Raccontami',
    'custom.step1_desc': 'Descrivi la tua idea: materiali, colori, stile. Non servono dettagli tecnici, basta l\'ispirazione.',
    'custom.step2': 'Preventivo',
    'custom.step2_desc': 'Ti invio un preventivo personalizzato con tempi e costi. Nessun impegno fino alla conferma.',
    'custom.step3': 'Forgiatura',
    'custom.step3_desc': 'Inizio a lavorare. Ti tengo aggiornato con foto del processo. Il tuo anello prende forma.',
    'custom.step4': 'Consegna',
    'custom.step4_desc': 'Confezionamento curato e spedizione tracciata. Il pezzo unico arriva nelle tue mani.',
    'custom.form_subtitle': '// Richiesta',
    'custom.form_title': 'Inizia Ora',
    'custom.form_description': 'Compila il form con la tua idea. Ti rispondo entro 24-48 ore.',
    'custom.form.name': 'Nome',
    'custom.form.email': 'Email',
    'custom.form.phone': 'WhatsApp',
    'custom.form.type': 'Tipologia',
    'custom.form.size': 'Misura',
    'custom.form.colors': 'Colori Preferiti',
    'custom.form.budget': 'Budget Indicativo',
    'custom.form.idea': 'La Tua Idea',
    'custom.form.privacy': 'Accetto la',
    'custom.form.submit': 'Invia Richiesta',
    'custom.alternative': 'Preferisci contattarmi direttamente?',

    // Contatti page
    'contatti.subtitle': '// Contatti',
    'contatti.title_1': 'Parliamo',
    'contatti.title_2': 'Del Tuo Progetto',
    'contatti.description': 'Hai domande? Vuoi un pezzo personalizzato? Rispondi ai messaggi personalmente.',

    // Product page
    'product.materials': 'Materiali',
    'product.specs': 'Specifiche',
    'product.size': 'Misura',
    'product.width': 'Larghezza',
    'product.weight': 'Peso',
    'product.finish': 'Finitura',
    'product.care': 'Cura',
    'product.care_text': 'Evitare solventi chimici e temperature estreme. Pulire con panno morbido umido. Conservare in luogo asciutto.',
    'product.customize_similar': 'Personalizza Simile',
    'product.back_collection': 'Torna alla Collezione',
  },

  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.collection': 'Collection',
    'nav.custom': 'Custom',
    'nav.contact': 'Contact',

    // Common
    'common.unique_piece': 'Unique Piece',
    'common.read_more': 'Learn more',
    'common.contact_me': 'Contact me',
    'common.request_info': 'Request Info',
    'common.send': 'Send',
    'common.back': 'Back',
    'common.roma': 'Rome, Italy',

    // Hero
    'hero.subtitle': '// Artisan',
    'hero.title_1': 'Rings That',
    'hero.title_2': 'No One Else',
    'hero.title_3': 'Will Ever Own',
    'hero.description': 'I forge unique pieces from reclaimed materials. Each ring is a singularity – zero replicas, zero compromises.',
    'hero.cta_primary': 'Explore Collection',
    'hero.cta_secondary': 'My Process',
    'hero.scroll': 'Discover',

    // Materials
    'materials.subtitle': '// Materials',
    'materials.title': 'Raw Materials',
    'materials.description': 'I reclaim and transform. Every material has a story before becoming a ring.',
    'materials.metal': 'Metal',
    'materials.metal_desc': 'Reclaimed alloys, steel, brass. Industrial strength.',
    'materials.resin': 'Resin',
    'materials.resin_desc': 'Crystal epoxy with pigments. Infinite depth.',
    'materials.organic': 'Organic',
    'materials.organic_desc': 'Wood, bone, natural fibers. Unique textures.',
    'materials.pigments': 'Pigments',
    'materials.pigments_desc': 'Colors that never fade. Neon, metallic, iridescent.',

    // Process
    'process.subtitle': '// Process',
    'process.title': 'How A Ring Is Born',
    'process.step1_title': 'Gathering',
    'process.step1_desc': 'I source materials sustainably. Each piece has an origin.',
    'process.step2_title': 'Design',
    'process.step2_desc': 'Sketch, prototype, test. The concept takes shape on paper.',
    'process.step3_title': 'Forging',
    'process.step3_desc': 'Manual work with artisan tools. No industrial molds.',
    'process.step4_title': 'Finish',
    'process.step4_desc': 'Polishing, treatment, quality control. Only the best passes.',

    // About Preview
    'about.subtitle': '// About',
    'about.title': 'The Artisan',
    'about.description': 'I\'m Daniele, I create rings in my Roman workshop. Each piece is born from materials others discard – I transform them into something that lasts.',
    'about.quote': '"I don\'t sell rings. I create unique pieces that tell stories."',
    'about.cta': 'My Story',
    'about.stats.pieces': 'Pieces Created',
    'about.stats.materials': 'Different Materials',
    'about.stats.years': 'Years of Practice',

    // Contact CTA
    'contact.subtitle': '// Contact',
    'contact.title_1': 'Got A Raw',
    'contact.title_2': 'Idea?',
    'contact.description': 'I create custom rings on request. Tell me what you have in mind and we\'ll forge it together.',
    'contact.unique': 'Every creation is a unique piece.',
    'contact.email': 'email:',

    // Footer
    'footer.description': 'Unique handcrafted jewelry forged by hand in Rome. Each piece tells an unrepeatable story.',
    'footer.navigation': 'Navigation',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms & Conditions',
    'footer.follow': 'Follow Me',
    'footer.rights': 'All rights reserved.',
    'footer.handmade': 'Handmade in',

    // Collection page
    'collection.subtitle': '// Collection',
    'collection.title': 'Unique Pieces',
    'collection.description': 'Each ring is a singularity. Once sold, it will never exist again.',
    'collection.filter.all': 'All',
    'collection.view_details': 'Details',

    // Chi Sono page
    'chisono.subtitle': '// About Me',
    'chisono.title_1': 'Daniele Pellegri',
    'chisono.title_2': 'Artisan',
    'chisono.intro': 'I create rings that no one else will ever own. Each piece is an act of transformation – I take what others discard and make it desirable.',
    'chisono.philosophy_subtitle': '// Philosophy',
    'chisono.philosophy_title': 'Zero Replicas',
    'chisono.philosophy_text': 'I don\'t use molds. I don\'t mass produce. Every ring is born unique and dies unique. When someone buys it, that piece leaves the world forever – no other hand will ever wear it in the same form.',

    // Personalizzazioni page
    'custom.subtitle': '// Custom',
    'custom.title_1': 'Forge Your',
    'custom.title_2': 'Unique Piece',
    'custom.description': 'Got an idea? Together we\'ll transform it into a ring no one else will ever have.',
    'custom.tell_me': 'Tell me what you have in mind.',
    'custom.process_subtitle': '// Process',
    'custom.process_title': 'How It Works',
    'custom.step1': 'Tell Me',
    'custom.step1_desc': 'Describe your idea: materials, colors, style. No technical details needed, just inspiration.',
    'custom.step2': 'Quote',
    'custom.step2_desc': 'I\'ll send you a personalized quote with timing and costs. No commitment until confirmation.',
    'custom.step3': 'Forging',
    'custom.step3_desc': 'I start working. I\'ll keep you updated with photos of the process. Your ring takes shape.',
    'custom.step4': 'Delivery',
    'custom.step4_desc': 'Careful packaging and tracked shipping. The unique piece arrives in your hands.',
    'custom.form_subtitle': '// Request',
    'custom.form_title': 'Start Now',
    'custom.form_description': 'Fill out the form with your idea. I\'ll respond within 24-48 hours.',
    'custom.form.name': 'Name',
    'custom.form.email': 'Email',
    'custom.form.phone': 'WhatsApp',
    'custom.form.type': 'Type',
    'custom.form.size': 'Size',
    'custom.form.colors': 'Preferred Colors',
    'custom.form.budget': 'Indicative Budget',
    'custom.form.idea': 'Your Idea',
    'custom.form.privacy': 'I accept the',
    'custom.form.submit': 'Send Request',
    'custom.alternative': 'Prefer to contact me directly?',

    // Contatti page
    'contatti.subtitle': '// Contact',
    'contatti.title_1': 'Let\'s Talk',
    'contatti.title_2': 'About Your Project',
    'contatti.description': 'Got questions? Want a custom piece? I answer messages personally.',

    // Product page
    'product.materials': 'Materials',
    'product.specs': 'Specifications',
    'product.size': 'Size',
    'product.width': 'Width',
    'product.weight': 'Weight',
    'product.finish': 'Finish',
    'product.care': 'Care',
    'product.care_text': 'Avoid chemical solvents and extreme temperatures. Clean with a soft damp cloth. Store in a dry place.',
    'product.customize_similar': 'Customize Similar',
    'product.back_collection': 'Back to Collection',
  },
} as const;

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang in languages) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof typeof translations['it']): string {
    return translations[lang][key] || translations[defaultLang][key] || key;
  };
}

// Route mappings between languages
export const routeMap: Record<string, Record<Lang, string>> = {
  // Italian routes -> English routes
  '/': { it: '/', en: '/' },
  '/chi-sono': { it: '/chi-sono', en: '/about' },
  '/collezione': { it: '/collezione', en: '/collection' },
  '/personalizzazioni': { it: '/personalizzazioni', en: '/custom' },
  '/contatti': { it: '/contatti', en: '/contact' },
  '/legal/privacy-policy': { it: '/legal/privacy-policy', en: '/legal/privacy-policy' },
  '/legal/termini-condizioni': { it: '/legal/termini-condizioni', en: '/legal/terms-conditions' },
  // English routes -> Italian routes (reverse)
  '/about': { it: '/chi-sono', en: '/about' },
  '/collection': { it: '/collezione', en: '/collection' },
  '/custom': { it: '/personalizzazioni', en: '/custom' },
  '/contact': { it: '/contatti', en: '/contact' },
  '/legal/terms-conditions': { it: '/legal/termini-condizioni', en: '/legal/terms-conditions' },
};

// Get the correct route for a given language
export function getRouteForLang(baseRoute: string, lang: Lang): string {
  const mapping = routeMap[baseRoute];
  if (mapping) {
    return mapping[lang];
  }
  // For routes without mapping (like /prodotti/[slug]), return as-is
  return baseRoute;
}

// Get base route without language prefix
export function getBaseRoute(path: string): string {
  const [, possibleLang, ...rest] = path.split('/');
  if (possibleLang in languages) {
    return '/' + rest.join('/') || '/';
  }
  return path;
}

// Convert a path from one language to another
export function convertPathToLang(currentPath: string, targetLang: Lang): string {
  const baseRoute = getBaseRoute(currentPath);
  const targetRoute = getRouteForLang(baseRoute, targetLang);

  if (targetLang === defaultLang) {
    return targetRoute;
  }
  return `/${targetLang}${targetRoute === '/' ? '' : targetRoute}`;
}

export function getLocalizedPath(path: string, lang: Lang): string {
  if (lang === defaultLang) {
    return path;
  }
  return `/${lang}${path}`;
}
