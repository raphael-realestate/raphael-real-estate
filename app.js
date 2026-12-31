// Set to true to show the "Designs by us" section and its menu entry.
const SHOW_DESIGNS = true;
const LISTINGS = [
  {
    num: 1,
    title: 'Ambelokipi',
    dir: 'l1',
    photos: ['living', 'living3', 'kitchen', 'bed1', 'bed2', 'bath2', 'balcony2', 'hall'],
    altsKey: 'l1alts',
    eyebrowKey: 'l1eyebrow',
    noteKey: null,
    facts: l => [
      [l.fNeigh, 'Ambelokipi'],
      [l.fFloor, l.l1floor],
      [l.fSize, l.l1size],
      [l.fLayout, l.layoutShared],
      [l.fAspect, l.l1aspect],
      [l.fPrice, l.l1price],
    ],
  },
  {
    num: 2,
    title: 'Petralona',
    dir: 'l2',
    photos: ['living', 'living2', 'kitchen', 'bedroom', 'patio', 'patio2'],
    altsKey: 'l2alts',
    eyebrowKey: 'l2eyebrow',
    noteKey: null,
    facts: l => [
      [l.fNeigh, 'Petralona'],
      [l.fFloor, l.l2floor],
      [l.fSize, l.l2size],
      [l.fLayout, l.layoutShared],
      [l.fPrice, l.l2price],
    ],
  },
  {
    num: 3,
    title: 'Kallithea',
    dir: 'l3',
    photos: ['living', 'living2', 'living3', 'dining', 'kitchen', 'bathroom', 'hall'],
    altsKey: 'l3alts',
    eyebrowKey: 'l3eyebrow',
    noteKey: null,
    facts: l => [
      [l.fNeigh, 'Kallithea'],
      [l.fFloor, l.l1floor],
      [l.fSize, l.l3size],
      [l.fPrice, l.l3price],
    ],
  },
];

// Entries from Guy's sheet. Only neighborhood-level location, never street/owner data.
const SALE_SHEET = [
  { hood: 'Kallithea', price: 75000, slug: 'sale01', size: 28, floor: '2', beds: 'studio', outdoor: 'balcony', renovated: 1, estRent: 400 },
  { hood: 'Gizi', price: 70000, slug: 'sale02', size: 54, floor: 'G', beds: '1', estRent: 475, estRentRange: [470, 480] },
  { hood: 'Kypseli', price: 72000, slug: 'sale14', size: 32, floor: 'RG' },
  { hood: 'Exarchia', price: 105000, slug: 'sale10', size: 40, floor: 'SB', beds: '1', outdoor: 'yard', renovated: 1 },
  { hood: 'Metaxourgeio', price: 109000, slug: 'sale03', size: 45, floor: '5', beds: '1', outdoor: 'balcony', estRent: 650, renovated: 1 },
  { hood: 'Kypseli', price: 128500, size: 42, floor: '2', beds: '1', renovated: 1 },
  { hood: 'Kypseli', price: 130000, size: 49, floor: 'G', slug: 'sale04', outdoor: 'balcony', renovated: 1 },
  { hood: 'Kypseli', price: 130000, slug: 'sale11', size: 49, floor: 'RG', beds: '1', outdoor: 'balcony', renovated: 1 },
  { hood: 'Egaleo', price: 138000, slug: 'sale05', size: 37, floor: '1', beds: 'studio', outdoor: 'balcony', renovated: 1 },
  { hood: 'Kypseli', price: 145000, slug: 'sale12', size: 70, floor: '3', beds: '2', outdoor: 'balcony', renovated: 0 },
  { hood: 'Kypseli', price: 149000, slug: 'sale06', size: 66, floor: '3', beds: '1', outdoor: 'balcony', renovated: 0 },
  { hood: 'Pagrati', price: 149000, slug: 'sale07', size: 30, floor: '1', beds: 'studio', outdoor: 'balcony', furnished: 'yes', estRent: 650, renovated: 2 },
  { hood: 'Zografou', price: 180000, slug: 'sale13', size: 97, floor: '3', beds: '3', outdoor: 'balcony', renovated: 0 },
  { hood: 'Exarchia', price: 250000, slug: 'sale09', size: 48, floor: '2', beds: '1', renovated: 1 },
];

const RENT_SHEET = [
  { hood: 'Ano Petralona', rent: 630, slug: 'rent07', size: 50, beds: '1', floor: '2', furnished: 'half', outdoor: 'balcony', renovated: 1 },
  { hood: 'Nea Smyrni', rent: 1300, slug: 'rent02', size: 60, beds: '2', floor: '6', penthouse: 1, furnished: 'yes', outdoor: 'roof' },
  { hood: 'Exarchia', rent: 1300, slug: 'rent03', size: 70, beds: '2', floor: '3', furnished: 'yes', outdoor: '2balcony' },
  { hood: 'Exarchia', rent: 1500, size: 80, beds: '3', floor: '3', furnished: 'yes', outdoor: '2balcony' },
  { hood: 'Koukaki', rent: 500, size: 35, beds: '1', floor: '3', furnished: 'half', outdoor: 'balcony' },
  { hood: 'Ambelokipi', rent: 750, size: 60, beds: '1', floor: 'G', furnished: 'no' },
  { hood: 'Ambelokipi', rent: 1000, size: 60, beds: '1', floor: 'G', furnished: 'no', outdoor: 'yard' },
  { hood: 'Ambelokipi', rent: 1350, slug: 'rent06', size: 86, beds: '2', floor: '2', furnished: 'no', outdoor: 'balcony' },
];

const BUILD_SHEET = [
  { hood: 'Pagrati', price: 450000, slug: 'bldg01', size: 200, floors: 'G+1' },
  { hood: 'Exarchia', price: 4000000, slug: 'bldg02', size: 815, floors: '4' },
  { hood: 'Sepolia', price: 450000, slug: 'bldg03', size: 450, permit: 1 },
];

const FLOOR_LABELS = {
  en: { G: 'Ground', SB: 'Semi-basement', RG: 'Raised ground floor' },
  el: { G: 'Ισόγειο', SB: 'Ημιυπόγειο', RG: 'Υπερυψωμένο ισόγειο' },
  fr: { G: 'Rez-de-chaussée', SB: 'Semi-sous-sol', RG: 'Rez-de-chaussée surélevé' },
  de: { G: 'Erdgeschoss', SB: 'Souterrain', RG: 'Hochparterre' },
  ru: { G: '1-й этаж', SB: 'Цокольный этаж', RG: 'Высокий 1-й этаж' },
};
const BED_LABELS = {
  en: { studio: 'Studio', '1': '1 bedroom', '2': '2 bedrooms', '3': '3 bedrooms' },
  el: { studio: 'Γκαρσονιέρα', '1': '1 υπνοδωμάτιο', '2': '2 υπνοδωμάτια', '3': '3 υπνοδωμάτια' },
  fr: { studio: 'Studio', '1': '1 chambre', '2': '2 chambres', '3': '3 chambres' },
  de: { studio: 'Studio', '1': '1 Schlafzimmer', '2': '2 Schlafzimmer', '3': '3 Schlafzimmer' },
  ru: { studio: 'Студия', '1': '1 спальня', '2': '2 спальни', '3': '3 спальни' },
};
const OUTDOOR_LABELS = {
  en: { balcony: 'Balcony', yard: 'Yard', '2balcony': '2 balconies', roof: 'Roof terrace with balcony' },
  el: { balcony: 'Μπαλκόνι', yard: 'Αυλή', '2balcony': '2 μπαλκόνια', roof: 'Βεράντα οροφής' },
  fr: { balcony: 'Balcon', yard: 'Cour', '2balcony': '2 balcons', roof: 'Toit-terrasse avec balcon' },
  de: { balcony: 'Balkon', yard: 'Hof', '2balcony': '2 Balkone', roof: 'Dachterrasse mit Balkon' },
  ru: { balcony: 'Балкон', yard: 'Двор', '2balcony': '2 балкона', roof: 'Терраса на крыше с балконом' },
};
const CONDITION_LABELS = {
  en: { 1: 'Renovated', 0: 'Not renovated', 2: 'New built (2024)' },
  el: { 1: 'Ανακαινισμένο', 0: 'Μη ανακαινισμένο', 2: 'Νεόδμητο (2024)' },
  fr: { 1: 'Rénové', 0: 'Non rénové', 2: 'Neuf (2024)' },
  de: { 1: 'Renoviert', 0: 'Nicht renoviert', 2: 'Neubau (2024)' },
  ru: { 1: 'После ремонта', 0: 'Без ремонта', 2: 'Новостройка (2024)' },
};
const FURNISHED_LABELS = {
  en: { yes: 'Furnished', half: 'Partly furnished', no: 'Unfurnished' },
  el: { yes: 'Επιπλωμένο', half: 'Μερικώς επιπλωμένο', no: 'Μη επιπλωμένο' },
  fr: { yes: 'Meublé', half: 'Partiellement meublé', no: 'Non meublé' },
  de: { yes: 'Möbliert', half: 'Teilmöbliert', no: 'Unmöbliert' },
  ru: { yes: 'С мебелью', half: 'Частично с мебелью', no: 'Без мебели' },
};

function fmtPrice(lg, n) {
  if (lg === 'el') return n.toLocaleString('de-DE') + ' €';
  if (lg === 'fr') return n.toLocaleString('fr-FR').replace(/ /g, ' ') + ' €';
  if (lg === 'de' || lg === 'ru') return n.toLocaleString(lg === 'de' ? 'de-DE' : 'ru-RU') + ' €';
  return '€' + n.toLocaleString('en-US');
}
function fmtRent(lg, n) {
  if (lg === 'el') return n.toLocaleString('de-DE') + ' € / μήνα';
  if (lg === 'fr') return n.toLocaleString('fr-FR').replace(/ /g, ' ') + ' € / mois';
  if (lg === 'de') return n.toLocaleString('de-DE') + ' € / Monat';
  if (lg === 'ru') return n.toLocaleString('ru-RU') + ' € / месяц';
  return '€' + n.toLocaleString('en-US') + ' / month';
}
function fmtSize(lg, n) {
  if (lg === 'el') return n + ' τ.μ.';
  return n + ' m²';
}
function fmtFloor(lg, code, penthouse) {
  let base;
  if (FLOOR_LABELS[lg][code]) base = FLOOR_LABELS[lg][code];
  else {
    const n = parseInt(code, 10);
    if (lg === 'en') base = n + (['th','st','nd','rd'][n] || 'th');
    else if (lg === 'el') base = n + 'ος';
    else if (lg === 'de') base = n + '. Stock';
    else if (lg === 'ru') base = n + '-й этаж';
    else base = n === 1 ? '1er' : n + 'e';
  }
  if (penthouse) base += { en: ' (penthouse)', el: ' (ρετιρέ)', fr: ' (attique)', de: ' (Penthouse)', ru: ' (пентхаус)' }[lg];
  return base;
}

function sheetFacts(e, kind) {
  return l => {
    const lg = l._lang;
    const rows = [[l.fNeigh, e.hood]];
    if (e.floor) rows.push([l.fFloor, fmtFloor(lg, e.floor, e.penthouse)]);
    if (e.floors) rows.push([l.fFloors, e.floors]);
    rows.push([l.fSize, fmtSize(lg, e.size)]);
    if (e.beds) rows.push([l.fBeds, BED_LABELS[lg][e.beds]]);
    if (e.outdoor) rows.push([l.fOutdoor, OUTDOOR_LABELS[lg][e.outdoor]]);
    if (e.furnished) rows.push([l.fFurnished, FURNISHED_LABELS[lg][e.furnished]]);
    if (e.renovated != null) rows.push([l.fCondition, CONDITION_LABELS[lg][e.renovated]]);
    const X = {
      en: { perM2: 'Price per m\u00b2', estRent: 'Est. rent (estimate)', yield: 'Gross yield (est., before costs/tax)', permit: 'Permit', permitVal: 'Permit for elevator and 13 titles \u2014 layout can follow the permit or be adapted' },
      el: { perM2: '\u03a4\u03b9\u03bc\u03ae \u03b1\u03bd\u03ac \u03c4.\u03bc.', estRent: '\u0395\u03ba\u03c4. \u03b5\u03bd\u03bf\u03af\u03ba\u03b9\u03bf (\u03b5\u03ba\u03c4\u03af\u03bc\u03b7\u03c3\u03b7)', yield: '\u039c\u03b5\u03b9\u03ba\u03c4\u03ae \u03b1\u03c0\u03cc\u03b4\u03bf\u03c3\u03b7 (\u03b5\u03ba\u03c4., \u03c0\u03c1\u03b9\u03bd \u03b1\u03c0\u03cc \u03ad\u03be\u03bf\u03b4\u03b1/\u03c6\u03cc\u03c1\u03bf)', permit: '\u0386\u03b4\u03b5\u03b9\u03b1', permitVal: '\u0386\u03b4\u03b5\u03b9\u03b1 \u03b3\u03b9\u03b1 \u03b1\u03c3\u03b1\u03bd\u03c3\u03ad\u03c1 \u03ba\u03b1\u03b9 13 \u03c4\u03af\u03c4\u03bb\u03bf\u03c5\u03c2 \u2014 \u03b7 \u03b4\u03b9\u03b1\u03c1\u03c1\u03cd\u03b8\u03bc\u03b9\u03c3\u03b7 \u03bc\u03c0\u03bf\u03c1\u03b5\u03af \u03bd\u03b1 \u03b1\u03ba\u03bf\u03bb\u03bf\u03c5\u03b8\u03ae\u03c3\u03b5\u03b9 \u03c4\u03b7\u03bd \u03ac\u03b4\u03b5\u03b9\u03b1 \u03ae \u03bd\u03b1 \u03c0\u03c1\u03bf\u03c3\u03b1\u03c1\u03bc\u03bf\u03c3\u03c4\u03b5\u03af' },
      fr: { perM2: 'Prix au m\u00b2', estRent: 'Loyer estim\u00e9 (estimation)', yield: 'Rendement brut (est., avant frais/imp\u00f4ts)', permit: 'Permis', permitVal: 'Permis pour ascenseur et 13 titres \u2014 la disposition peut suivre le permis ou \u00eatre adapt\u00e9e' },
      de: { perM2: 'Preis pro m²', estRent: 'Geschätzte Miete (Schätzung)', yield: 'Bruttorendite (geschätzt, vor Kosten/Steuern)', permit: 'Genehmigung', permitVal: 'Genehmigung für Aufzug und 13 Titel — die Aufteilung kann der Genehmigung folgen oder angepasst werden' },
      ru: { perM2: 'Цена за м²', estRent: 'Оценочная аренда (оценка)', yield: 'Валовая доходность (оценка, до расходов и налогов)', permit: 'Разрешение', permitVal: 'Разрешение на лифт и 13 титулов — планировка может следовать разрешению или быть адаптирована' },
    }[lg];
    if (e.permit) rows.push([X.permit, X.permitVal]);
    if (kind !== 'rent' && e.price && e.size) rows.push([X.perM2, fmtPrice(lg, Math.round(e.price / e.size)) + ' / m\u00b2']);
    if (kind !== 'rent' && e.estRent) {
      if (e.estRentRange) {
        const [lo, hi] = e.estRentRange;
        rows.push([X.estRent, fmtRent(lg, lo).replace(/ \/.*$/, '') + '–' + fmtRent(lg, hi)]);
        rows.push([X.yield, (lo * 12 / e.price * 100).toFixed(1) + '–' + (hi * 12 / e.price * 100).toFixed(1) + '%']);
      } else {
        rows.push([X.estRent, fmtRent(lg, e.estRent)]);
        rows.push([X.yield, (e.estRent * 12 / e.price * 100).toFixed(1) + '%']);
      }
    }
    if (kind === 'rent') rows.push([l.fRent, fmtRent(lg, e.rent)]);
    else rows.push([l.fPrice, fmtPrice(lg, e.price)]);
    return rows;
  };
}

const SHEET_PHOTOS = {
  sale02: ['p1', 'p2', 'p3', 'p4'],
  sale03: ['3-gallery-20261212-01', '4-gallery-20261212-02', '5-gallery-20261212-03', '6-gallery-20261212-04', '7-gallery-20261212-05', '8-gallery-20261212-06', '9-gallery-20261212-07', '10-gallery-20261212-08', '11-gallery-20261212-09', '12-gallery-20261212-10'],
  sale04: ['p1', 'p2', 'p3', 'p4'],
  sale01: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'],
  sale05: ['p1', 'p2', 'p3'],
  sale06: ['p1', 'p2', 'p3', 'p4'],
  sale07: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'],
  sale09: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  sale10: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12'],
  sale11: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7'],
  sale12: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12', 'p13'],
  sale13: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'],
  sale14: ['p2', 'p4', 'p1', 'p3', 'p5'],
  rent02: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  rent03: ['1-p1', '2-p2', '3-p3', '4-p4', '5-p5', '6-p6', '7-p7', '8-p8', '9-p9', '10-p10', '11-p11', '12-p12', '13-p13', '14-p14', '15-p15', '16-p16'],
  rent06: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10', 'p11', 'p12', 'p13', 'p14', 'p15', 'p16', 'p17', 'p18'],
  rent07: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9', 'p10'],
  bldg01: ['p1', 'p2', 'p3', 'p4'],
  bldg02: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  bldg03: ['1-sepolia-facade-redacted'],
};
const PHOTO_ALTS = {
  bldg03: { en: ['Facade of the building in Sepolia'], el: ['Πρόσοψη του κτιρίου στα Σεπόλια'], fr: ['Façade de l’immeuble à Sepolia'] },
  sale02: {"en": ["Living room", "Kitchen", "Bathroom", "Hallway"], "el": ["Σαλόνι", "Κουζίνα", "Μπάνιο", "Διάδρομος"], "fr": ["Salon", "Cuisine", "Salle de bain", "Couloir"]},
  sale03: {"en": ["Terrace under the awning", "Living room with blue shelving and terrace doors", "Living room with sofa and coffee table", "Living room facing the entrance", "Kitchen with a window and dark cabinets", "Bedroom with access to the terrace", "Bathroom with shower and washing machine", "Bedroom with built-in wardrobes", "Terrace with table and chairs", "Open terrace and rooftop view"], "el": ["Βεράντα κάτω από την τέντα", "Σαλόνι με μπλε ράφια και μπαλκονόπορτες", "Σαλόνι με καναπέ και τραπεζάκι", "Σαλόνι με θέα προς την είσοδο", "Κουζίνα με παράθυρο και σκούρα ντουλάπια", "Υπνοδωμάτιο με πρόσβαση στη βεράντα", "Μπάνιο με ντους και πλυντήριο", "Υπνοδωμάτιο με εντοιχισμένες ντουλάπες", "Βεράντα με τραπέζι και καρέκλες", "Ανοιχτή βεράντα με θέα στις στέγες"], "fr": ["Terrasse sous le store", "Séjour avec étagères bleues et portes donnant sur la terrasse", "Séjour avec canapé et table basse", "Séjour vu vers l’entrée", "Cuisine avec fenêtre et placards foncés", "Chambre avec accès à la terrasse", "Salle de bain avec douche et lave-linge", "Chambre avec placards intégrés", "Terrasse avec table et chaises", "Terrasse ouverte avec vue sur les toits"]},
  sale04: {"en": ["Living room with the balcony", "Entrance hall", "Room with balcony", "Bathroom"], "el": ["Σαλόνι με το μπαλκόνι", "Χολ εισόδου", "Δωμάτιο με μπαλκόνι", "Μπάνιο"], "fr": ["Salon avec le balcon", "Hall d’entrée", "Chambre avec balcon", "Salle de bain"]},
  sale01: {"en": ["Living room with open kitchen", "Living room", "Kitchen", "Room", "Bathroom", "Balcony", "Building entrance lobby"], "el": ["Σαλόνι με ανοιχτή κουζίνα", "Σαλόνι", "Κουζίνα", "Δωμάτιο", "Μπάνιο", "Μπαλκόνι", "Είσοδος πολυκατοικίας"], "fr": ["Séjour avec cuisine ouverte", "Séjour", "Cuisine", "Pièce", "Salle de bain", "Balcon", "Hall d’entrée de l’immeuble"]},
  sale05: {"en": ["Kitchen", "Bathroom", "Residents gym"], "el": ["Κουζίνα", "Μπάνιο", "Γυμναστήριο κατοίκων"], "fr": ["Cuisine", "Salle de bain", "Salle de sport des résidents"]},
  sale06: {"en": ["Kitchen", "Bathroom with washing machine", "Balcony", "Entrance hall"], "el": ["Κουζίνα", "Μπάνιο με πλυντήριο", "Μπαλκόνι", "Χολ εισόδου"], "fr": ["Cuisine", "Salle de bain avec lave-linge", "Balcon", "Hall d’entrée"]},
  sale07: {"en": ["Kitchen close-up with hob, microwave and sink", "Bed with built-in wardrobes and mirror", "Kitchen with green and wood cabinets and fridge", "Dining table and entrance door", "Living area with sofa, dining table and kitchen", "Building entrance area", "Balcony with table and two chairs", "Bathroom with shower", "Building facade seen from below"], "el": ["Κουζίνα από κοντά με εστίες, φούρνο μικροκυμάτων και νεροχύτη", "Κρεβάτι με εντοιχισμένες ντουλάπες και καθρέφτη", "Κουζίνα με πράσινα και ξύλινα ντουλάπια και ψυγείο", "Τραπεζαρία και πόρτα εισόδου", "Χώρος καθιστικού με καναπέ, τραπεζαρία και κουζίνα", "Χώρος εισόδου του κτιρίου", "Μπαλκόνι με τραπέζι και δύο καρέκλες", "Μπάνιο με ντουζιέρα", "Πρόσοψη κτιρίου από κάτω"], "fr": ["Gros plan de la cuisine avec plaques, micro-ondes et évier", "Lit avec placards intégrés et miroir", "Cuisine avec placards verts et bois et réfrigérateur", "Table à manger et porte d’entrée", "Séjour avec canapé, table à manger et cuisine", "Entrée de l’immeuble", "Balcon avec table et deux chaises", "Salle de bain avec douche", "Façade de l’immeuble vue d’en bas"]},
  sale09: {"en": ["Living room", "Living and dining area", "Kitchen", "Bedroom", "Bathroom", "Living room with sofa"], "el": ["Σαλόνι", "Σαλόνι και τραπεζαρία", "Κουζίνα", "Υπνοδωμάτιο", "Μπάνιο", "Σαλόνι με καναπέ"], "fr": ["Salon", "Salon et salle à manger", "Cuisine", "Chambre", "Salle de bain", "Salon avec canapé"]},
  rent02: {"en": ["Living room with fireplace", "Kitchen", "Bedroom", "Shower", "Fireplace lounge", "Dining area"], "el": ["Σαλόνι με τζάκι", "Κουζίνα", "Υπνοδωμάτιο", "Ντους", "Γωνιά με τζάκι", "Τραπεζαρία"], "fr": ["Salon avec cheminée", "Cuisine", "Chambre", "Douche", "Coin cheminée", "Salle à manger"]},
  rent03: {"en": ["Open kitchen with dark cabinets and wood countertop", "Kitchen with fridge and dining table", "Open-plan living area and kitchen", "Living room with sofa", "Living and dining area", "Living room balcony door", "Bedroom with double bed", "Second bedroom", "Bedroom with balcony door", "Bathroom with shower", "Bathroom with washing machine", "Toilet", "Shower with glass door", "Shower with rain head", "View from the balcony", "View from the balcony"], "el": ["Ανοιχτή κουζίνα με σκούρα ντουλάπια και ξύλινο πάγκο", "Κουζίνα με ψυγείο και τραπεζαρία", "Ενιαίος χώρος καθιστικού και κουζίνας", "Σαλόνι με καναπέ", "Σαλόνι και τραπεζαρία", "Μπαλκονόπορτα σαλονιού", "Υπνοδωμάτιο με διπλό κρεβάτι", "Δεύτερο υπνοδωμάτιο", "Υπνοδωμάτιο με μπαλκονόπορτα", "Μπάνιο με ντουζιέρα", "Μπάνιο με πλυντήριο", "Τουαλέτα", "Ντουζιέρα με γυάλινη πόρτα", "Ντουζιέρα με κεφαλή βροχής", "Θέα από το μπαλκόνι", "Θέα από το μπαλκόνι"], "fr": ["Cuisine ouverte avec placards sombres et plan de travail en bois", "Cuisine avec réfrigérateur et table à manger", "Séjour ouvert avec cuisine", "Salon avec canapé", "Salon et salle à manger", "Porte-fenêtre du salon avec balcon", "Chambre avec lit double", "Deuxième chambre", "Chambre avec porte-fenêtre", "Salle de bain avec douche", "Salle de bain avec lave-linge", "Toilettes", "Douche avec porte en verre", "Douche avec pomme de pluie", "Vue depuis le balcon", "Vue depuis le balcon"]},
  bldg01: {"en": ["Aerial view of the property today", "Architectural rendering", "Facade rendering", "Floor plan"], "el": ["Εναέρια άποψη του ακινήτου σήμερα", "Αρχιτεκτονική απεικόνιση", "Απεικόνιση πρόσοψης", "Κατόψη"], "fr": ["Vue aérienne du bien aujourd’hui", "Rendu architectural", "Rendu de la façade", "Plan d’étage"]},
  bldg02: {"en": ["Studio with sofa and bed", "Studio apartment", "Living area with kitchenette", "Bedroom with mural wall", "Two-bed room", "Bedroom"], "el": ["Στούντιο με καναπέ και κρεβάτι", "Διαμέρισμα στούντιο", "Καθιστικό με κουζινάκι", "Υπνοδωμάτιο με τοιχογραφία", "Δωμάτιο με δύο κρεβάτια", "Υπνοδωμάτιο"], "fr": ["Studio avec canapé et lit", "Appartement studio", "Séjour avec kitchenette", "Chambre avec mur peint", "Chambre avec deux lits", "Chambre"]},
};

const GENERIC_ALT = { en: 'Apartment photo', el: 'Φωτογραφία διαμερίσματος', fr: 'Photo de l’appartement', de: 'Wohnungsfoto', ru: 'Фото квартиры' };
['sale10', 'sale11', 'sale12', 'sale13', 'sale14', 'rent06', 'rent07'].forEach(k => {
  PHOTO_ALTS[k] = {};
  Object.keys(GENERIC_ALT).forEach(lg => { PHOTO_ALTS[k][lg] = SHEET_PHOTOS[k].map((_, i) => GENERIC_ALT[lg] + ' ' + (i + 1)); });
});
const SALE_ITEMS = SALE_SHEET.map(e => ({
  price: e.price,
  title: e.hood, dir: e.slug, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'saleEyebrow', noteKey: null, facts: sheetFacts(e, 'sale'),
}));

const DONE1 = {
  title: 'Kallithea',
  dir: 'done1',
  photos: ['p7','p2','p1','p3','p4','p5','p6','p8'],
  altsKey: 'done1alts',
  eyebrowKey: 'done1eyebrow',
  noteKey: 'done1body',
  facts: l => [
    [l.fNeigh, 'Kallithea'],
    [l.fType, l.done1type],
    [l.fSize, '60 m²'],
  ],
};

const DONE2 = {
  title: 'Neos Kosmos',
  dir: 'done2',
  photos: ['p4','p1','p2','p3','p5'],
  altsKey: 'done2alts',
  eyebrowKey: 'done1eyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Neos Kosmos'],
    [l.fType, l.done2type],
    [l.fLayout, l.done2layout],
  ],
};

const DONE3 = {
  title: 'Psyri',
  dir: 'done3',
  photos: ['p1','p2','p3','p4','p5','p6'],
  altsKey: 'done3alts',
  eyebrowKey: 'done1eyebrow',
  noteKey: 'done3body',
  facts: l => [
    [l.fNeigh, 'Psyri'],
    [l.fType, l.done3type],
    [l.fSize, '70 m²'],
    [l.fLayout, l.done3layout],
  ],
};

const DONE4 = {
  title: 'Neos Kosmos',
  dir: 'done4',
  photos: ['p1','p2','p3','p4','p5'],
  altsKey: 'done4alts',
  eyebrowKey: 'done1eyebrow',
  noteKey: 'done4body',
  facts: l => [
    [l.fNeigh, 'Neos Kosmos'],
    [l.fType, l.done3type],
    [l.fSize, '55 m²'],
  ],
};

const DONE5 = {
  title: 'Zacharitsa',
  pos: [37.9665, 23.7246],
  dir: 'done5',
  photos: ['p4','p5','p3','p2','p1'],
  altsKey: 'done5alts',
  eyebrowKey: 'done1eyebrow',
  noteKey: 'done5body',
  facts: l => [
    [l.fNeigh, 'Koukaki'],
    [l.fType, l.done5type],
    [l.fSize, '40 m²'],
  ],
};

const DONE6 = {
  title: 'Ano Petralona',
  dir: 'done6',
  photos: ['p1','p2','p3','p4','p5','p6'],
  altsKey: 'done6alts',
  eyebrowKey: 'done1eyebrow',
  noteKey: 'done6body',
  facts: l => [
    [l.fNeigh, 'Ano Petralona'],
    [l.fType, l.done3type],
    [l.fSize, '50 m²'],
  ],
};

const byPrice = arr => arr.slice().sort((a, b) => a.price - b.price);
const SECTIONS = [
  {
    headingKey: 'listingsHeading',
    target: 'listings-sale',
    groups: [
      { titleKey: 'catA', items: byPrice([Object.assign(LISTINGS[1], { price: 140000 })].concat(SALE_ITEMS.filter(x => x.price <= 150000))) },
      { titleKey: 'catB', items: byPrice([Object.assign(LISTINGS[2], { price: 190000 }), Object.assign(LISTINGS[0], { price: 220000 })].concat(SALE_ITEMS.filter(x => x.price > 150000 && x.price <= 250000))) },
      {
        titleKey: 'catC',
        items: BUILD_SHEET.slice().sort((a, b) => a.price - b.price).map(e => ({
          title: e.hood, dir: e.slug, photoDir: e.slug === 'bldg03' ? '' : undefined, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'buildEyebrow', noteKey: e.slug === 'bldg03' ? 'sepoliaMetro' : null, facts: sheetFacts(e, 'build'),
        })),
      },
    ],
  },
  {
    headingKey: 'rentHeading',
    target: 'listings-rent',
    groups: [
      {
        titleKey: null,
        items: RENT_SHEET.slice().sort((a, b) => a.rent - b.rent).map(e => ({
          title: e.hood, dir: e.slug, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'rentEyebrow', noteKey: e.slug === 'rent07' ? 'rent07note' : null, facts: sheetFacts(e, 'rent'),
        })),
      },
    ],
  },
];


const DESIGN1 = {
  title: 'Kolonos 1',
  dir: 'design1',
  photos: ['p5','p1','p6','p2','p3','p4'],
  altsKey: 'designAlt',
  altsTitle: 'Kolonos 1',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Kolonos'],
  ],
};

const DESIGN2 = {
  title: 'Kolonos 2',
  dir: 'design2',
  photos: ['p4','p5','p2','p1','p3','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Kolonos 2',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Kolonos'],
  ],
};

const DESIGN3 = {
  title: 'Filopappou, Small Apartment',
  dir: 'design3',
  photos: ['p7','p2','p5','p1','p3','p4','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Filopappou, Small Apartment',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Filopappou'],
  ],
};

const DESIGN4 = {
  title: 'Filopappou, Large Apartments',
  dir: 'design4',
  photos: ['p3','p6','p8','p1','p2','p4','p5','p7'],
  altsKey: 'designAlt',
  altsTitle: 'Filopappou, Large Apartments',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Filopappou'],
  ],
};

const DESIGN5 = {
  title: 'Ano Petralona',
  dir: 'design5',
  photos: ['p2','p1','p3','p4','p5','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Ano Petralona',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Ano Petralona'],
  ],
};

const DESIGN6 = {
  title: 'Thiseio 1',
  dir: 'design6',
  photos: ['p6','p2','p1','p3','p4','p5'],
  altsKey: 'designAlt',
  altsTitle: 'Thiseio 1',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Thiseio'],
  ],
};

const DESIGN7 = {
  title: 'Thiseio 2',
  dir: 'design7',
  photos: ['p8','p9','p10','p5','p4','p1','p2','p3','p6','p7'],
  altsKey: 'designAlt',
  altsTitle: 'Thiseio 2',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Thiseio'],
  ],
};

const DESIGN8 = {
  title: 'Kolonaki',
  dir: 'design8',
  photos: ['p1','p2','p3','p4','p5'],
  altsKey: 'designAlt',
  altsTitle: 'Kolonaki',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Kolonaki'],
  ],
};

const DESIGN9 = {
  title: 'Koukaki 1',
  dir: 'design9',
  photos: ['p2','p5','p1','p3','p4','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Koukaki 1',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Koukaki'],
  ],
};

const DESIGN10 = {
  title: 'Misaraliotou',
  pos: [37.9674, 23.7269],
  dir: 'design10',
  photos: ['p5','p2','p3','p1','p4','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Misaraliotou',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Koukaki'],
  ],
};

const DESIGN11 = {
  title: 'Pagrati 1',
  dir: 'design11',
  photos: ['p5','p1','p4','p2','p3','p6','p7'],
  altsKey: 'designAlt',
  altsTitle: 'Pagrati 1',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Pagrati'],
  ],
};

const DESIGN12 = {
  title: 'Kato Petralona',
  dir: 'design12',
  photos: ['p1','p2','p3','p4','p5','p6','p7','p8'],
  altsKey: 'designAlt',
  altsTitle: 'Kato Petralona',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Kato Petralona'],
  ],
};

const DESIGN13 = {
  title: 'Kolonos 3',
  dir: 'design13',
  photos: ['p1','p2','p3','p4','p5','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Kolonos 3',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Kolonos'],
  ],
};

const DESIGN14 = {
  title: 'Pagrati 2',
  dir: 'design14',
  photos: ['p1','p2','p3','p4','p5','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Pagrati 2',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Pagrati'],
  ],
};

const DESIGN15 = {
  title: 'Zacharitsa',
  dir: 'design15',
  photos: ['p1','p2','p3','p4','p5','p6','p7','p8','p9','p10'],
  altsKey: 'designAlt',
  altsTitle: 'Zacharitsa',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Koukaki'],
  ],
};

const DESIGN16 = {
  title: 'Neos Kosmos',
  dir: 'design16',
  photos: ['p1','p2','p3','p4','p5','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Neos Kosmos',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Neos Kosmos'],
  ],
};

const DESIGNS = [DESIGN11, DESIGN15, DESIGN9, DESIGN4, DESIGN12, DESIGN3, DESIGN6, DESIGN7, DESIGN10, DESIGN5, DESIGN16, DESIGN1, DESIGN13, DESIGN2, DESIGN14, DESIGN8];

const T = {
  en: {
    brandTag: 'Real estate in Athens',
    langLabel: 'Language',
    navMenu: 'Menu',
    navAbout: 'About us',
    navSale: 'Apartments for sale and rent',
    navRent: 'Apartments for rent',
    navDone: 'Renovation portfolio',
    navDesigns: 'Design portfolio',
    navDev: 'Projects in development',
    headerTitle: 'Homes and investments in central Athens',
    headerFact: 'Athens, Greece',
    headerIntro: 'Raphael Group is a real estate development company in Greece, focusing on Athens and the surrounding area. With us everything is simple and personal: tell us what you are looking for and we will guide you along the way.',
    heroAlt: 'The Acropolis of Athens seen from Philopappos Hill',
    credit: 'Acropolis from Philopappos Hill. Photo: A.Savin, CC BY-SA 3.0, via Wikimedia Commons.',
    listingsHeading: 'For sale',
    catA: 'Apartments\nup to €150,000',
    catB: 'Apartments\n€150,000–€250,000',
    catC: 'Buildings and premium apartments\nover €250,000',
    rentHeading: 'Apartments for rent',
    buildingsHeading: 'Buildings for sale',
    sepoliaMetro: 'A short walk from Sepolia Metro station.',
    saleEyebrow: 'Apartment for sale',
    rentEyebrow: 'Apartment for rent', rent07note: 'Eoleon 3, Ano Petralona — 1 minute walk from the metro. 2nd floor with elevator, renovated 5 years ago, semi-furnished.',
    buildEyebrow: 'Building for sale',
    fBeds: 'Bedrooms', fOutdoor: 'Outdoor space', fCondition: 'Condition', fEstRent: 'Estimated rent', fRent: 'Rent', fFurnished: 'Furnishing', fFloors: 'Floors',
    _lang: 'en',
    l1eyebrow: 'Apartment in Ambelokipi',
    l1alts: [
      'Living room with herringbone parquet floor',
      'Living area opening onto the balcony',
      'Kitchen with light cabinets and black worktop',
      'Bedroom with a balcony door',
      'Bedroom with a fitted wardrobe',
      'Bathroom with a walk-in shower',
      'Balcony with a glass railing over the courtyard',
      'Entrance hall and lift',
    ],
    fNeigh: 'Neighbourhood', fFloor: 'Floor', fSize: 'Size', fLayout: 'Layout', fAspect: 'Aspect', fPrice: 'Price',
    layoutShared: '1 bedroom + living room',
    l1floor: '1st', l1size: '60 m²', l1aspect: 'Rear-facing', l1price: '€220,000',
    l1note: 'Whole building renovated inside and out, all infrastructure new',
    l2eyebrow: 'Apartment in Petralona',
    l2alts: [
      'Living room with a cream sofa and glass coffee table',
      'Sitting area by the window with an armchair',
      'Kitchen with white cabinets and wooden worktop',
      'Bedroom with a wooden bed and blue accent wall',
      'Private backyard with a rattan bench',
      'Backyard seating corner with two rattan chairs',
    ],
    l2floor: 'Ground', l2size: '55 m²', l2price: '€140,000',
    l2note: 'Very close to the metro. The whole building has been renovated, inside and out. Fully furnished, with a fully private backyard, storage inside the apartment and 2 air conditioners. Currently rented at €600 per month.',
    l3eyebrow: 'Apartment in Kallithea',
    l3alts: [
      'Living room with sofa and balcony door',
      'Living and dining area from the entrance',
      'Living and dining area with ceiling lighting',
      'Dining area with a pendant light',
      'Kitchen with white cabinets and black worktop',
      'Bathroom with a round mirror and vessel basin',
      'Hallway with a glimpse of the bedroom',
    ],
    l3size: '54 m²', l3price: '€190,000',
    l3note: 'Front-facing living room and rear-facing bedroom. 2 balconies.',
    aboutHeading: 'About us',
    locHeading: 'Our locations',
    locGo: 'Go to project',
    aboutBody: 'Our team has 5 years of experience in the Greek real estate market. We source deals for investors and have our own renovation team. Our team includes a lawyer, a notary, an engineer, an architect and a designer, so every stage of the purchase is handled by a professional.',
    teamAlt: 'Our renovation team on site',
    doneHeading: 'Renovation portfolio',
    designsHeading: 'Design portfolio',
    designsSoon: 'Design projects will be added here soon.',
    designEyebrow: 'Design project',
    designAlt: (n, i) => `${n}, photo ${i}`,
    devHeading: 'Projects in development',
    devEyebrow: 'Development project',
    fBuilding: 'Building',
    fType: 'Type',
    done1eyebrow: 'Completed project',
    done1type: 'Penthouse',
    done2type: 'Mini penthouse',
    done2layout: 'Studio',
    done3type: 'Apartment',
    done3layout: '2 bedrooms',
    done3alts: ['Modern kitchen with built-in oven and glass cooktop', 'Kitchen island with pendant lighting', 'Bedroom with ceiling fan and balcony door', 'Second bedroom with ceiling fan', 'Vessel sink with brass faucet', 'Living room with balcony doors'],
    done3body: 'A 70 m² apartment in Psyri, with two bedrooms and a modern kitchen and bathroom.',
    done4body: 'Renovation of a 55 m² apartment.',
    done4alts: ['Renovated kitchen with sage-green cabinets', 'Kitchen cabinets and induction cooktop', 'Room with new herringbone parquet floor', 'Renovated bathroom with backlit mirror and walk-in shower', 'Walk-in shower with dark green tiles'],
    done5type: 'Hosting apartment (Airbnb)',
    done5body: 'Near the Acropolis.',
    done5alts: ['Bedroom with rattan headboard and pendant lights', 'Bathroom with round backlit mirror and walk-in shower', 'Kitchen with blue tiled backsplash and coffee corner', 'Living room with decorative wall baskets and ceiling fan', 'Living room with corner sofa and open kitchen'],
    done6body: 'Renovation of a 50 m² apartment. We turned the kitchen into a bedroom and created two bedrooms instead of one.',
    done6alts: ['Kitchen with white cabinets and view to the living area', 'Kitchen and entrance hallway', 'Bathroom with backlit mirror and wall-hung toilet', 'Walk-in shower with glass panel', 'Bedroom with balcony door and parquet floor', 'Bedroom with built-in wardrobe and parquet floor'],
    done2alts: ['Studio living area', 'Bedroom with double bed', 'Private terrace with lounge chairs and umbrella', 'Kitchen counter and oven', 'Rain shower in the bathroom'],
    done1body: 'A 60 m² penthouse in Kallithea. It was a one-bedroom apartment, and we created two bedrooms.',
    done1alts: ['Built-in wardrobes in the bedroom', 'Galley kitchen with white cabinetry', 'Backlit round mirror over the bathroom vanity', 'Bathroom with walk-in shower', 'Bedroom with new bed frame', 'Bedroom with air conditioning', 'Hallway toward the living area', 'Cabinet-integrated refrigerator'],
    fApartments: 'Apartments',
    devBody: 'A 350 m² building in Petralona, to be divided into 8 apartments with high-quality execution. The roof will have shared seating areas, fitness equipment and a jacuzzi. The building will also include one Golden Visa apartment for sale.',
    devAlt: 'The Petralona development project',
    devAltRender: 'Design visualization of the finished building',
    devAltToday: 'The Petralona building as it is today',
    devAltComposite: 'Before and after design visualization',
    devCapViz: 'Design visualization',
    devCapToday: 'The building today',
    comingSoon: 'Details coming soon.',
    servicesHeading: 'What we do',
    introPhone: 'Raphael Group is a real estate development company in Greece, focusing on Athens and the surrounding area. With us everything is simple and personal: tell us what you are looking for and we will guide you along the way.',
    services5: [
      { name: 'Hospitality and residential development', view: 'dev' },
      { name: 'Deal sourcing for investors', view: 'sale' },
      { name: 'Renovations', view: 'done' },
      { name: 'Interior design and styling', view: 'designs' },
      { name: 'Long-term property management', view: 'manage' },
      { name: 'Investor guidance', view: 'invest' },
    ],
    navManage: 'Property management',
    navInvest: 'Investor guidance',
    navContact: 'Contact',
    cpHeading: 'Contact',
    cpSub: 'Tell us what you are looking for. We reply fast.',
    cpAdi: 'Adi, Greece',
    cpGuy: 'Guy, Greece',
    cpGuyWa: 'Guy, WhatsApp (Israel)',
    cpEmail: 'Email',
    cpEmailNote: 'Company address',
    cpFollow: 'Follow us',
    cpPhone: 'Phone',
    atmosAlt: 'A bright, warmly styled Athens apartment designed by our team',
    manageHeading: 'Property management',
    manageIntro: 'We look after your Athens property so you can own it from anywhere. From finding the right tenant to handling everyday issues, one local team stays in touch with everyone involved.',
    investHeading: 'Investor guidance',
    investIntro: 'Investing in Athens from abroad? We guide you from the first search to the signing at the notary.',
    manageItems: [
      { t: 'Finding the right tenant', d: 'We search for a reliable tenant for a long-term lease and bring you suitable candidates.' },
      { t: 'Lease support', d: 'We connect you with a trusted local lawyer to prepare a lease that follows Greek practice.' },
      { t: 'Ongoing communication', d: 'We stay in regular contact with your tenant and with the building management, so you do not have to.' },
      { t: 'Maintenance and repairs', d: 'When something needs fixing, our local professionals take care of it quickly, with costs handled as agreed with you.' },
      { t: 'If a tenant leaves', d: 'We help find a replacement tenant so your property keeps working for you.' },
    ],
    investItems: [
      { t: 'Finding the right deal', d: 'We source and analyse opportunities in good Athens neighbourhoods, comparing prices with the market and checking that each one suits your investor profile.' },
      { t: 'Clear data for your decision', d: 'We present the key facts and numbers for each property, so you can decide with confidence.' },
      { t: 'Your local professional team', d: 'We coordinate the engineer, lawyer, notary and translator, covering inspection, building checks, tax number, bank account, power of attorney and due diligence.' },
      { t: 'Support through to signing', d: 'We stay beside you until the sale contract is signed at the notary.' },
    ],
    services: [
      { name: 'Investor guidance' },
      { name: 'Deal sourcing and property sales' },
      { name: 'Renovation and interior design' },
    ],
    featHeading: 'Featured projects',
    featSub: 'A selection of our recent work',
    featDev: 'In development',
    featDone: 'Renovation',
    featDesign: 'Interior design',
    featPagrati: 'Pagrati',
    featView: 'View project →',
    howHeading: 'How we work',
    howSub: 'One team, four steps',
    how1t: 'Find',
    how1b: 'We source and analyse opportunities in good Athens neighbourhoods.',
    how2t: 'Check',
    how2b: 'Our lawyer, notary and engineer review the property and the paperwork.',
    how3t: 'Renovate and design',
    how3b: 'Our own renovation team and designer deliver the finished apartment.',
    how4t: 'Manage',
    how4b: 'Long-term property management, so you can own it from anywhere.',
    contactHeading: 'Talk to us',
    contactBody: 'Tell us what you are looking for, or ask about a listing, and we will reply on WhatsApp.',
    contactButton: 'Chat on WhatsApp',
    phoneLabel: 'Phone',
    callButton: 'Call us',
    consentText: "We use optional analytics cookies to understand how the site is used. You can accept or reject them; the site works the same either way.",
    consentAccept: "Accept",
    consentReject: "Reject",
    mapConsentText: "The map loads tiles from OpenStreetMap only if you choose to see it.",
    mapLoad: "Load map",
    consentOn: "Analytics cookies are on.",
    consentOff: "Turn off",
    consentSettings: 'Cookie settings',
    privLink: "Privacy and cookies",
    privTitle: "Privacy and Cookies",
    privClose: "Close",
    navResults: 'Results', resEyebrow: 'Proof, not promises', resHeading: 'A Kallithea renovation, in numbers', resSub: 'One completed project, start to finish: bought, renovated, rented, and sold — with every cost on the table, including the ones usually left out.', resCap: 'Process → result. The same apartment, during renovation and finished.', resInvested: 'Invested', resPurchase: 'Purchase price', resReno: 'Renovation', resCosts: 'Transaction & additional costs', resTotalInv: 'Total invested', resReturned: 'Returned', resRent: 'Rent, €700 a month for 6 months', resSale: 'Sale price', resTotalRet: 'Total returned', resProfit: 'Net profit', resReturn: 'On capital invested', resMonths: '10 mo', resMonthsLbl: 'Start to finish', resBuy: 'Buy', resRenovate: 'Renovate', resRentStep: 'Rent', resSell: 'Sell', resWorks: '€31,000 works', resRentStepD: '€700 × 6 months', resCta: 'Talk to us on WhatsApp', resFine: 'Figures are from this specific completed project, including purchase, renovation and transaction costs. Past results do not guarantee future returns; every property and market moment is different. We are happy to walk you through the full breakdown.', resWa: 'Hi! I saw the Kallithea renovation case on your site. Could we talk about a similar project?',
    instagram: 'Instagram',
  },
  el: {
    brandTag: 'Ακίνητα στην Αθήνα',
    langLabel: 'Γλώσσα',
    navMenu: 'Μενού',
    navAbout: 'Ποιοι είμαστε',
    navSale: 'Διαμερίσματα προς πώληση και ενοικίαση',
    navRent: 'Διαμερίσματα προς ενοικίαση',
    navDone: 'Χαρτοφυλάκιο ανακαινίσεων',
    navDesigns: 'Χαρτοφυλάκιο σχεδιασμού',
    navDev: 'Έργα σε εξέλιξη',
    headerTitle: 'Κατοικίες και επενδύσεις στο κέντρο της Αθήνας',
    headerFact: 'Αθήνα, Ελλάδα',
    headerIntro: 'Η Raphael Group είναι εταιρεία ανάπτυξης ακινήτων στην Ελλάδα, με επίκεντρο την Αθήνα και τα περίχωρα. Μαζί μας όλα είναι απλά και προσωπικά: πείτε μας τι ψάχνετε και θα σας καθοδηγήσουμε στην πορεία.',
    heroAlt: 'Η Ακρόπολη της Αθήνας από τον λόφο του Φιλοπάππου',
    credit: 'Η Ακρόπολη από τον λόφο του Φιλοπάππου. Φωτογραφία: A.Savin, CC BY-SA 3.0, Wikimedia Commons.',
    listingsHeading: 'Προς πώληση',
    catA: 'Διαμερίσματα\nέως €150.000',
    catB: 'Διαμερίσματα\n€150.000–€250.000',
    catC: 'Κτίρια και διαμερίσματα premium\nάνω των €250.000',
    rentHeading: 'Διαμερίσματα προς ενοικίαση',
    buildingsHeading: 'Κτίρια προς πώληση',
    sepoliaMetro: 'Σε μικρή απόσταση με τα πόδια από τον σταθμό του μετρό Σεπόλια.',
    saleEyebrow: 'Διαμέρισμα προς πώληση',
    rentEyebrow: 'Διαμέρισμα προς ενοικίαση', rent07note: 'Εολέων 3, Άνω Πετράλωνα — 1 λεπτό με τα πόδια από το μετρό. 2ος όροφος με ασανσέρ, ανακαινισμένο πριν από 5 χρόνια, μερικώς επιπλωμένο.',
    buildEyebrow: 'Κτίριο προς πώληση',
    fBeds: 'Υπνοδωμάτια', fOutdoor: 'Εξωτερικός χώρος', fCondition: 'Κατάσταση', fEstRent: 'Εκτιμώμενο ενοίκιο', fRent: 'Ενοίκιο', fFurnished: 'Επίπλωση', fFloors: 'Όροφοι',
    _lang: 'el',
    l1eyebrow: 'Διαμέρισμα στους Αμπελόκηπους',
    l1alts: [
      'Σαλόνι με παρκέ δάπεδο',
      'Καθιστικό που ανοίγει στο μπαλκόνι',
      'Κουζίνα με ανοιχτά ντουλάπια και μαύρο πάγκο',
      'Υπνοδωμάτιο με μπαλκονόπορτα',
      'Υπνοδωμάτιο με εντοιχισμένη ντουλάπα',
      'Μπάνιο με ντουζιέρα',
      'Μπαλκόνι με γυάλινο κιγκλίδωμα πάνω από την αυλή',
      'Είσοδος και ανελκυστήρας',
    ],
    fNeigh: 'Γειτονιά', fFloor: 'Όροφος', fSize: 'Εμβαδόν', fLayout: 'Διαρρύθμιση', fAspect: 'Θέση', fPrice: 'Τιμή',
    layoutShared: '1 υπνοδωμάτιο και σαλόνι',
    l1floor: '1ος', l1size: '60 τ.μ.', l1aspect: 'Πίσω πλευρά', l1price: '220.000 €',
    l1note: 'Ολόκληρο το κτίριο ανακαινισμένο εσωτερικά και εξωτερικά, όλες οι υποδομές καινούριες',
    l2eyebrow: 'Διαμέρισμα στα Πετράλωνα',
    l2alts: [
      'Σαλόνι με κρεμ καναπέ και γυάλινο τραπεζάκι',
      'Καθιστικό δίπλα στο παράθυρο με πολυθρόνα',
      'Κουζίνα με λευκά ντουλάπια και ξύλινο πάγκο',
      'Υπνοδωμάτιο με ξύλινο κρεβάτι και μπλε τοίχο',
      'Ιδιωτική πίσω αυλή με παγκάκι rattan',
      'Γωνιά καθιστικού στην αυλή με δύο πολυθρόνες',
    ],
    l2floor: 'Ισόγειο', l2size: '55 τ.μ.', l2price: '140.000 €',
    l2note: 'Πολύ κοντά στο μετρό. Ολόκληρο το κτίριο έχει ανακαινιστεί, εσωτερικά και εξωτερικά. Πλήρως επιπλωμένο, με πλήρως ιδιωτική πίσω αυλή, αποθήκη μέσα στο διαμέρισμα και 2 κλιματιστικά. Ενοικιάζεται ήδη έναντι 600 € τον μήνα.',
    l3eyebrow: 'Διαμέρισμα στην Καλλιθέα',
    l3alts: [
      'Σαλόνι με καναπέ και μπαλκονόπορτα',
      'Σαλόνι και τραπεζαρία από την είσοδο',
      'Σαλόνι και τραπεζαρία με φωτισμό οροφής',
      'Τραπεζαρία με κρεμαστό φωτιστικό',
      'Κουζίνα με λευκά ντουλάπια και μαύρο πάγκο',
      'Μπάνιο με στρογγυλό καθρέφτη και νιπτήρα',
      'Διάδρομος με θέα στο υπνοδωμάτιο',
    ],
    l3size: '54 τ.μ.', l3price: '190.000 €',
    l3note: 'Μπροστινό σαλόνι και πίσω υπνοδωμάτιο. 2 μπαλκόνια.',
    aboutHeading: 'Σχετικά με εμάς',
    locHeading: 'Οι τοποθεσίες μας',
    locGo: 'Μετάβαση στο έργο',
    aboutBody: 'Η ομάδα μας έχει 5 χρόνια εμπειρίας στην ελληνική αγορά ακινήτων. Εντοπίζουμε ευκαιρίες για επενδυτές και διαθέτουμε δική μας ομάδα ανακαινίσεων. Η ομάδα μας περιλαμβάνει δικηγόρο, συμβολαιογράφο, μηχανικό, αρχιτέκτονα και διακοσμητή, ώστε κάθε στάδιο της αγοράς να γίνεται από επαγγελματία.',
    teamAlt: 'Η ομάδα ανακαινίσεών μας στο εργοτάξιο',
    doneHeading: 'Χαρτοφυλάκιο ανακαινίσεων',
    designsHeading: 'Χαρτοφυλάκιο σχεδιασμού',
    designsSoon: 'Τα έργα σχεδιασμού θα προστεθούν εδώ σύντομα.',
    designEyebrow: 'Έργο σχεδιασμού',
    designAlt: (n, i) => `${n}, φωτογραφία ${i}`,
    devHeading: 'Έργα σε εξέλιξη',
    devEyebrow: 'Έργο σε ανάπτυξη',
    fBuilding: 'Κτίριο',
    fType: 'Τύπος',
    done1eyebrow: 'Ολοκληρωμένο έργο',
    done1type: 'Ρετιρέ',
    done2type: 'Μίνι ρετιρέ',
    done2layout: 'Στούντιο',
    done3type: 'Διαμέρισμα',
    done3layout: '2 υπνοδωμάτια',
    done3alts: ['Μοντέρνα κουζίνα με εντοιχισμένο φούρνο και γυάλινες εστίες', 'Νησίδα κουζίνας με κρεμαστό φωτιστικό', 'Υπνοδωμάτιο με ανεμιστήρα οροφής και μπαλκονόπορτα', 'Δεύτερο υπνοδωμάτιο με ανεμιστήρα οροφής', 'Επιτραπέζιος νιπτήρας με ορειχάλκινη βρύση', 'Σαλόνι με μπαλκονόπορτες'],
    done3body: 'Διαμέρισμα 70 τ.μ. στον Ψυρρή, με δύο υπνοδωμάτια και μοντέρνα κουζίνα και μπάνιο.',
    done4body: 'Ανακαίνιση διαμερίσματος 55 τ.μ.',
    done4alts: ['Ανακαινισμένη κουζίνα με ντουλάπια σε απόχρωση φασκόμηλου', 'Ντουλάπια κουζίνας και επαγωγικές εστίες', 'Δωμάτιο με νέο παρκέ ψαροκόκαλο', 'Ανακαινισμένο μπάνιο με καθρέφτη με οπίσθιο φωτισμό και ντουζιέρα', 'Ντουζιέρα με σκούρα πράσινα πλακάκια'],
    done5type: 'Διαμέρισμα φιλοξενίας (Airbnb)',
    done5body: 'Κοντά στην Ακρόπολη.',
    done5alts: ['Υπνοδωμάτιο με κεφαλάρι από ρατάν και κρεμαστά φωτιστικά', 'Μπάνιο με στρογγυλό καθρέφτη με οπίσθιο φωτισμό και ντουζιέρα', 'Κουζίνα με μπλε πλακάκια και γωνιά καφέ', 'Σαλόνι με διακοσμητικά καλάθια τοίχου και ανεμιστήρα οροφής', 'Σαλόνι με γωνιακό καναπέ και ενιαία κουζίνα'],
    done6body: 'Ανακαίνιση διαμερίσματος 50 τ.μ. Μετατρέψαμε την κουζίνα σε υπνοδωμάτιο και δημιουργήσαμε δύο υπνοδωμάτια αντί για ένα.',
    done6alts: ['Κουζίνα με λευκά ντουλάπια και θέα προς το καθιστικό', 'Κουζίνα και χωλ εισόδου', 'Μπάνιο με καθρέφτη με οπίσθιο φωτισμό και κρεμαστή λεκάνη', 'Ντουζιέρα με τζάμι', 'Υπνοδωμάτιο με πόρτα μπαλκονιού και παρκέ', 'Υπνοδωμάτιο με εντοιχισμένη ντουλάπα και παρκέ'],
    done2alts: ['Καθιστικό στούντιο', 'Υπνοδωμάτιο με διπλό κρεβάτι', 'Ιδιωτική βεράντα με ξαπλώστρες και ομπρέλα', 'Πάγκος κουζίνας και φούρνος', 'Ντους βροχής στο μπάνιο'],
    done1body: 'Ρετιρέ 60 τ.μ. στην Καλλιθέα. Ήταν διαμέρισμα ενός υπνοδωματίου και δημιουργήσαμε δύο υπνοδωμάτια.',
    done1alts: ['Εντοιχισμένες ντουλάπες στο υπνοδωμάτιο', 'Κουζίνα με λευκά ντουλάπια', 'Στρογγυλός καθρέφτης με οπίσθιο φωτισμό πάνω από τον νιπτήρα', 'Μπάνιο με ντουζιέρα', 'Υπνοδωμάτιο με νέο κρεβάτι', 'Υπνοδωμάτιο με κλιματιστικό', 'Διάδρομος προς το καθιστικό', 'Ψυγείο ενσωματωμένο σε ντουλάπι'],
    fApartments: 'Διαμερίσματα',
    devBody: 'Κτίριο 350 τ.μ. στα Πετράλωνα, το οποίο θα διαιρεθεί σε 8 διαμερίσματα με υψηλής ποιότητας εκτέλεση. Στην ταράτσα θα υπάρχουν κοινόχρηστοι χώροι καθιστικού, εξοπλισμός γυμναστικής και τζακούζι. Στο κτίριο θα πωληθεί επίσης ένα διαμέρισμα Golden Visa.',
    devAlt: 'Το έργο ανάπτυξης στα Πετράλωνα',
    devAltRender: 'Οπτικοποίηση σχεδίασης του ολοκληρωμένου κτιρίου',
    devAltToday: 'Το κτίριο στα Πετράλωνα όπως είναι σήμερα',
    devAltComposite: 'Οπτικοποίηση σχεδίασης πριν και μετά',
    devCapViz: 'Οπτικοποίηση σχεδίασης',
    devCapToday: 'Το κτίριο σήμερα',
    comingSoon: 'Λεπτομέρειες σύντομα.',
    servicesHeading: 'Τι κάνουμε',
    introPhone: 'Η Raphael Group είναι εταιρεία ανάπτυξης ακινήτων στην Ελλάδα, με επίκεντρο την Αθήνα και τα περίχωρα. Μαζί μας όλα είναι απλά και προσωπικά: πείτε μας τι ψάχνετε και θα σας καθοδηγήσουμε στην πορεία.',
    services5: [
      { name: 'Ανάπτυξη έργων φιλοξενίας και κατοικίας', view: 'dev' },
      { name: 'Εντοπισμός ευκαιριών για επενδυτές', view: 'sale' },
      { name: 'Ανακαινίσεις', view: 'done' },
      { name: 'Εσωτερική διακόσμηση και styling', view: 'designs' },
      { name: 'Διαχείριση ακινήτων μακράς διάρκειας', view: 'manage' },
      { name: 'Καθοδήγηση επενδυτών', view: 'invest' },
    ],
    navManage: 'Διαχείριση ακινήτων',
    navInvest: 'Καθοδήγηση επενδυτών',
    navContact: 'Επικοινωνία',
    cpHeading: 'Επικοινωνία',
    cpSub: 'Πείτε μας τι ψάχνετε. Απαντάμε γρήγορα.',
    cpAdi: 'Adi, Ελλάδα',
    cpGuy: 'Guy, Ελλάδα',
    cpGuyWa: 'Guy, WhatsApp (Ισραήλ)',
    cpEmail: 'Email',
    cpEmailNote: 'Διεύθυνση της εταιρείας',
    cpFollow: 'Ακολουθήστε μας',
    cpPhone: 'Τηλέφωνο',
    atmosAlt: 'Φωτεινό διαμέρισμα στην Αθήνα με ζεστό styling, σχεδιασμένο από την ομάδα μας',
    manageHeading: 'Διαχείριση ακινήτων',
    manageIntro: 'Φροντίζουμε το ακίνητό σας στην Αθήνα ώστε να το κατέχετε από οπουδήποτε. Από την εύρεση του κατάλληλου ενοικιαστή έως τα καθημερινά ζητήματα, μία τοπική ομάδα επικοινωνεί με όλους τους εμπλεκόμενους.',
    investHeading: 'Καθοδήγηση επενδυτών',
    investIntro: 'Επενδύετε στην Αθήνα από το εξωτερικό; Σας καθοδηγούμε από την πρώτη αναζήτηση έως την υπογραφή στον συμβολαιογράφο.',
    manageItems: [
      { t: 'Εύρεση του κατάλληλου ενοικιαστή', d: 'Αναζητούμε αξιόπιστο ενοικιαστή για μακροχρόνια μίσθωση και σας φέρνουμε κατάλληλους υποψήφιους.' },
      { t: 'Υποστήριξη στη μίσθωση', d: 'Σας συνδέουμε με έμπιστο τοπικό δικηγόρο για ένα μισθωτήριο σύμφωνο με την ελληνική πρακτική.' },
      { t: 'Διαρκής επικοινωνία', d: 'Επικοινωνούμε τακτικά με τον ενοικιαστή και τη διαχείριση της πολυκατοικίας, ώστε να μη χρειάζεται εσείς.' },
      { t: 'Συντήρηση και επισκευές', d: 'Όταν κάτι χρειάζεται επισκευή, οι τοπικοί επαγγελματίες μας το αναλαμβάνουν γρήγορα, με τα κόστη να αντιμετωπίζονται όπως έχει συμφωνηθεί μαζί σας.' },
      { t: 'Αν ο ενοικιαστής αποχωρήσει', d: 'Βοηθούμε στην εύρεση νέου ενοικιαστή ώστε το ακίνητό σας να συνεχίζει να αποδίδει.' },
    ],
    investItems: [
      { t: 'Εύρεση της σωστής ευκαιρίας', d: 'Εντοπίζουμε και αναλύουμε ευκαιρίες σε καλές γειτονιές της Αθήνας, συγκρίνοντας τις τιμές με την αγορά και ελέγχοντας ότι ταιριάζουν στο προφίλ σας ως επενδυτή.' },
      { t: 'Καθαρά στοιχεία για την απόφασή σας', d: 'Παρουσιάζουμε τα βασικά στοιχεία και τους αριθμούς κάθε ακινήτου, ώστε να αποφασίσετε με σιγουριά.' },
      { t: 'Η τοπική ομάδα επαγγελματιών σας', d: 'Συντονίζουμε μηχανικό, δικηγόρο, συμβολαιογράφο και μεταφραστή, καλύπτοντας αυτοψία, έλεγχο κτιρίου, ΑΦΜ, τραπεζικό λογαριασμό, πληρεξούσιο και νομικό έλεγχο.' },
      { t: 'Υποστήριξη έως την υπογραφή', d: 'Είμαστε δίπλα σας μέχρι την υπογραφή του συμβολαίου πώλησης στον συμβολαιογράφο.' },
    ],
    services: [
      { name: 'Καθοδήγηση επενδυτών' },
      { name: 'Εντοπισμός ευκαιριών και πώληση ακινήτων' },
      { name: 'Ανακαινίσεις και διακόσμηση' },
    ],
    featHeading: 'Επιλεγμένα έργα',
    featSub: 'Μια επιλογή από πρόσφατες δουλειές μας',
    featDev: 'Σε ανάπτυξη',
    featDone: 'Ανακαίνιση',
    featDesign: 'Εσωτερικός σχεδιασμός',
    featPagrati: 'Παγκράτι',
    featView: 'Δείτε το έργο →',
    howHeading: 'Πώς δουλεύουμε',
    howSub: 'Μία ομάδα, τέσσερα βήματα',
    how1t: 'Εντοπισμός',
    how1b: 'Βρίσκουμε και αναλύουμε ευκαιρίες σε καλές γειτονιές της Αθήνας.',
    how2t: 'Έλεγχος',
    how2b: 'Ο δικηγόρος, ο συμβολαιογράφος και ο μηχανικός μας ελέγχουν το ακίνητο και τα έγγραφα.',
    how3t: 'Ανακαίνιση και σχεδιασμός',
    how3b: 'Η δική μας ομάδα ανακαίνισης και η σχεδιάστριά μας παραδίδουν το έτοιμο διαμέρισμα.',
    how4t: 'Διαχείριση',
    how4b: 'Μακροπρόθεσμη διαχείριση ακινήτων, ώστε να έχετε το ακίνητο από όπου κι αν βρίσκεστε.',
    contactHeading: 'Μιλήστε μαζί μας',
    contactBody: 'Πείτε μας τι ψάχνετε ή ρωτήστε για ένα ακίνητο και θα απαντήσουμε στο WhatsApp.',
    contactButton: 'Συνομιλία στο WhatsApp',
    phoneLabel: 'Τηλέφωνο',
    callButton: 'Καλέστε μας',
    consentText: "Χρησιμοποιούμε προαιρετικά cookies ανάλυσης για να κατανοούμε πώς χρησιμοποιείται ο ιστότοπος. Μπορείτε να τα αποδεχτείτε ή να τα απορρίψετε. Ο ιστότοπος λειτουργεί το ίδιο και στις δύο περιπτώσεις.",
    consentAccept: "Αποδοχή",
    consentReject: "Απόρριψη",
    mapConsentText: "Ο χάρτης φορτώνει πλακίδια από το OpenStreetMap μόνο αν επιλέξετε να τον δείτε.",
    mapLoad: "Φόρτωση χάρτη",
    consentOn: "Τα cookies analytics είναι ενεργά.",
    consentOff: "Απενεργοποίηση",
    consentSettings: 'Ρυθμίσεις cookies',
    privLink: "Απόρρητο και cookies",
    privTitle: "Απόρρητο και Cookies",
    privClose: "Κλείσιμο",
    navResults: 'Αποτελέσματα', resEyebrow: 'Απόδειξη, όχι υποσχέσεις', resHeading: 'Μια ανακαίνιση στην Καλλιθέα, σε αριθμούς', resSub: 'Ένα ολοκληρωμένο έργο, από την αρχή ως το τέλος: αγορά, ανακαίνιση, ενοικίαση και πώληση — με κάθε κόστος στο τραπέζι, ακόμη και αυτά που συνήθως παραλείπονται.', resCap: 'Διαδικασία → αποτέλεσμα. Το ίδιο διαμέρισμα, κατά την ανακαίνιση και ολοκληρωμένο.', resInvested: 'Επένδυση', resPurchase: 'Τιμή αγοράς', resReno: 'Ανακαίνιση', resCosts: 'Έξοδα συναλλαγής & επιπλέον κόστη', resTotalInv: 'Σύνολο επένδυσης', resReturned: 'Επιστροφή', resRent: 'Ενοίκιο, 700 € τον μήνα για 6 μήνες', resSale: 'Τιμή πώλησης', resTotalRet: 'Σύνολο επιστροφής', resProfit: 'Καθαρό κέρδος', resReturn: 'Επί του επενδυμένου κεφαλαίου', resMonths: '10 μήνες', resMonthsLbl: 'Από την αρχή ως το τέλος', resBuy: 'Αγορά', resRenovate: 'Ανακαίνιση', resRentStep: 'Ενοικίαση', resSell: 'Πώληση', resWorks: 'Εργασίες 31.000 €', resRentStepD: '700 € × 6 μήνες', resCta: 'Μιλήστε μαζί μας στο WhatsApp', resFine: 'Τα στοιχεία αφορούν αυτό το συγκεκριμένο ολοκληρωμένο έργο, συμπεριλαμβανομένων αγοράς, ανακαίνισης και εξόδων συναλλαγής. Τα αποτελέσματα του παρελθόντος δεν εγγυώνται μελλοντικές αποδόσεις· κάθε ακίνητο και κάθε στιγμή της αγοράς είναι διαφορετική. Με χαρά θα σας παρουσιάσουμε την πλήρη ανάλυση.', resWa: 'Γεια σας! Είδα την περίπτωση ανακαίνισης στην Καλλιθέα στον ιστότοπό σας. Θα μπορούσαμε να μιλήσουμε για ένα παρόμοιο έργο;',
    instagram: 'Instagram',
  },
  fr: {
    brandTag: 'Immobilier à Athènes',
    langLabel: 'Langue',
    navMenu: 'Menu',
    navAbout: 'Qui sommes-nous',
    navSale: 'Appartements à vendre et à louer',
    navRent: 'Appartements à louer',
    navDone: 'Portfolio de rénovations',
    navDesigns: 'Portfolio de design',
    navDev: 'Projets en développement',
    headerTitle: 'Logements et investissements au centre d’Athènes',
    headerFact: 'Athènes, Grèce',
    headerIntro: 'Raphael Group est une société de développement immobilier en Grèce, centrée sur Athènes et sa région. Avec nous, tout est simple et personnel : dites-nous ce que vous cherchez et nous vous guiderons tout au long du chemin.',
    heroAlt: 'L’Acropole d’Athènes vue de la colline de Philopappos',
    credit: 'L’Acropole vue de la colline de Philopappos. Photo : A.Savin, CC BY-SA 3.0, Wikimedia Commons.',
    listingsHeading: 'À vendre',
    catA: 'Appartements\njusqu’à 150 000 €',
    catB: 'Appartements\n150 000 €–250 000 €',
    catC: 'Immeubles et appartements premium\nà plus de 250 000 €',
    rentHeading: 'Appartements à louer',
    buildingsHeading: 'Immeubles à vendre',
    sepoliaMetro: 'À quelques minutes à pied de la station de métro Sepolia.',
    saleEyebrow: 'Appartement à vendre',
    rentEyebrow: 'Appartement à louer', rent07note: 'Eoleon 3, Ano Petralona — à 1 minute à pied du métro. 2e étage avec ascenseur, rénové il y a 5 ans, partiellement meublé.',
    buildEyebrow: 'Immeuble à vendre',
    fBeds: 'Chambres', fOutdoor: 'Extérieur', fCondition: 'État', fEstRent: 'Loyer estimé', fRent: 'Loyer', fFurnished: 'Ameublement', fFloors: 'Étages',
    _lang: 'fr',
    l1eyebrow: 'Appartement à Ambelokipi',
    l1alts: [
      'Séjour avec parquet en bâtons rompus',
      'Pièce à vivre ouvrant sur le balcon',
      'Cuisine aux meubles clairs et plan de travail noir',
      'Chambre avec porte-fenêtre sur le balcon',
      'Chambre avec placard intégré',
      'Salle de bain avec douche à l’italienne',
      'Balcon avec garde-corps en verre sur la cour',
      'Hall d’entrée et ascenseur',
    ],
    fNeigh: 'Quartier', fFloor: 'Étage', fSize: 'Surface', fLayout: 'Agencement', fAspect: 'Orientation', fPrice: 'Prix',
    layoutShared: '1 chambre et séjour',
    l1floor: '1er', l1size: '60 m²', l1aspect: 'Côté cour', l1price: '220 000 €',
    l1note: 'Immeuble entièrement rénové, intérieur et extérieur, toutes les infrastructures neuves',
    l2eyebrow: 'Appartement à Petralona',
    l2alts: [
      'Séjour avec canapé crème et table basse en verre',
      'Coin salon près de la fenêtre avec fauteuil',
      'Cuisine aux meubles blancs et plan de travail en bois',
      'Chambre avec lit en bois et mur bleu',
      'Cour arrière privative avec banc en rotin',
      'Coin salon de la cour avec deux fauteuils en rotin',
    ],
    l2floor: 'Rez-de-chaussée', l2size: '55 m²', l2price: '140 000 €',
    l2note: 'Très proche du métro. L’immeuble entier a été rénové, intérieur et extérieur. Entièrement meublé, avec une cour arrière entièrement privative, un rangement dans l’appartement et 2 climatiseurs. Actuellement loué 600 € par mois.',
    l3eyebrow: 'Appartement à Kallithea',
    l3alts: [
      'Séjour avec canapé et porte-fenêtre',
      'Séjour et salle à manger depuis l’entrée',
      'Séjour et salle à manger avec éclairage au plafond',
      'Coin repas avec suspension',
      'Cuisine aux meubles blancs et plan de travail noir',
      'Salle de bain avec miroir rond et vasque',
      'Couloir avec aperçu de la chambre',
    ],
    l3size: '54 m²', l3price: '190 000 €',
    l3note: 'Séjour côté rue et chambre côté cour. 2 balcons.',
    aboutHeading: 'À propos de nous',
    locHeading: 'Nos emplacements',
    locGo: 'Voir le projet',
    aboutBody: 'Notre équipe compte 5 ans d’expérience sur le marché immobilier grec. Nous dénichons des opportunités pour les investisseurs et disposons de notre propre équipe de rénovation. Notre équipe comprend un avocat, un notaire, un ingénieur, un architecte et un décorateur, afin que chaque étape de l’achat soit menée par un professionnel.',
    teamAlt: 'Notre équipe de rénovation sur le chantier',
    doneHeading: 'Portfolio de rénovations',
    designsHeading: 'Portfolio de design',
    designsSoon: 'Les projets de design seront ajoutés ici prochainement.',
    designEyebrow: 'Projet de design',
    designAlt: (n, i) => `${n}, photo ${i}`,
    devHeading: 'Projets en développement',
    devEyebrow: 'Projet en développement',
    fBuilding: 'Immeuble',
    fType: 'Type',
    done1eyebrow: 'Projet réalisé',
    done1type: 'Penthouse',
    done2type: 'Mini-penthouse',
    done2layout: 'Studio',
    done3type: 'Appartement',
    done3layout: '2 chambres',
    done3alts: ['Cuisine moderne avec four encastré et plaque vitrocéramique', 'Îlot de cuisine avec suspension', 'Chambre avec ventilateur de plafond et porte-fenêtre', 'Deuxième chambre avec ventilateur de plafond', 'Vasque à poser avec robinet laiton', 'Salon avec portes-fenêtres'],
    done3body: 'Appartement de 70 m² à Psyri, avec deux chambres et une cuisine et une salle de bain modernes.',
    done4body: 'Rénovation d\'un appartement de 55 m².',
    done4alts: ['Cuisine rénovée avec placards vert sauge', 'Placards de cuisine et plaque à induction', 'Pièce avec nouveau parquet en bâtons rompus', 'Salle de bain rénovée avec miroir rétroéclairé et douche', 'Douche avec carrelage vert foncé'],
    done5type: 'Location saisonnière (Airbnb)',
    done5body: 'Près de l\'Acropole.',
    done5alts: ['Chambre avec tête de lit en rotin et suspensions', 'Salle de bain avec miroir rond rétroéclairé et douche', 'Cuisine avec crédence en carreaux bleus et coin café', 'Salon avec paniers muraux et ventilateur de plafond', 'Salon avec canapé d\'angle et cuisine ouverte'],
    done6body: 'Rénovation d\'un appartement de 50 m². Nous avons transformé la cuisine en chambre et créé deux chambres au lieu d\'une.',
    done6alts: ['Cuisine avec placards blancs et vue sur le séjour', 'Cuisine et entrée', 'Salle de bain avec miroir rétroéclairé et WC suspendu', 'Douche avec paroi vitrée', 'Chambre avec porte-fenêtre et parquet', 'Chambre avec placard intégré et parquet'],
    done2alts: ['Séjour du studio', 'Chambre avec lit double', 'Terrasse privée avec transats et parasol', 'Plan de travail et four', 'Douche à effet pluie dans la salle de bain'],
    done1body: 'Un penthouse de 60 m² à Kallithea. C’était un appartement d’une chambre, et nous y avons créé deux chambres.',
    done1alts: ['Placards intégrés dans la chambre', 'Cuisine avec placards blancs', 'Miroir rond rétroéclairé au-dessus du lavabo', 'Salle de bain avec douche à l’italienne', 'Chambre avec nouveau lit', 'Chambre avec climatisation', 'Couloir vers le séjour', 'Réfrigérateur intégré au placard'],
    fApartments: 'Appartements',
    devBody: 'Un immeuble de 350 m² à Petralona, qui sera divisé en 8 appartements avec une exécution de haute qualité. Le toit disposera d’espaces de détente communs, d’équipements de fitness et d’un jacuzzi. L’immeuble comprendra également un appartement Golden Visa à vendre.',
    devAlt: 'Le projet en développement à Petralona',
    devAltRender: 'Visualisation du projet de l’immeuble fini',
    devAltToday: 'L’immeuble à Petralona tel qu’il est aujourd’hui',
    devAltComposite: 'Visualisation du projet avant et après',
    devCapViz: 'Visualisation du projet',
    devCapToday: 'L’immeuble aujourd’hui',
    comingSoon: 'Détails à venir.',
    servicesHeading: 'Ce que nous faisons',
    introPhone: 'Raphael Group est une société de développement immobilier en Grèce, centrée sur Athènes et sa région. Avec nous, tout est simple et personnel : dites-nous ce que vous cherchez et nous vous guiderons tout au long du chemin.',
    services5: [
      { name: 'Développement hôtelier et résidentiel', view: 'dev' },
      { name: 'Recherche d’opportunités pour investisseurs', view: 'sale' },
      { name: 'Rénovations', view: 'done' },
      { name: 'Design d’intérieur et stylisme', view: 'designs' },
      { name: 'Gestion locative longue durée', view: 'manage' },
      { name: 'Accompagnement des investisseurs', view: 'invest' },
    ],
    navManage: 'Gestion immobilière',
    navInvest: 'Accompagnement des investisseurs',
    navContact: 'Contact',
    cpHeading: 'Contact',
    cpSub: 'Dites-nous ce que vous cherchez. Nous répondons vite.',
    cpAdi: 'Adi, Grèce',
    cpGuy: 'Guy, Grèce',
    cpGuyWa: 'Guy, WhatsApp (Israël)',
    cpEmail: 'E-mail',
    cpEmailNote: 'Adresse de la société',
    cpFollow: 'Suivez-nous',
    cpPhone: 'Téléphone',
    atmosAlt: 'Un appartement lumineux d’Athènes, décoré avec chaleur par notre équipe',
    manageHeading: 'Gestion immobilière',
    manageIntro: 'Nous prenons soin de votre bien à Athènes pour que vous puissiez le posséder de n’importe où. De la recherche du bon locataire aux imprévus du quotidien, une équipe locale reste en contact avec tous les intervenants.',
    investHeading: 'Accompagnement des investisseurs',
    investIntro: 'Vous investissez à Athènes depuis l’étranger ? Nous vous guidons de la première recherche jusqu’à la signature chez le notaire.',
    manageItems: [
      { t: 'Trouver le bon locataire', d: 'Nous recherchons un locataire fiable pour un bail longue durée et vous présentons des candidats adaptés.' },
      { t: 'Accompagnement du bail', d: 'Nous vous mettons en relation avec un avocat local de confiance pour un bail conforme à la pratique grecque.' },
      { t: 'Communication continue', d: 'Nous restons en contact régulier avec le locataire et avec la gestion de l’immeuble, pour que vous n’ayez pas à le faire.' },
      { t: 'Entretien et réparations', d: 'Quand quelque chose doit être réparé, nos professionnels locaux s’en occupent rapidement, avec des coûts gérés comme convenu avec vous.' },
      { t: 'Si un locataire part', d: 'Nous aidons à trouver un nouveau locataire pour que votre bien continue de travailler pour vous.' },
    ],
    investItems: [
      { t: 'Trouver la bonne opportunité', d: 'Nous repérons et analysons des opportunités dans de bons quartiers d’Athènes, en comparant les prix au marché et en vérifiant qu’elles correspondent à votre profil d’investisseur.' },
      { t: 'Des données claires pour décider', d: 'Nous présentons les faits et chiffres clés de chaque bien, pour que vous décidiez en confiance.' },
      { t: 'Votre équipe de professionnels locaux', d: 'Nous coordonnons ingénieur, avocat, notaire et traducteur : inspection, vérifications du bâtiment, numéro fiscal, compte bancaire, procuration et due diligence.' },
      { t: 'Un soutien jusqu’à la signature', d: 'Nous restons à vos côtés jusqu’à la signature du contrat de vente chez le notaire.' },
    ],
    services: [
      { name: 'Accompagnement des investisseurs' },
      { name: 'Recherche d’opportunités et vente de biens' },
      { name: 'Rénovation et décoration d’intérieur' },
    ],
    featHeading: 'Projets à la une',
    featSub: 'Une sélection de nos réalisations récentes',
    featDev: 'En développement',
    featDone: 'Rénovation',
    featDesign: 'Design d’intérieur',
    featPagrati: 'Pagrati',
    featView: 'Voir le projet →',
    howHeading: 'Notre méthode',
    howSub: 'Une équipe, quatre étapes',
    how1t: 'Trouver',
    how1b: 'Nous repérons et analysons des opportunités dans les bons quartiers d’Athènes.',
    how2t: 'Vérifier',
    how2b: 'Notre avocat, notaire et ingénieur examinent le bien et les documents.',
    how3t: 'Rénover et aménager',
    how3b: 'Notre équipe de rénovation et notre designer livrent l’appartement fini.',
    how4t: 'Gérer',
    how4b: 'Gestion locative et immobilière à long terme, pour posséder depuis n’importe où.',
    contactHeading: 'Parlez-nous',
    contactBody: 'Dites-nous ce que vous cherchez ou posez une question sur un bien, nous répondons sur WhatsApp.',
    contactButton: 'Discuter sur WhatsApp',
    phoneLabel: 'Téléphone',
    callButton: 'Appelez-nous',
    consentText: "Nous utilisons des cookies d’analyse facultatifs pour comprendre comment le site est utilisé. Vous pouvez les accepter ou les refuser. Le site fonctionne de la même façon dans les deux cas.",
    consentAccept: "Accepter",
    consentReject: "Refuser",
    mapConsentText: "La carte charge des tuiles OpenStreetMap uniquement si vous choisissez de l’afficher.",
    mapLoad: "Charger la carte",
    consentOn: "Les cookies d’analyse sont activés.",
    consentOff: "Désactiver",
    consentSettings: 'Paramètres des cookies',
    privLink: "Confidentialité et cookies",
    privTitle: "Confidentialité et cookies",
    privClose: "Fermer",
    navResults: 'Résultats', resEyebrow: 'Des preuves, pas des promesses', resHeading: 'Une rénovation à Kallithea, en chiffres', resSub: 'Un projet terminé, du début à la fin : acheté, rénové, loué et vendu — avec tous les coûts sur la table, y compris ceux que l’on omet habituellement.', resCap: 'Processus → résultat. Le même appartement, pendant la rénovation et terminé.', resInvested: 'Investi', resPurchase: 'Prix d’achat', resReno: 'Rénovation', resCosts: 'Frais de transaction et coûts supplémentaires', resTotalInv: 'Total investi', resReturned: 'Récupéré', resRent: 'Loyer, 700 € par mois pendant 6 mois', resSale: 'Prix de vente', resTotalRet: 'Total récupéré', resProfit: 'Bénéfice net', resReturn: 'Sur le capital investi', resMonths: '10 mois', resMonthsLbl: 'Du début à la fin', resBuy: 'Acheter', resRenovate: 'Rénover', resRentStep: 'Louer', resSell: 'Vendre', resWorks: 'Travaux 31 000 €', resRentStepD: '700 € × 6 mois', resCta: 'Parlez-nous sur WhatsApp', resFine: 'Ces chiffres concernent ce projet terminé précis, achat, rénovation et frais de transaction inclus. Les résultats passés ne garantissent pas les rendements futurs ; chaque bien et chaque moment de marché est différent. Nous vous présenterons volontiers le détail complet.', resWa: 'Bonjour ! J’ai vu le cas de rénovation à Kallithea sur votre site. Pourrions-nous parler d’un projet similaire ?',
    instagram: 'Instagram',
  },
};

// German and Russian UI (added 2026-12-22). Keys not listed fall back to English
// (mainly photo alt texts); all visible UI, cards and WhatsApp text are translated.
T.de = Object.assign({}, T.en, {
  _lang: 'de', brandTag: 'Immobilien in Athen', langLabel: 'Sprache', navMenu: 'Menü',
  navAbout: 'Über uns', navSale: 'Wohnungen zum Verkauf und zur Miete', navRent: 'Wohnungen zur Miete',
  navDone: 'Renovierungsportfolio', navDesigns: 'Designportfolio', navDev: 'Projekte in Entwicklung',
  headerTitle: 'Wohnen und Investieren im Zentrum Athens', headerFact: 'Athen, Griechenland',
  headerIntro: 'Raphael Group ist ein Immobilienentwicklungsunternehmen in Griechenland mit Schwerpunkt Athen und Umgebung. Bei uns ist alles einfach und persönlich: Sagen Sie uns, was Sie suchen, und wir begleiten Sie auf dem Weg.',
  heroAlt: 'Die Akropolis von Athen vom Philopappos-Hügel aus gesehen',
  credit: 'Akropolis vom Philopappos-Hügel. Foto: A.Savin, CC BY-SA 3.0, via Wikimedia Commons.',
  listingsHeading: 'Zum Verkauf', catA: 'Wohnungen\nbis 150.000 €', catB: 'Wohnungen\n150.000–250.000 €',
  catC: 'Gebäude und Premiumwohnungen\nüber 250.000 €', rentHeading: 'Wohnungen zur Miete',
  buildingsHeading: 'Gebäude zum Verkauf', sepoliaMetro: 'Wenige Gehminuten von der Metrostation Sepolia.',
  saleEyebrow: 'Wohnung zum Verkauf', rentEyebrow: 'Wohnung zur Miete', rent07note: 'Eoleon 3, Ano Petralona — 1 Gehminute zur Metro. 2. Stock mit Aufzug, vor 5 Jahren renoviert, teilmöbliert.', buildEyebrow: 'Gebäude zum Verkauf',
  fBeds: 'Schlafzimmer', fOutdoor: 'Außenbereich', fCondition: 'Zustand', fEstRent: 'Geschätzte Miete',
  fRent: 'Miete', fFurnished: 'Möblierung', fFloors: 'Etagen', fNeigh: 'Stadtteil', fFloor: 'Etage',
  fSize: 'Größe', fLayout: 'Grundriss', fAspect: 'Ausrichtung', fPrice: 'Preis',
  layoutShared: '1 Schlafzimmer + Wohnzimmer', l1floor: '1. Stock', l1aspect: 'Zum Hof',
  l1eyebrow: 'Wohnung in Ambelokipi', l1note: 'Gesamtes Gebäude innen und außen renoviert, alle Installationen neu',
  l2eyebrow: 'Wohnung in Petralona', l2floor: 'Erdgeschoss',
  l2note: 'Sehr nah an der Metro. Das gesamte Gebäude wurde innen und außen renoviert. Voll möbliert, mit privatem Hof, Abstellraum in der Wohnung und 2 Klimaanlagen. Derzeit für 600 € pro Monat vermietet.',
  l3eyebrow: 'Wohnung in Kallithea', l3note: 'Wohnzimmer zur Straße, Schlafzimmer zum Hof. 2 Balkone.',
  aboutHeading: 'Über uns', locHeading: 'Unsere Standorte', locGo: 'Zum Projekt',
  aboutBody: 'Unser Team hat 5 Jahre Erfahrung auf dem griechischen Immobilienmarkt. Wir finden Deals für Investoren und haben ein eigenes Renovierungsteam. Zu unserem Team gehören ein Anwalt, ein Notar, ein Ingenieur, ein Architekt und ein Designer, sodass jede Phase des Kaufs von einem Profi begleitet wird.',
  teamAlt: 'Unser Renovierungsteam vor Ort', doneHeading: 'Renovierungsportfolio', designsHeading: 'Designportfolio',
  designsSoon: 'Designprojekte werden hier bald hinzugefügt.', designEyebrow: 'Designprojekt',
  designAlt: (n, i) => `${n}, Foto ${i}`, devHeading: 'Projekte in Entwicklung', devEyebrow: 'Entwicklungsprojekt',
  fBuilding: 'Gebäude', fType: 'Typ', done1eyebrow: 'Abgeschlossenes Projekt', done1type: 'Penthouse',
  done2type: 'Mini-Penthouse', done2layout: 'Studio', done3type: 'Wohnung', done3layout: '2 Schlafzimmer',
  done3body: 'Eine 70 m² Wohnung in Psyri mit zwei Schlafzimmern und moderner Küche und Bad.',
  done4body: 'Renovierung einer 55 m² Wohnung.', done5type: 'Ferienwohnung (Airbnb)', done5body: 'Nahe der Akropolis.',
  done6body: 'Renovierung einer 50 m² Wohnung. Wir haben die Küche in ein Schlafzimmer verwandelt und zwei Schlafzimmer statt einem geschaffen.',
  done1body: 'Ein 60 m² Penthouse in Kallithea. Es war eine Ein-Schlafzimmer-Wohnung, und wir haben zwei Schlafzimmer geschaffen.',
  fApartments: 'Wohnungen',
  devBody: 'Ein 350 m² Gebäude in Petralona, das in 8 Wohnungen mit hochwertiger Ausführung aufgeteilt wird. Auf dem Dach wird es gemeinsame Sitzbereiche, Fitnessgeräte und einen Whirlpool geben. Das Gebäude wird auch eine Golden-Visa-Wohnung zum Verkauf enthalten.',
  devAlt: 'Das Entwicklungsprojekt in Petralona', devAltRender: 'Designvisualisierung des fertigen Gebäudes',
  devAltToday: 'Das Gebäude in Petralona heute', devAltComposite: 'Vorher-Nachher-Designvisualisierung',
  devCapViz: 'Designvisualisierung', devCapToday: 'Das Gebäude heute', comingSoon: 'Details folgen bald.',
  servicesHeading: 'Was wir tun',
  introPhone: 'Raphael Group ist ein Immobilienentwicklungsunternehmen in Griechenland mit Schwerpunkt Athen und Umgebung. Bei uns ist alles einfach und persönlich: Sagen Sie uns, was Sie suchen, und wir begleiten Sie auf dem Weg.',
  services5: [
    { name: 'Hospitality- und Wohnentwicklung', view: 'dev' }, { name: 'Deal-Sourcing für Investoren', view: 'sale' },
    { name: 'Renovierungen', view: 'done' }, { name: 'Interior Design und Styling', view: 'designs' },
    { name: 'Langfristige Immobilienverwaltung', view: 'manage' }, { name: 'Investorenbetreuung', view: 'invest' }],
  navManage: 'Immobilienverwaltung', navInvest: 'Investorenbetreuung', navContact: 'Kontakt',
  cpHeading: 'Kontakt', cpSub: 'Sagen Sie uns, was Sie suchen. Wir antworten schnell.',
  cpAdi: 'Adi, Griechenland', cpGuy: 'Guy, Griechenland', cpGuyWa: 'Guy, WhatsApp (Israel)',
  cpEmail: 'E-Mail', cpEmailNote: 'Firmenadresse', cpFollow: 'Folgen Sie uns', cpPhone: 'Telefon',
  atmosAlt: 'Eine helle, warm gestaltete Athener Wohnung unseres Teams',
  manageHeading: 'Immobilienverwaltung',
  manageIntro: 'Wir kümmern uns um Ihre Immobilie in Athen, damit Sie sie von überall besitzen können. Von der Suche nach dem richtigen Mieter bis zu Alltagsfragen bleibt ein lokales Team mit allen Beteiligten in Kontakt.',
  investHeading: 'Investorenbetreuung',
  investIntro: 'Investieren in Athen aus dem Ausland? Wir begleiten Sie von der ersten Suche bis zur Unterschrift beim Notar.',
  manageItems: [
    { t: 'Den richtigen Mieter finden', d: 'Wir suchen einen zuverlässigen Mieter für einen langfristigen Vertrag und stellen Ihnen geeignete Kandidaten vor.' },
    { t: 'Mietvertrag', d: 'Wir verbinden Sie mit einem vertrauenswürdigen lokalen Anwalt für einen Mietvertrag nach griechischer Praxis.' },
    { t: 'Laufende Kommunikation', d: 'Wir bleiben in regelmäßigem Kontakt mit Ihrem Mieter und der Hausverwaltung, damit Sie es nicht müssen.' },
    { t: 'Wartung und Reparaturen', d: 'Wenn etwas repariert werden muss, kümmern sich unsere lokalen Profis schnell darum, Kosten wie mit Ihnen vereinbart.' },
    { t: 'Wenn ein Mieter auszieht', d: 'Wir helfen, einen Ersatzmieter zu finden, damit Ihre Immobilie weiter für Sie arbeitet.' }],
  investItems: [
    { t: 'Den richtigen Deal finden', d: 'Wir finden und analysieren Chancen in guten Athener Stadtteilen, vergleichen Preise mit dem Markt und prüfen, ob jede zu Ihrem Investorenprofil passt.' },
    { t: 'Klare Daten für Ihre Entscheidung', d: 'Wir präsentieren die wichtigsten Fakten und Zahlen jeder Immobilie, damit Sie sicher entscheiden können.' },
    { t: 'Ihr lokales Profi-Team', d: 'Wir koordinieren Ingenieur, Anwalt, Notar und Übersetzer: Besichtigung, Gebäudeprüfung, Steuernummer, Bankkonto, Vollmacht und Due Diligence.' },
    { t: 'Begleitung bis zur Unterschrift', d: 'Wir bleiben an Ihrer Seite, bis der Kaufvertrag beim Notar unterschrieben ist.' }],
  services: [{ name: 'Investorenbetreuung' }, { name: 'Deal-Sourcing und Immobilienverkauf' }, { name: 'Renovierung und Interior Design' }],
  featHeading: 'Ausgewählte Projekte', featSub: 'Eine Auswahl unserer aktuellen Arbeit',
  featDev: 'In Entwicklung', featDone: 'Renovierung', featDesign: 'Interior Design', featView: 'Projekt ansehen →',
  howHeading: 'So arbeiten wir', howSub: 'Ein Team, vier Schritte',
  how1t: 'Finden', how1b: 'Wir finden und analysieren Chancen in guten Athener Stadtteilen.',
  how2t: 'Prüfen', how2b: 'Unser Anwalt, Notar und Ingenieur prüfen Immobilie und Unterlagen.',
  how3t: 'Renovieren und gestalten', how3b: 'Unser eigenes Renovierungsteam und unser Designer liefern die fertige Wohnung.',
  how4t: 'Verwalten', how4b: 'Langfristige Immobilienverwaltung, damit Sie von überall besitzen können.',
  contactHeading: 'Sprechen Sie mit uns',
  contactBody: 'Sagen Sie uns, was Sie suchen, oder fragen Sie zu einem Angebot — wir antworten auf WhatsApp.',
  contactButton: 'Auf WhatsApp chatten', phoneLabel: 'Telefon', callButton: 'Rufen Sie uns an',
  consentText: 'Wir verwenden optionale Analyse-Cookies, um zu verstehen, wie die Website genutzt wird. Sie können sie akzeptieren oder ablehnen; die Website funktioniert in beiden Fällen gleich.',
  consentAccept: 'Akzeptieren', consentReject: 'Ablehnen',
  mapConsentText: 'Die Karte lädt Kartenkacheln von OpenStreetMap nur, wenn Sie sie ansehen möchten.',
  mapLoad: 'Karte laden', consentOn: 'Analyse-Cookies sind aktiv.', consentOff: 'Ausschalten',
  consentSettings: 'Cookie-Einstellungen', privLink: 'Datenschutz und Cookies',
  privTitle: 'Datenschutz und Cookies', privClose: 'Schließen',
});
T.ru = Object.assign({}, T.en, {
  _lang: 'ru', brandTag: 'Недвижимость в Афинах', langLabel: 'Язык', navMenu: 'Меню',
  navAbout: 'О нас', navSale: 'Квартиры на продажу и в аренду', navRent: 'Квартиры в аренду',
  navDone: 'Портфолио ремонтов', navDesigns: 'Портфолио дизайна', navDev: 'Проекты в разработке',
  headerTitle: 'Жильё и инвестиции в центре Афин', headerFact: 'Афины, Греция',
  headerIntro: 'Raphael Group — компания по развитию недвижимости в Греции с фокусом на Афины и окрестности. У нас всё просто и лично: расскажите, что вы ищете, и мы проведём вас по всему пути.',
  heroAlt: 'Акрополь Афин с холма Филопаппу',
  credit: 'Акрополь с холма Филопаппу. Фото: A.Savin, CC BY-SA 3.0, Wikimedia Commons.',
  listingsHeading: 'На продажу', catA: 'Квартиры\nдо 150 000 €', catB: 'Квартиры\n150 000–250 000 €',
  catC: 'Здания и премиальные квартиры\nсвыше 250 000 €', rentHeading: 'Квартиры в аренду',
  buildingsHeading: 'Здания на продажу', sepoliaMetro: 'Несколько минут пешком от станции метро Sepolia.',
  saleEyebrow: 'Квартира на продажу', rentEyebrow: 'Квартира в аренду', rent07note: 'Eoleon 3, Ано-Петралона — 1 минута пешком до метро. 2-й этаж с лифтом, ремонт 5 лет назад, частично с мебелью.', buildEyebrow: 'Здание на продажу',
  fBeds: 'Спальни', fOutdoor: 'Открытое пространство', fCondition: 'Состояние', fEstRent: 'Оценочная аренда',
  fRent: 'Аренда', fFurnished: 'Мебель', fFloors: 'Этажи', fNeigh: 'Район', fFloor: 'Этаж',
  fSize: 'Площадь', fLayout: 'Планировка', fAspect: 'Ориентация', fPrice: 'Цена',
  layoutShared: '1 спальня + гостиная', l1floor: '2-й этаж', l1aspect: 'Во двор',
  l1eyebrow: 'Квартира в Амбелокипи', l1note: 'Всё здание отремонтировано внутри и снаружи, все коммуникации новые',
  l2eyebrow: 'Квартира в Петралона', l2floor: '1-й этаж',
  l2note: 'Очень близко к метро. Всё здание отремонтировано внутри и снаружи. Полностью меблирована, частный двор, кладовая в квартире и 2 кондиционера. Сейчас сдаётся за 600 € в месяц.',
  l3eyebrow: 'Квартира в Каллифее', l3note: 'Гостиная на улицу, спальня во двор. 2 балкона.',
  aboutHeading: 'О нас', locHeading: 'Наши объекты', locGo: 'К проекту',
  aboutBody: 'У нашей команды 5 лет опыта на греческом рынке недвижимости. Мы находим сделки для инвесторов и у нас своя ремонтная команда. В команде юрист, нотариус, инженер, архитектор и дизайнер, поэтому каждый этап покупки ведёт профессионал.',
  teamAlt: 'Наша ремонтная команда на объекте', doneHeading: 'Портфолио ремонтов', designsHeading: 'Портфолио дизайна',
  designsSoon: 'Дизайн-проекты скоро появятся здесь.', designEyebrow: 'Дизайн-проект',
  designAlt: (n, i) => `${n}, фото ${i}`, devHeading: 'Проекты в разработке', devEyebrow: 'Проект развития',
  fBuilding: 'Здание', fType: 'Тип', done1eyebrow: 'Завершённый проект', done1type: 'Пентхаус',
  done2type: 'Мини-пентхаус', done2layout: 'Студия', done3type: 'Квартира', done3layout: '2 спальни',
  done3body: 'Квартира 70 м² в Псири с двумя спальнями, современной кухней и ванной.',
  done4body: 'Ремонт квартиры 55 м².', done5type: 'Квартира для гостей (Airbnb)', done5body: 'Рядом с Акрополем.',
  done6body: 'Ремонт квартиры 50 м². Мы превратили кухню в спальню и сделали две спальни вместо одной.',
  done1body: 'Пентхаус 60 м² в Каллифее. Была квартира с одной спальней, мы сделали две.',
  fApartments: 'Квартиры',
  devBody: 'Здание 350 м² в Петралона, которое будет разделено на 8 квартир с качественной отделкой. На крыше будут общие зоны отдыха, тренажёры и джакузи. В здании также будет одна квартира Golden Visa на продажу.',
  devAlt: 'Проект развития в Петралона', devAltRender: 'Визуализация готового здания',
  devAltToday: 'Здание в Петралона сегодня', devAltComposite: 'Визуализация до и после',
  devCapViz: 'Визуализация дизайна', devCapToday: 'Здание сегодня', comingSoon: 'Подробности скоро.',
  servicesHeading: 'Чем мы занимаемся',
  introPhone: 'Raphael Group — компания по развитию недвижимости в Греции с фокусом на Афины и окрестности. У нас всё просто и лично: расскажите, что вы ищете, и мы проведём вас по всему пути.',
  services5: [
    { name: 'Гостиничное и жилое развитие', view: 'dev' }, { name: 'Поиск сделок для инвесторов', view: 'sale' },
    { name: 'Ремонты', view: 'done' }, { name: 'Дизайн интерьера', view: 'designs' },
    { name: 'Долгосрочное управление недвижимостью', view: 'manage' }, { name: 'Сопровождение инвесторов', view: 'invest' }],
  navManage: 'Управление недвижимостью', navInvest: 'Сопровождение инвесторов', navContact: 'Контакты',
  cpHeading: 'Контакты', cpSub: 'Расскажите, что вы ищете. Отвечаем быстро.',
  cpAdi: 'Ади, Греция', cpGuy: 'Гай, Греция', cpGuyWa: 'Гай, WhatsApp (Израиль)',
  cpEmail: 'Эл. почта', cpEmailNote: 'Адрес компании', cpFollow: 'Мы в соцсетях', cpPhone: 'Телефон',
  atmosAlt: 'Светлая, тёпло оформленная афинская квартира нашей команды',
  manageHeading: 'Управление недвижимостью',
  manageIntro: 'Мы заботимся о вашей недвижимости в Афинах, чтобы вы могли владеть ею из любой точки мира. От поиска арендатора до повседневных вопросов одна местная команда на связи со всеми.',
  investHeading: 'Сопровождение инвесторов',
  investIntro: 'Инвестируете в Афины из-за рубежа? Мы ведём вас от первого поиска до подписания у нотариуса.',
  manageItems: [
    { t: 'Поиск арендатора', d: 'Ищем надёжного арендатора на долгосрочный договор и предлагаем подходящих кандидатов.' },
    { t: 'Договор аренды', d: 'Связываем вас с проверенным местным юристом для договора по греческой практике.' },
    { t: 'Постоянная связь', d: 'Мы регулярно общаемся с арендатором и управляющей компанией здания, чтобы вам не приходилось.' },
    { t: 'Обслуживание и ремонт', d: 'Если что-то нужно починить, наши местные специалисты быстро всё сделают, расходы — как согласовано с вами.' },
    { t: 'Если арендатор съезжает', d: 'Помогаем найти нового арендатора, чтобы недвижимость продолжала работать на вас.' }],
  investItems: [
    { t: 'Поиск сделки', d: 'Находим и анализируем возможности в хороших районах Афин, сравниваем цены с рынком и проверяем соответствие вашему профилю инвестора.' },
    { t: 'Прозрачные данные', d: 'Показываем ключевые факты и цифры по каждому объекту, чтобы вы принимали решение уверенно.' },
    { t: 'Ваша местная команда', d: 'Координируем инженера, юриста, нотариуса и переводчика: осмотр, проверка здания, налоговый номер, банковский счёт, доверенность и due diligence.' },
    { t: 'До подписания', d: 'Мы рядом до подписания договора купли-продажи у нотариуса.' }],
  services: [{ name: 'Сопровождение инвесторов' }, { name: 'Поиск сделок и продажа недвижимости' }, { name: 'Ремонт и дизайн интерьера' }],
  featHeading: 'Избранные проекты', featSub: 'Выборка наших недавних работ',
  featDev: 'В разработке', featDone: 'Ремонт', featDesign: 'Дизайн интерьера', featView: 'Смотреть проект →',
  howHeading: 'Как мы работаем', howSub: 'Одна команда, четыре шага',
  how1t: 'Найти', how1b: 'Находим и анализируем возможности в хороших районах Афин.',
  how2t: 'Проверить', how2b: 'Наши юрист, нотариус и инженер проверяют объект и документы.',
  how3t: 'Отремонтировать и оформить', how3b: 'Наша ремонтная команда и дизайнер сдают готовую квартиру.',
  how4t: 'Управлять', how4b: 'Долгосрочное управление, чтобы вы владели из любой точки мира.',
  contactHeading: 'Поговорим',
  contactBody: 'Расскажите, что вы ищете, или спросите об объявлении — ответим в WhatsApp.',
  contactButton: 'Написать в WhatsApp', phoneLabel: 'Телефон', callButton: 'Позвонить нам',
  consentText: 'Мы используем необязательные аналитические cookies, чтобы понимать, как используется сайт. Вы можете принять или отклонить их; сайт работает одинаково в обоих случаях.',
  consentAccept: 'Принять', consentReject: 'Отклонить',
  mapConsentText: 'Карта загружает тайлы OpenStreetMap, только если вы выберете её просмотр.',
  mapLoad: 'Загрузить карту', consentOn: 'Аналитические cookies включены.', consentOff: 'Выключить',
  consentSettings: 'Настройки cookies', privLink: 'Конфиденциальность и cookies',
  privTitle: 'Конфиденциальность и cookies', privClose: 'Закрыть',
});

Object.assign(T.de, { navResults: 'Ergebnisse', resEyebrow: 'Beweise statt Versprechen', resHeading: 'Eine Renovierung in Kallithea, in Zahlen', resSub: 'Ein abgeschlossenes Projekt von Anfang bis Ende: gekauft, renoviert, vermietet und verkauft — mit allen Kosten auf dem Tisch, auch denen, die sonst weggelassen werden.', resCap: 'Prozess → Ergebnis. Dieselbe Wohnung, während der Renovierung und fertig.', resInvested: 'Investiert', resPurchase: 'Kaufpreis', resReno: 'Renovierung', resCosts: 'Transaktions- und Zusatzkosten', resTotalInv: 'Gesamtinvestition', resReturned: 'Zurückgeflossen', resRent: 'Miete, 700 € pro Monat für 6 Monate', resSale: 'Verkaufspreis', resTotalRet: 'Gesamtrückfluss', resProfit: 'Nettogewinn', resReturn: 'Auf das investierte Kapital', resMonths: '10 Mon.', resMonthsLbl: 'Von Anfang bis Ende', resBuy: 'Kaufen', resRenovate: 'Renovieren', resRentStep: 'Vermieten', resSell: 'Verkaufen', resWorks: 'Arbeiten 31.000 €', resRentStepD: '700 € × 6 Monate', resCta: 'Sprechen Sie mit uns auf WhatsApp', resFine: 'Die Zahlen stammen aus diesem konkreten abgeschlossenen Projekt, einschließlich Kauf, Renovierung und Transaktionskosten. Vergangene Ergebnisse garantieren keine künftigen Renditen; jede Immobilie und jeder Marktzeitpunkt ist anders. Gerne gehen wir die vollständige Aufstellung mit Ihnen durch.', resWa: 'Hallo! Ich habe den Renovierungsfall in Kallithea auf Ihrer Website gesehen. Könnten wir über ein ähnliches Projekt sprechen?' });
Object.assign(T.ru, { navResults: 'Результаты', resEyebrow: 'Доказательства, а не обещания', resHeading: 'Ремонт в Каллифее в цифрах', resSub: 'Один завершённый проект от начала до конца: куплен, отремонтирован, сдан в аренду и продан — со всеми расходами на столе, включая те, о которых обычно умалчивают.', resCap: 'Процесс → результат. Одна и та же квартира во время ремонта и после.', resInvested: 'Вложено', resPurchase: 'Цена покупки', resReno: 'Ремонт', resCosts: 'Расходы по сделке и дополнительные затраты', resTotalInv: 'Всего вложено', resReturned: 'Возвращено', resRent: 'Аренда, 700 € в месяц в течение 6 месяцев', resSale: 'Цена продажи', resTotalRet: 'Всего возвращено', resProfit: 'Чистая прибыль', resReturn: 'На вложенный капитал', resMonths: '10 мес.', resMonthsLbl: 'От начала до конца', resBuy: 'Покупка', resRenovate: 'Ремонт', resRentStep: 'Аренда', resSell: 'Продажа', resWorks: 'Работы 31 000 €', resRentStepD: '700 € × 6 месяцев', resCta: 'Написать нам в WhatsApp', resFine: 'Цифры относятся к этому конкретному завершённому проекту, включая покупку, ремонт и расходы по сделке. Прошлые результаты не гарантируют будущую доходность; каждый объект и момент рынка различны. С радостью покажем вам полную разбивку.', resWa: 'Здравствуйте! Я видел кейс ремонта в Каллифее на вашем сайте. Можем обсудить похожий проект?' });
let lang = (new URLSearchParams(location.search).get('lang') || 'en');
if (!T[lang]) lang = 'en';  // unknown or removed languages (e.g. he) fall back to English

function t(key) { return T[lang][key]; }

function render() {
  const dir = 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  const _rw=document.getElementById('resWa'); if(_rw) _rw.href='https://wa.me/972507555439?text='+encodeURIComponent(t('resWa')||'');
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  const GENERIC_WA = { en: 'Hi! I\u2019m interested in properties in Athens. Could you send me more details?', el: '\u0393\u03b5\u03b9\u03b1 \u03c3\u03b1\u03c2! \u0395\u03bd\u03b4\u03b9\u03b1\u03c6\u03ad\u03c1\u03bf\u03bc\u03b1\u03b9 \u03b3\u03b9\u03b1 \u03b1\u03ba\u03af\u03bd\u03b7\u03c4\u03b1 \u03c3\u03c4\u03b7\u03bd \u0391\u03b8\u03ae\u03bd\u03b1. \u039c\u03c0\u03bf\u03c1\u03b5\u03af\u03c4\u03b5 \u03bd\u03b1 \u03bc\u03bf\u03c5 \u03c3\u03c4\u03b5\u03af\u03bb\u03b5\u03c4\u03b5 \u03c0\u03b5\u03c1\u03b9\u03c3\u03c3\u03cc\u03c4\u03b5\u03c1\u03b5\u03c2 \u03bb\u03b5\u03c0\u03c4\u03bf\u03bc\u03ad\u03c1\u03b5\u03b9\u03b5\u03c2;', fr: 'Bonjour ! Je suis int\u00e9ress\u00e9 par des biens \u00e0 Ath\u00e8nes. Pourriez-vous m\u2019envoyer plus de d\u00e9tails ?' };
  document.querySelectorAll('a[href^="https://wa.me/972507555439"]').forEach(a => {
    if (!a.classList.contains('interest')) a.href = 'https://wa.me/972507555439?text=' + encodeURIComponent(GENERIC_WA[lang] || GENERIC_WA.en);
  });
  if (window.privRender) window.privRender();
  document.querySelectorAll('#team-collage img').forEach(img => {
    if (!img.dataset.lb) { img.dataset.lb = '1'; img.addEventListener('click', () => openLightbox(img.src, img.alt)); }
  });

  document.querySelectorAll('#langbtns button, #menulang button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  function buildCard(item, idx, linkable) {
    const card = document.createElement('article');
    card.className = 'card';

    const head = document.createElement('div');
    head.className = 'cardhead';
    const num = document.createElement('span'); num.className = 'cardnum'; num.textContent = idx + 1;
    const eyebrow = document.createElement('span'); eyebrow.className = 'eyebrow'; eyebrow.textContent = t(item.eyebrowKey);
    head.appendChild(num); head.appendChild(eyebrow);
    card.appendChild(head);

    const title = document.createElement('h3');
    title.className = 'cardtitle';
    if (linkable) {
      const ta = document.createElement('a');
      ta.href = propUrl(item.dir); ta.target = '_blank'; ta.rel = 'noopener'; ta.textContent = item.title;
      title.appendChild(ta);
      card.classList.add('linkable');
      card.addEventListener('click', e => {
        if (e.target.closest('img, button, a')) return;
        window.open(propUrl(item.dir), '_blank', 'noopener');
      });
    } else title.textContent = item.title;
    card.appendChild(title);

    if (item.photos.length) {
      const carousel = document.createElement('div');
      carousel.className = 'carousel';
      const track = document.createElement('div');
      track.className = 'track';
      const altList = item.alts ? (item.alts[lang] || item.alts.en) : (typeof t(item.altsKey) === 'function' ? item.photos.map((_, i) => t(item.altsKey)(item.altsTitle, i + 1)) : t(item.altsKey));
      altList.forEach((alt, i) => {
        const img = document.createElement('img');
        img.loading = 'lazy'; img.decoding = 'async';
        const photoDir = item.photoDir ?? item.dir;
        img.src = (item.dir === 'rent07' && window.RENT07_PHOTOS && window.RENT07_PHOTOS[i]) ? window.RENT07_PHOTOS[i] : (item.dir === 'sale14' && window.SALE14_PHOTOS && window.SALE14_PHOTOS[i]) ? window.SALE14_PHOTOS[i] : (item.dir === 'sale13' && window.SALE13_PHOTOS && window.SALE13_PHOTOS[i]) ? window.SALE13_PHOTOS[i] : 'photos/' + (photoDir ? photoDir + '/' : '') + item.photos[i] + '.jpg';
        img.alt = alt;
        img.addEventListener('click', () => openLightbox(img.src, img.alt));
        const markLand = () => { if (img.naturalWidth > img.naturalHeight) img.classList.add('land'); updateCarButtons(track); };
        img.addEventListener('load', markLand);
        if (img.complete && img.naturalWidth) markLand();
        track.appendChild(img);
      });
      const prev = document.createElement('button');
      prev.type = 'button'; prev.className = 'carbtn prev'; prev.setAttribute('aria-label', 'Previous photo');
      prev.innerHTML = '&#8249;';
      const next = document.createElement('button');
      next.type = 'button'; next.className = 'carbtn next'; next.setAttribute('aria-label', 'Next photo');
      next.innerHTML = '&#8250;';
      prev.addEventListener('click', () => scrollTrack(track, -1));
      next.addEventListener('click', () => scrollTrack(track, 1));
      track.addEventListener('scroll', () => updateCarButtons(track));
      carousel.appendChild(track); carousel.appendChild(prev); carousel.appendChild(next);
      card.appendChild(carousel);
      requestAnimationFrame(() => updateCarButtons(track));
    }

    const facts = document.createElement('dl');
    facts.className = 'facts';
    item.facts(T[lang]).forEach(([k, v]) => {
      const row = document.createElement('div');
      row.className = 'frow';
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      row.appendChild(dt); row.appendChild(dd);
      facts.appendChild(row);
    });
    card.appendChild(facts);

    if (item.noteKey) {
      const note = document.createElement('p');
      note.textContent = t(item.noteKey);
      card.appendChild(note);
    }


    return card;
  }

  const WA_NUMBER = '972507555439';
  const INTEREST = {
    en: { btn: "I'm interested", apt: (h, p) => 'Hi! I saw the listing for the apartment in ' + h + ' at the price ' + p + ", I'd love to hear more details.", bldg: (h, p) => 'Hi! I saw the listing for the building in ' + h + ' at the price ' + p + ", I'd love to hear more details." },
    el: { btn: 'Ενδιαφέρομαι', apt: (h, p) => 'Γεια σας! Είδα την αγγελία για το διαμέρισμα στην περιοχή ' + h + ' με τιμή ' + p + ', θα ήθελα να μάθω περισσότερες λεπτομέρειες.', bldg: (h, p) => 'Γεια σας! Είδα την αγγελία για το κτίριο στην περιοχή ' + h + ' με τιμή ' + p + ', θα ήθελα να μάθω περισσότερες λεπτομέρειες.' },
    fr: { btn: 'Ça m’intéresse', apt: (h, p) => 'Bonjour ! J’ai vu l’annonce de l’appartement à ' + h + ' au prix de ' + p + ', j’aimerais en savoir plus.', bldg: (h, p) => 'Bonjour ! J’ai vu l’annonce du bâtiment à ' + h + ' au prix de ' + p + ', j’aimerais en savoir plus.' },
    de: { btn: 'Ich bin interessiert', apt: (h, p) => 'Hallo! Ich habe die Anzeige für die Wohnung in ' + h + ' zum Preis von ' + p + ' gesehen und würde gerne mehr erfahren.', bldg: (h, p) => 'Hallo! Ich habe die Anzeige für das Gebäude in ' + h + ' zum Preis von ' + p + ' gesehen und würde gerne mehr erfahren.' },
    ru: { btn: 'Мне интересно', apt: (h, p) => 'Здравствуйте! Я видел(а) объявление о квартире в районе ' + h + ' по цене ' + p + ', хотел(а) бы узнать подробности.', bldg: (h, p) => 'Здравствуйте! Я видел(а) объявление о здании в районе ' + h + ' по цене ' + p + ', хотел(а) бы узнать подробности.' },
  };
  function addInterest(card, item, kind) {
    const rows = item.facts(T[lang]);
    const hood = rows[0][1];
    const priceRow = rows.find(r => r[0] === T[lang].fPrice || r[0] === T[lang].fRent);
    const price = priceRow ? priceRow[1] : rows[rows.length - 1][1];
    const L = INTEREST[lang];
    const a = document.createElement('a');
    a.className = 'interest';
    a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(L[kind](hood, price));
    a.target = '_blank'; a.rel = 'noopener';
    a.textContent = L.btn;
    card.appendChild(a);
  }

  SECTIONS.forEach(sec => {
    const wrap = document.getElementById(sec.target);
    wrap.innerHTML = '';
    const groups = sec.groups.filter(g => g.items.length);
    if (!groups.length) return;
    const h = document.createElement('h2');
    h.textContent = t(sec.headingKey);
    wrap.appendChild(h);
    groups.forEach(grp => {
      if (grp.titleKey) {
        const h3 = document.createElement('h3');
        h3.className = 'cat';
        h3.textContent = t(grp.titleKey);
        wrap.appendChild(h3);
      }
      const scroller = document.createElement('div');
      scroller.className = 'lscroll';
      const ltrack = document.createElement('div');
      ltrack.className = 'ltrack';
      grp.items.forEach((item, idx) => {
        const kind = grp.titleKey === 'catC' ? 'bldg' : 'apt';
        const c = buildCard(item, idx, true); addInterest(c, item, kind); ltrack.appendChild(c);
        if (PROP_ID && item.dir === PROP_ID) {
          const pb = document.getElementById('prop-body');
          const pc = buildCard(item, 0, false); addInterest(pc, item, kind);
          pb.innerHTML = '';
          if (item.dir === 'sale03' || item.dir === 'sale01') {
            const DEPOSIT = {
              en: { tag: 'Under deposit', title: 'Metaxourgeio', text: 'This property is currently under deposit and is no longer available. Similar available apartments:', view: 'View apartment', kypseli: '32 sqm · Upper ground floor · Renovated shower', gyzi: '54 sqm · Ground floor · Separate bedroom and kitchen' },
              el: { tag: 'Με προκαταβολή', title: 'Μεταξουργείο', text: 'Αυτό το ακίνητο είναι αυτή τη στιγμή με προκαταβολή και δεν είναι πλέον διαθέσιμο. Παρόμοια διαθέσιμα διαμερίσματα:', view: 'Δείτε το διαμέρισμα', kypseli: '32 τ.μ. · Υπερυψωμένο ισόγειο · Ανακαινισμένο ντους', gyzi: '54 τ.μ. · Ισόγειο · Ξεχωριστό υπνοδωμάτιο και κουζίνα' },
              fr: { tag: 'Sous compromis', title: 'Metaxourgeio', text: 'Ce bien est actuellement sous compromis et n’est plus disponible. Appartements similaires disponibles :', view: 'Voir l’appartement', kypseli: '32 m² · Rez-de-chaussée surélevé · Douche rénovée', gyzi: '54 m² · Rez-de-chaussée · Chambre et cuisine séparées' },
              de: { tag: 'Reserviert', title: 'Metaxourgeio', text: 'Diese Immobilie ist derzeit reserviert und nicht mehr verfügbar. Ähnliche verfügbare Wohnungen:', view: 'Wohnung ansehen', kypseli: '32 m² · Hochparterre · Renovierte Dusche', gyzi: '54 m² · Erdgeschoss · Separates Schlafzimmer und Küche' },
              ru: { tag: 'Внесён депозит', title: 'Метаксургио', text: 'Эта недвижимость сейчас с внесённым депозитом и больше недоступна. Похожие доступные квартиры:', view: 'Смотреть квартиру', kypseli: '32 м² · Высокий первый этаж · Отремонтированный душ', gyzi: '54 м² · Первый этаж · Отдельные спальня и кухня' }
            };
            const D = Object.assign({}, DEPOSIT[lang] || DEPOSIT.en); if (item.dir === 'sale01') D.title = { en:'Kallithea', el:'Καλλιθέα', fr:'Kallithea', de:'Kallithea', ru:'Каллифея' }[lang] || 'Kallithea';
            const banner = document.createElement('section');
            banner.className = 'deposit-banner';
            banner.innerHTML = '<span class="deposit-tag"></span><h2></h2><p></p><div class="deposit-grid">' +
              '<article class="deposit-card"><h3>Kypseli</h3><div class="deposit-price">€72,000</div><p class="deposit-kypseli"></p><a href="' + propUrl('sale14') + '"></a></article>' +
              '<article class="deposit-card"><h3>Gyzi</h3><div class="deposit-price">€70,000</div><p class="deposit-gyzi"></p><a href="' + propUrl('sale02') + '"></a></article></div>';
            banner.querySelector('.deposit-tag').textContent = D.tag;
            banner.querySelector('h2').textContent = D.title;
            banner.querySelector('p').textContent = D.text;
            banner.querySelector('.deposit-kypseli').textContent = D.kypseli;
            banner.querySelector('.deposit-gyzi').textContent = D.gyzi;
            banner.querySelectorAll('a').forEach(a => { a.textContent = D.view; });
            pb.appendChild(banner);
          }
          pb.appendChild(pc);
          const prow = item.facts(T[lang]).find(r => r[0] === T[lang].fPrice || r[0] === T[lang].fRent);
          const ptxt = prow ? prow[1] : '';
          document.title = item.title + (ptxt ? ' \u00b7 ' + ptxt : '') + ' | Raphael Group';
          const ogt = document.querySelector('meta[property="og:title"]');
          if (ogt) ogt.setAttribute('content', document.title);
          if (item.photos && item.photos.length && item.dir !== 'rent07') {
            const ogi = document.querySelector('meta[property="og:image"]');
            if (ogi) ogi.setAttribute('content', 'https://raphael-realestate.com/photos/' + ((item.photoDir ?? item.dir) ? (item.photoDir ?? item.dir) + '/' : '') + item.photos[0] + '.jpg');
          }
          let bar = document.getElementById('sticky-wa');
          if (!bar) { bar = document.createElement('a'); bar.id = 'sticky-wa'; bar.target = '_blank'; bar.rel = 'noopener'; document.body.appendChild(bar); }
          bar.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(INTEREST[lang][kind](item.title, ptxt));
          bar.textContent = (ptxt ? ptxt + ' \u00b7 ' : '') + item.title + ' \u2014 WhatsApp';
          const back = document.getElementById('prop-back');
          if (back) back.href = location.pathname + (lang !== 'en' ? '?lang=' + lang : '') + '#sale';
        }
      });
      const lprev = document.createElement('button');
      lprev.type = 'button'; lprev.className = 'carbtn prev'; lprev.setAttribute('aria-label', 'Previous listing');
      lprev.innerHTML = '&#8249;';
      const lnext = document.createElement('button');
      lnext.type = 'button'; lnext.className = 'carbtn next'; lnext.setAttribute('aria-label', 'Next listing');
      lnext.innerHTML = '&#8250;';
      lprev.addEventListener('click', () => scrollTrack(ltrack, -1));
      lnext.addEventListener('click', () => scrollTrack(ltrack, 1));
      ltrack.addEventListener('scroll', () => updateCarButtons(ltrack));
      scroller.appendChild(ltrack); scroller.appendChild(lprev); scroller.appendChild(lnext);
      wrap.appendChild(scroller);
      requestAnimationFrame(() => updateCarButtons(ltrack));
    });
  });

  const dsgn = document.getElementById('designs');
  if (dsgn) { dsgn.innerHTML = ''; DESIGNS.forEach((item, idx) => { const c = buildCard(item, idx); c.id = 'p-' + item.dir; dsgn.appendChild(c); }); }

  const dwrap = document.getElementById('done');
  dwrap.innerHTML = '';
  [DONE3, DONE5, DONE1, DONE2, DONE4, DONE6].forEach((item, idx) => { const c = buildCard(item, idx); c.id = 'p-' + item.dir; dwrap.appendChild(c); });

  document.querySelectorAll('.devgallery img').forEach(img => {
    if (!img.dataset.lb) { img.dataset.lb = '1'; img.addEventListener('click', () => openLightbox(img.src, img.alt)); }
  });

  const svc = document.getElementById('services');
  svc.innerHTML = '';
  t('services').forEach(s => {
    const div = document.createElement('div');
    div.className = 'svc';
    const n = document.createElement('div'); n.className = 'svcname'; n.textContent = s.name;
    div.appendChild(n);
    svc.appendChild(div);
  });
  const svc5 = document.getElementById('services5');
  svc5.innerHTML = '';
  t('services5').forEach(s => {
    const div = document.createElement('button');
    div.type = 'button';
    div.className = 'svc';
    div.addEventListener('click', () => setView(s.view));
    const n = document.createElement('span'); n.className = 'svcname'; n.textContent = s.name;
    div.appendChild(n);
    svc5.appendChild(div);
  });
  [['manage-body', 'manage'], ['invest-body', 'invest']].forEach(([id, p]) => {
    const box = document.getElementById(id);
    box.innerHTML = '';
    const lead = document.createElement('p'); lead.className = 'infolead'; lead.textContent = t(p + 'Intro');
    box.appendChild(lead);
    t(p + 'Items').forEach(it => {
      const row = document.createElement('div'); row.className = 'infoitem';
      const h = document.createElement('h3'); h.textContent = it.t;
      const q = document.createElement('p'); q.textContent = it.d;
      row.appendChild(h); row.appendChild(q); box.appendChild(row);
    });
  });
}

function scrollTrack(track, dir) {
  const first = track.firstElementChild;
  const style = getComputedStyle(track);
  const gap = parseFloat(style.columnGap || style.gap) || 10;
  const step = first ? first.getBoundingClientRect().width + gap : 300;
  const amount = dir * step;
  track.scrollBy({ left: style.direction === 'rtl' ? -amount : amount, behavior: 'smooth' });
}

function updateCarButtons(track) {
  const carousel = track.parentElement;
  if (!carousel) return;
  const prev = carousel.querySelector('.prev');
  const next = carousel.querySelector('.next');
  if (!prev || !next) return;
  const rtl = document.documentElement.dir === 'rtl';
  const sl = track.scrollLeft;
  const max = track.scrollWidth - track.clientWidth - 4;
  const atStart = rtl ? sl > -4 : sl < 4;
  const atEnd = rtl ? sl < -max : sl > max;
  prev.disabled = atStart;
  next.disabled = atEnd;
}

function updateAllCarButtons() {
  document.querySelectorAll('.track, .ltrack').forEach(updateCarButtons);
}

function openLightbox(src, alt, link) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbimg');
  img.src = src; img.alt = alt;
  const cap = document.getElementById('lbcap');
  if (cap) {
    if (link) { cap.href = link; cap.textContent = alt + ' \u2197'; cap.hidden = false; }
    else { cap.hidden = true; cap.removeAttribute('href'); }
  }
  lb.hidden = false;
}
function propUrl(slug) {
  return location.pathname + '?p=' + encodeURIComponent(slug) + (lang !== 'en' ? '&lang=' + lang : '');
}
function cleanSearch() {
  const q = new URLSearchParams(location.search); q.delete('p');
  const s = q.toString(); return s ? '?' + s : '';
}
const PROP_ID = new URLSearchParams(location.search).get('p');
function closeLightbox() { document.getElementById('lightbox').hidden = true; }


// Locations map: neighbourhood-level markers only, never street addresses.
const LOC_POINTS = [
  ['Koukaki', 37.9635, 23.7213, 'bottom', [DESIGN9, DESIGN10], [DONE5]],
  ['Thiseio', 37.9750, 23.7171, 'left', [DESIGN6, DESIGN7], []],
  ['Filopappou', 37.9648, 23.7192, 'right', [DESIGN3, DESIGN4], []],
  ['Petralona', 37.9663, 23.7078, 'bottom', [DESIGN12], [], true],
  ['Ano Petralona', 37.9683, 23.7115, 'top', [DESIGN5], [DONE6]],
  ['Kolonos', 37.9945, 23.7130, 'top', [DESIGN1, DESIGN2, DESIGN13], []],
  ['Pagrati', 37.9678, 23.7470, 'top', [DESIGN11, DESIGN14], []],
  ['Kolonaki', 37.9782, 23.7449, 'top', [DESIGN8], []],
  ['Neos Kosmos', 37.9569, 23.7246, 'bottom', [], [DONE2, DONE4]],
  ['Kallithea', 37.9559, 23.7021, 'bottom', [], [DONE1]],
  ['Psyri', 37.9784, 23.7248, 'top', [], [DONE3]],
];
function goToProject(view, anchor) {
  setView(view);
  setTimeout(() => {
    const el = document.getElementById(anchor);
    if (el) el.scrollIntoView({ block: 'start' });
  }, 60);
}
let locMap = null;
function locDot(kind) {
  const c = kind === 'design' ? ['#7FB2FF', '#1F4FB8'] : kind === 'done' ? ['#FFC857', '#B7791F'] : ['#FFFFFF', '#6B7A99'];
  return { radius: 7, color: c[0], weight: 2, fillColor: c[1], fillOpacity: 1, className: 'locdot' };
}
function initLocMap() {
  const el = document.getElementById('locmap');
  if (!el || typeof L === 'undefined') return;
  locMap = L.map(el, { scrollWheelZoom: false, attributionControl: true, zoomSnap: 0.1 });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '&copy; OpenStreetMap contributors' }).addTo(locMap);
  LOC_POINTS.forEach(p => {
    const projects = [];
    p[4].forEach(item => projects.push({ kind: 'design', view: 'designs', item }));
    p[5].forEach(item => projects.push({ kind: 'done', view: 'done', item }));
    if (p[6]) projects.push({ kind: 'dev', view: 'dev', anchor: 'devarticle', title: 'Petralona' });
    const ringed = projects.filter(pr => !(pr.item && pr.item.pos));
    const n = ringed.length;
    const r = n === 1 ? 0 : n === 2 ? 0.0007 : 0.0010;
    projects.forEach((pr) => {
      let lat, lon;
      if (pr.item && pr.item.pos) { lat = pr.item.pos[0]; lon = pr.item.pos[1]; }
      else {
        const ang = -Math.PI / 2 + (2 * Math.PI * ringed.indexOf(pr)) / n;
        lat = p[1] + r * Math.sin(ang);
        lon = p[2] + (r * Math.cos(ang)) / 0.79;
      }
      let title = pr.title;
      let anchor = pr.anchor;
      if (pr.item) {
        const group = pr.kind === 'design' ? p[4] : p[5];
        const same = group.filter(x => x.title === pr.item.title);
        title = same.length > 1 ? pr.item.title + ' ' + (same.indexOf(pr.item) + 1) : pr.item.title;
        if (pr.item.pos) title += ' (' + p[0] + ')';
        anchor = 'p-' + pr.item.dir;
      }
      const m = L.circleMarker([lat, lon], locDot(pr.kind)).addTo(locMap);
      m.bindPopup(() => {
        const box = document.createElement('div');
        box.className = 'locpop';
        const h = document.createElement('div'); h.className = 'locpop-h'; h.textContent = title; box.appendChild(h);
        const btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'locgo'; btn.textContent = t('locGo');
        btn.addEventListener('click', () => { m.closePopup(); goToProject(pr.view, anchor); });
        box.appendChild(btn);
        return box;
      }, { className: 'locpopup', closeButton: false, offset: [0, -4], autoPanPadding: [30, 30] });
    });
    const dir = p[3] || 'top';
    const offV = n > 1 ? 0.0026 : 0.0016, offH = (n > 1 ? 0.0034 : 0.0024) / 0.79;
    const lpos = dir === 'bottom' ? [p[1] - offV + 0.0006, p[2]] : dir === 'left' ? [p[1], p[2] - offH] : dir === 'right' ? [p[1], p[2] + offH] : [p[1] + offV, p[2]];
    L.marker(lpos, {
      interactive: false, keyboard: false,
      icon: L.divIcon({ className: 'locname ln-' + dir, html: '<span>' + p[0] + '</span>', iconSize: [0, 0] }),
    }).addTo(locMap);
  });
  const fitLoc = () => {
    locMap.invalidateSize();
    const nar = el.clientWidth < 600;
    locMap.fitBounds(LOC_POINTS.map(p => [p[1], p[2]]), { paddingTopLeft: [nar ? 62 : 60, 64], paddingBottomRight: [nar ? 82 : 60, 52], maxZoom: 14, animate: false });
  };
  fitLoc();
  window.addEventListener('load', fitLoc);
  window.addEventListener('resize', fitLoc);
  setTimeout(fitLoc, 600);
}
const locmapLoadBtn = document.getElementById('locmapLoad');
if (locmapLoadBtn) locmapLoadBtn.addEventListener('click', () => {
  document.getElementById('locmapConsent').hidden = true;
  initLocMap();
});


// Kallithea results video: original footage, loaded lazily (data file) so the
// homepage stays light; displayed uncropped at natural 9:16 proportion.
let _resVideoLoaded = false;
function loadResVideo() {
  if (_resVideoLoaded) return; _resVideoLoaded = true;
  const v = document.getElementById('resVideo'); if (!v) return;
  const s = document.createElement('script');
  s.src = 'kallithea-video-data.js?v=20261223-results';
  s.onload = () => { if (window.KALLITHEA_VIDEO) { v.poster = window.KALLITHEA_POSTER || ''; v.src = window.KALLITHEA_VIDEO; } };
  document.head.appendChild(s);
}
(function(){ const sec=document.getElementById('results'); if(!sec) return;
  if ('IntersectionObserver' in window) { const io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ loadResVideo(); io.disconnect(); } },{rootMargin:'400px'}); io.observe(sec); }
  else loadResVideo();
})();

function setView(v, fromHistory) {
  if (v === 'results') {
    if (!fromHistory) history.pushState({ view: 'results' }, '', location.pathname + cleanSearch() + '#results');
    document.querySelectorAll('[data-view-section]').forEach(m => { m.hidden = m.dataset.viewSection !== 'home'; });
    document.querySelectorAll('#menupanel button').forEach(b => b.classList.toggle('active', b.dataset.view === 'results'));
    document.getElementById('menupanel').hidden = true;
    document.getElementById('menubtn').setAttribute('aria-expanded', 'false');
    const sec = document.getElementById('results');
    if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    loadResVideo();
    return;
  }
  if (!fromHistory) {
    const cur = (history.state && history.state.view) || 'home';
    if (cur !== v) history.pushState({ view: v }, '', location.pathname + cleanSearch() + (v === 'home' ? '' : '#' + v));
  }
  document.querySelectorAll('[data-view-section]').forEach(m => { m.hidden = m.dataset.viewSection !== v; });
  const dev = document.getElementById('devarticle');
  const slot = document.getElementById(v === 'dev' ? 'devslot-view' : 'devslot-home');
  if (dev && slot) slot.appendChild(dev);
  document.querySelectorAll('#menupanel button').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  document.getElementById('menupanel').hidden = true;
  document.getElementById('menubtn').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0 });
  updateAllCarButtons();
  if (locMap) setTimeout(() => locMap.invalidateSize(), 0);
}

// Browser Back/Forward move between site pages (each page is pushed onto the history).
const SITE_VIEWS = ['home', 'sale', 'done', 'designs', 'dev', 'manage', 'invest', 'contact', 'results'];
window.addEventListener('popstate', () => {
  if (location.hash === '#privacy') return;
  const h = location.hash.slice(1);
  const v = (history.state && history.state.view) || (SITE_VIEWS.includes(h) ? h : 'home');
  setView(v, true);
});
(function () {
  const h = location.hash.slice(1);
  const hasProp = PROP_ID && document.getElementById('prop-body').firstElementChild;
  const v = hasProp ? 'prop' : (SITE_VIEWS.includes(h) ? h : 'home');
  history.replaceState({ view: v }, '', location.href);
  if (v !== 'home') setView(v, true);
})();

document.getElementById('menubtn').addEventListener('click', () => {
  const pnl = document.getElementById('menupanel');
  pnl.hidden = !pnl.hidden;
  document.getElementById('menubtn').setAttribute('aria-expanded', String(!pnl.hidden));
});
document.getElementById('menupanel').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.lang) { lang = b.dataset.lang; render(); return; }
  setView(b.dataset.view);
});
document.getElementById('langbtns').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b) { lang = b.dataset.lang; render(); }
});
document.getElementById('lbclose').addEventListener('click', closeLightbox);
document.getElementById('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
window.addEventListener('load', updateAllCarButtons);
window.addEventListener('resize', updateAllCarButtons);

render();
if (PROP_ID && document.getElementById('prop-body').firstElementChild) { history.replaceState({ view: 'prop' }, '', location.href); setView('prop', true); }

if (!SHOW_DESIGNS) { document.querySelectorAll('[data-view="designs"], #view-designs').forEach(e => e.remove()); }


// Cookie consent and analytics. Nothing loads or tracks before the visitor accepts.
// Replace the placeholder with the real Google Analytics 4 measurement ID (G-KB85PFHMPP).
const GA_MEASUREMENT_ID = 'G-KB85PFHMPP';
const CONSENT_KEY = 'rr_consent';
function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
function setConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
function loadAnalytics() {
  if (window.__gaLoaded || !/^G-[A-Z0-9]{6,}$/.test(GA_MEASUREMENT_ID)) return;
  window.__gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
  document.head.appendChild(s);
}
function showBanner(show) { document.getElementById('consent').hidden = !show; }
function clearGaCookies() {
  document.cookie.split(';').forEach(c => { const n = c.split('=')[0].trim(); if (n === '_ga' || n.indexOf('_ga_') === 0) { document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'; document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.' + location.hostname.replace(/^www\./, ''); } });
}
function setBannerMode() {
  const on = getConsent() === 'granted';
  document.getElementById('consentMsg').dataset.i18n = on ? 'consentOn' : 'consentText';
  document.getElementById('consentMsg').textContent = t(on ? 'consentOn' : 'consentText');
}
document.getElementById('consentAccept').addEventListener('click', () => {
  setConsent('granted'); showBanner(false); loadAnalytics();
});
document.getElementById('consentReject').addEventListener('click', () => {
  // Reject (or withdraw): remember the choice, remove Google Analytics cookies.
  // Reload only if analytics was already running in this page, so nothing keeps tracking.
  const hadGa = !!window.__gaLoaded;
  setConsent('denied'); clearGaCookies();
  if (hadGa) { location.reload(); return; }
  showBanner(false);
});
document.getElementById('consentSettings').addEventListener('click', () => { setBannerMode(); showBanner(true); });
if (getConsent() === 'granted') loadAnalytics();
else {
  // Not granted: make sure no analytics cookie survives from an earlier session or a withdraw race.
  clearGaCookies();
  if (getConsent() !== 'denied') showBanner(true);
}

window.PRIV = {
 "en": [
  [
   "Who we are",
   "The controller of your data is Raphael Group. To contact us about your data, message us on WhatsApp using the link in the Contact section of this site."
  ],
  [
   "What we collect",
   "If you only browse this site, we collect nothing about you unless you accept analytics cookies. If you accept, Google Analytics records how the site is used: pages viewed, approximate location, device and browser type, and a random identifier stored in cookies (named _ga and _ga_ followed by an ID). Your IP address is anonymised. We do not use forms, accounts or advertising cookies. We keep your choice in your browser (local storage, key rr_consent)."
  ],
  [
   "Why, and on what basis",
   "To understand how many people visit the site and which parts are useful, so we can improve it. The legal basis is your consent (GDPR art. 6(1)(a) and the ePrivacy rules). Without consent nothing is loaded."
  ],
  [
   "How long",
   "Analytics cookies last up to 2 years. Analytics data is kept in Google Analytics for a limited period, no longer than 14 months. Your cookie choice stays in your browser until you clear it or change it."
  ],
  [
   "Who receives data",
   "Google (Google Ireland Ltd), our analytics provider, only if you accept. Data may be processed outside the EU under the safeguards Google applies (such as standard contractual clauses). The WhatsApp and Instagram links on this site lead to services run by Meta, which have their own privacy policies. If you click them, they handle your data, not us."
  ],
  [
   "Map on the home page",
   "The map on the home page is not loaded automatically. If you choose \"Load map\", it shows map tiles from OpenStreetMap (OpenStreetMap Foundation). When the map loads, your browser contacts their servers and sends your IP address and browser details, so they can deliver the tiles. We do not receive this data. Their policy: https://osmfoundation.org/wiki/Privacy_Policy"
  ],
  [
   "Your rights",
   "You can ask us for access to your data, correction, deletion, restriction, objection and portability, and you can withdraw consent at any time. Withdrawing does not affect what happened before. Contact us on WhatsApp to use these rights."
  ],
  [
   "Complaints",
   "You can complain to the Hellenic Data Protection Authority (www.dpa.gr), Kifissias 1-3, 115 23 Athens."
  ],
  [
   "Change your cookie choice",
   "Use the \"Cookie settings\" link at the bottom of any page to accept or decline again. You can also delete cookies in your browser settings."
  ]
 ],
 "el": [
  [
   "Ποιοι είμαστε",
   "Υπεύθυνος επεξεργασίας των δεδομένων σας είναι η Raphael Group. Για θέματα που αφορούν τα δεδομένα σας, στείλτε μας μήνυμα στο WhatsApp από τον σύνδεσμο στην ενότητα Επικοινωνία του ιστότοπου."
  ],
  [
   "Τι συλλέγουμε",
   "Αν απλώς περιηγηθείτε στον ιστότοπο, δεν συλλέγουμε τίποτα για εσάς, εκτός αν αποδεχτείτε τα cookies analytics. Αν αποδεχτείτε, το Google Analytics καταγράφει πώς χρησιμοποιείται ο ιστότοπος: σελίδες που προβλήθηκαν, κατά προσέγγιση τοποθεσία, τύπος συσκευής και προγράμματος περιήγησης, και ένα τυχαίο αναγνωριστικό σε cookies (με όνομα _ga και _ga_ ακολουθούμενο από ένα ID). Η διεύθυνση IP ανωνυμοποιείται. Δεν χρησιμοποιούμε φόρμες, λογαριασμούς ή διαφημιστικά cookies. Η επιλογή σας αποθηκεύεται στο πρόγραμμα περιήγησής σας (local storage, κλειδί rr_consent)."
  ],
  [
   "Σκοπός και νομική βάση",
   "Για να καταλαβαίνουμε πόσοι επισκέπτονται τον ιστότοπο και ποια μέρη είναι χρήσιμα, ώστε να τον βελτιώνουμε. Νομική βάση είναι η συγκατάθεσή σας (άρθρο 6 παρ. 1 στοιχ. α΄ ΓΚΠΔ και κανόνες ePrivacy). Χωρίς συγκατάθεση δεν φορτώνεται τίποτα."
  ],
  [
   "Πόσο διατηρούνται",
   "Τα cookies analytics διαρκούν έως 2 χρόνια. Τα δεδομένα διατηρούνται στο Google Analytics για περιορισμένο διάστημα, έως 14 μήνες. Η επιλογή σας παραμένει στο πρόγραμμα περιήγησής σας μέχρι να τη διαγράψετε ή να την αλλάξετε."
  ],
  [
   "Ποιος λαμβάνει δεδομένα",
   "Η Google (Google Ireland Ltd), ο πάροχος analytics, μόνο αν αποδεχτείτε. Τα δεδομένα μπορεί να υποβάλλονται σε επεξεργασία εκτός ΕΕ με τις εγγυήσεις που εφαρμόζει η Google (π.χ. τυποποιημένες συμβατικές ρήτρες). Οι σύνδεσμοι WhatsApp και Instagram οδηγούν σε υπηρεσίες της Meta, με δική τους πολιτική απορρήτου. Αν τους ανοίξετε, τα δεδομένα σας τα χειρίζονται εκείνες, όχι εμείς."
  ],
  [
   "Χάρτης στην αρχική σελίδα",
   "Ο χάρτης στην αρχική σελίδα δεν φορτώνει αυτόματα. Αν επιλέξετε «Φόρτωση χάρτη», εμφανίζονται πλακίδια χάρτη από το OpenStreetMap (OpenStreetMap Foundation). Όταν φορτώνει ο χάρτης, ο browser σας επικοινωνεί με τους διακομιστές τους και στέλνει τη διεύθυνση IP και στοιχεία του browser σας, ώστε να παραδοθούν τα πλακίδια. Εμείς δεν λαμβάνουμε αυτά τα δεδομένα. Η πολιτική τους: https://osmfoundation.org/wiki/Privacy_Policy"
  ],
  [
   "Τα δικαιώματά σας",
   "Μπορείτε να ζητήσετε πρόσβαση, διόρθωση, διαγραφή, περιορισμό, εναντίωση και φορητότητα των δεδομένων σας, και να ανακαλέσετε τη συγκατάθεσή σας οποιαδήποτε στιγμή. Η ανάκληση δεν επηρεάζει ό,τι έγινε πριν. Για να ασκήσετε τα δικαιώματά σας, επικοινωνήστε μαζί μας στο WhatsApp."
  ],
  [
   "Καταγγελίες",
   "Μπορείτε να υποβάλετε καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα (www.dpa.gr), Κηφισίας 1-3, 115 23 Αθήνα."
  ],
  [
   "Αλλαγή της επιλογής για cookies",
   "Χρησιμοποιήστε τον σύνδεσμο «Ρυθμίσεις cookies» στο κάτω μέρος οποιασδήποτε σελίδας για να αποδεχτείτε ή να απορρίψετε ξανά. Μπορείτε επίσης να διαγράψετε τα cookies από τις ρυθμίσεις του προγράμματος περιήγησης."
  ]
 ],
 "fr": [
  [
   "Qui nous sommes",
   "Le responsable du traitement de vos données est Raphael Group. Pour toute question sur vos données, écrivez-nous sur WhatsApp via le lien de la section Contact de ce site."
  ],
  [
   "Ce que nous collectons",
   "Si vous ne faites que consulter ce site, nous ne collectons rien sur vous, sauf si vous acceptez les cookies d’analyse. Si vous acceptez, Google Analytics enregistre l’usage du site : pages vues, localisation approximative, type d’appareil et de navigateur, et un identifiant aléatoire stocké dans des cookies (nommés _ga et _ga_ suivi d’un ID). Votre adresse IP est anonymisée. Nous n’utilisons ni formulaires, ni comptes, ni cookies publicitaires. Votre choix est conservé dans votre navigateur (stockage local, clé rr_consent)."
  ],
  [
   "Pourquoi, et base légale",
   "Pour savoir combien de personnes visitent le site et quelles parties sont utiles, afin de l’améliorer. La base légale est votre consentement (RGPD art. 6, par. 1, point a, et règles ePrivacy). Sans consentement, rien n’est chargé."
  ],
  [
   "Durée de conservation",
   "Les cookies d’analyse durent jusqu’à 2 ans. Les données sont conservées dans Google Analytics pour une durée limitée, au maximum 14 mois. Votre choix reste dans votre navigateur jusqu’à ce que vous l’effaciez ou le changiez."
  ],
  [
   "Qui reçoit les données",
   "Google (Google Ireland Ltd), notre prestataire d’analyse, uniquement si vous acceptez. Les données peuvent être traitées hors de l’UE avec les garanties appliquées par Google (par exemple des clauses contractuelles types). Les liens WhatsApp et Instagram mènent à des services de Meta, qui ont leur propre politique de confidentialité. Si vous les ouvrez, ce sont eux qui traitent vos données, pas nous."
  ],
  [
   "Carte de la page d’accueil",
   "La carte de la page d’accueil n’est pas chargée automatiquement. Si vous choisissez « Charger la carte », elle affiche des tuiles OpenStreetMap (OpenStreetMap Foundation). Au chargement, votre navigateur contacte leurs serveurs et envoie votre adresse IP et des informations sur le navigateur, afin de recevoir les tuiles. Nous ne recevons pas ces données. Leur politique : https://osmfoundation.org/wiki/Privacy_Policy"
  ],
  [
   "Vos droits",
   "Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, l’opposition et la portabilité de vos données, et retirer votre consentement à tout moment. Le retrait n’affecte pas ce qui s’est passé avant. Pour exercer ces droits, contactez-nous sur WhatsApp."
  ],
  [
   "Réclamation",
   "Vous pouvez déposer une réclamation auprès de l’Autorité hellénique de protection des données (www.dpa.gr), Kifissias 1-3, 115 23 Athènes."
  ],
  [
   "Modifier votre choix",
   "Utilisez le lien « Paramètres des cookies » en bas de n’importe quelle page pour accepter ou refuser à nouveau. Vous pouvez aussi supprimer les cookies dans les réglages de votre navigateur."
  ]
 ]
};
window.privRender = function () {
  const box = document.getElementById('privBody'); if (!box) return;
  box.innerHTML = '';
  const h = document.createElement('h2'); h.textContent = t('privTitle'); box.appendChild(h);
  (window.PRIV[lang] || window.PRIV.en).forEach(s => {
    const h3 = document.createElement('h3'); h3.textContent = s[0]; box.appendChild(h3);
    const p = document.createElement('p'); p.textContent = s[1]; box.appendChild(p);
  });
  document.getElementById('privClose').setAttribute('aria-label', t('privClose'));
};
function openPrivacy() { window.privRender(); document.getElementById('privacy').hidden = false; document.getElementById('privacy').scrollTop = 0; document.body.style.overflow = 'hidden'; showBanner(false); }
function closePrivacy() { document.getElementById('privacy').hidden = true; document.body.style.overflow = ''; if (!getConsent()) showBanner(true); if (location.hash === '#privacy') history.replaceState(null, '', location.pathname + location.search); }
document.querySelectorAll('.privopen').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openPrivacy(); }));
document.getElementById('privClose').addEventListener('click', closePrivacy);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('privacy').hidden) closePrivacy(); });
if (location.hash === '#privacy') openPrivacy();

// Mouse drag to scroll photo and listing rows (arrows removed; touch swipe works natively).
(function () {
  let el = null, startX = 0, startLeft = 0, moved = false;
  document.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    el = e.target.closest('.track, .ltrack'); if (!el) return;
    startX = e.clientX; startLeft = el.scrollLeft; moved = false;
  });
  document.addEventListener('pointermove', e => {
    if (!el) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) { moved = true; el.style.scrollSnapType = 'none'; el.style.cursor = 'grabbing'; }
    if (moved) el.scrollLeft = startLeft - dx;
  });
  function end() { if (!el) return; const t = el; el = null; t.style.cursor = ''; setTimeout(() => { t.style.scrollSnapType = ''; }, 50); }
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
})();

(function () {
  const l = document.getElementById('logohome');
  if (!l) return;
  const lbl = { en: 'Raphael Group, home', el: 'Raphael Group, αρχική', fr: 'Raphael Group, accueil', de: 'Raphael Group, Startseite', ru: 'Raphael Group, главная' };
  const orig = render;
  l.addEventListener('click', e => { e.preventDefault(); setView('home'); });
  l.setAttribute('aria-label', lbl[lang] || lbl.en);
  document.getElementById('langbtns').addEventListener('click', () => l.setAttribute('aria-label', lbl[lang] || lbl.en));
  document.getElementById('menupanel').addEventListener('click', () => l.setAttribute('aria-label', lbl[lang] || lbl.en));
})();

// Desktop listing-row arrows: keep them vertically centred in the visible part of each row.
(function () {
  function place() {
    const wide = window.innerWidth >= 1100;
    document.querySelectorAll('.lscroll').forEach(s => {
      const r = s.getBoundingClientRect();
      const btns = s.querySelectorAll(':scope > .carbtn');
      if (!wide || r.height === 0) { btns.forEach(b => { b.style.top = ''; }); return; }
      const mid = window.innerHeight / 2;
      const y = Math.min(Math.max(mid, r.top + 40), r.bottom - 40) - r.top;
      btns.forEach(b => { b.style.top = y + 'px'; });
    });
  }
  window.addEventListener('scroll', place, { passive: true });
  window.addEventListener('resize', place);
  window.addEventListener('load', place);
  document.getElementById('menupanel').addEventListener('click', () => setTimeout(place, 50));
  setTimeout(place, 300);
})();

// Featured project cards on the home page open the matching page.
document.querySelectorAll('[data-goto]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setView(a.dataset.goto); }));
