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
    noteKey: 'l1note',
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
    noteKey: 'l2note',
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
    noteKey: 'l3note',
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
  { hood: 'Gizi', price: 78000, slug: 'sale02', size: 54, floor: 'G', beds: '1', estRent: 450 },
  { hood: 'Exarchia', price: 105000, slug: 'sale10', size: 40, floor: 'SB', beds: '1', outdoor: 'yard', renovated: 1 },
  { hood: 'Metaxourgeio', price: 110000, slug: 'sale03', size: 45, floor: '5', outdoor: 'balcony', estRent: 650, renovated: 1 },
  { hood: 'Kypseli', price: 128500, size: 42, floor: '2', beds: '1', renovated: 1 },
  { hood: 'Kypseli', price: 130000, size: 49, floor: 'G', slug: 'sale04', outdoor: 'balcony', renovated: 1 },
  { hood: 'Kypseli', price: 130000, slug: 'sale11', size: 49, floor: 'RG', beds: '1', outdoor: 'balcony', renovated: 1 },
  { hood: 'Egaleo', price: 138000, slug: 'sale05', size: 37, floor: '1', beds: 'studio', outdoor: 'balcony', renovated: 1 },
  { hood: 'Kypseli', price: 145000, slug: 'sale12', size: 70, floor: '3', beds: '2', outdoor: 'balcony', renovated: 0 },
  { hood: 'Kypseli', price: 149000, slug: 'sale06', size: 66, floor: '3', beds: '1', outdoor: 'balcony', renovated: 0 },
  { hood: 'Pagrati', price: 149000, slug: 'sale07', size: 30, floor: '2', beds: 'studio', outdoor: 'balcony', furnished: 'yes', estRent: 650, renovated: 1 },
  { hood: 'Zografou', price: 180000, slug: 'sale13', size: 97, floor: '3', beds: '3', outdoor: 'balcony', renovated: 0 },
  { hood: 'Exarchia', price: 250000, slug: 'sale09', size: 48, floor: '2', beds: '1', renovated: 1 },
];

const RENT_SHEET = [
  { hood: 'Nea Smyrni', rent: 1300, slug: 'rent02', size: 60, beds: '2', floor: '6', penthouse: 1, furnished: 'yes', outdoor: 'roof' },
  { hood: 'Exarchia', rent: 1300, size: 70, beds: '2', floor: '3', furnished: 'yes', outdoor: '2balcony' },
  { hood: 'Exarchia', rent: 1500, size: 80, beds: '3', floor: '3', furnished: 'yes', outdoor: '2balcony' },
  { hood: 'Koukaki', rent: 500, size: 35, beds: '1', floor: '3', furnished: 'half', outdoor: 'balcony' },
  { hood: 'Ambelokipi', rent: 750, size: 60, beds: '1', floor: 'G', furnished: 'no' },
  { hood: 'Ambelokipi', rent: 1000, size: 60, beds: '1', floor: 'G', furnished: 'no', outdoor: 'yard' },
  { hood: 'Ambelokipi', rent: 1350, size: 86, beds: '2', floor: '2', furnished: 'no', outdoor: 'balcony' },
];

const BUILD_SHEET = [
  { hood: 'Pagrati', price: 450000, slug: 'bldg01', size: 200, floors: 'G+1' },
  { hood: 'Exarchia', price: 4000000, slug: 'bldg02', size: 815, floors: '4' },
  { hood: 'Sepolia', price: 500000, size: 450 },
];

const FLOOR_LABELS = {
  en: { G: 'Ground', SB: 'Semi-basement', RG: 'Raised ground floor' },
  he: { G: 'קרקע', SB: 'חצי מרתף', RG: 'קרקע מורמת' },
  el: { G: 'Ισόγειο', SB: 'Ημιυπόγειο', RG: 'Υπερυψωμένο ισόγειο' },
  fr: { G: 'Rez-de-chaussée', SB: 'Semi-sous-sol', RG: 'Rez-de-chaussée surélevé' },
};
const BED_LABELS = {
  en: { studio: 'Studio', '1': '1 bedroom', '2': '2 bedrooms', '3': '3 bedrooms' },
  he: { studio: 'סטודיו', '1': 'חדר שינה אחד', '2': '2 חדרי שינה', '3': '3 חדרי שינה' },
  el: { studio: 'Γκαρσονιέρα', '1': '1 υπνοδωμάτιο', '2': '2 υπνοδωμάτια', '3': '3 υπνοδωμάτια' },
  fr: { studio: 'Studio', '1': '1 chambre', '2': '2 chambres', '3': '3 chambres' },
};
const OUTDOOR_LABELS = {
  en: { balcony: 'Balcony', yard: 'Yard', '2balcony': '2 balconies', roof: 'Roof terrace with balcony' },
  he: { balcony: 'מרפסת', yard: 'חצר', '2balcony': '2 מרפסות', roof: 'מרפסת גג' },
  el: { balcony: 'Μπαλκόνι', yard: 'Αυλή', '2balcony': '2 μπαλκόνια', roof: 'Βεράντα οροφής' },
  fr: { balcony: 'Balcon', yard: 'Cour', '2balcony': '2 balcons', roof: 'Toit-terrasse avec balcon' },
};
const CONDITION_LABELS = {
  en: { 1: 'Renovated', 0: 'Not renovated' },
  he: { 1: 'משופצת', 0: 'לא משופצת' },
  el: { 1: 'Ανακαινισμένο', 0: 'Μη ανακαινισμένο' },
  fr: { 1: 'Rénové', 0: 'Non rénové' },
};
const FURNISHED_LABELS = {
  en: { yes: 'Furnished', half: 'Partly furnished', no: 'Unfurnished' },
  he: { yes: 'מרוהטת', half: 'מרוהטת חלקית', no: 'לא מרוהטת' },
  el: { yes: 'Επιπλωμένο', half: 'Μερικώς επιπλωμένο', no: 'Μη επιπλωμένο' },
  fr: { yes: 'Meublé', half: 'Partiellement meublé', no: 'Non meublé' },
};

function fmtPrice(lg, n) {
  if (lg === 'el') return n.toLocaleString('de-DE') + ' €';
  if (lg === 'fr') return n.toLocaleString('fr-FR').replace(/ /g, ' ') + ' €';
  return '€' + n.toLocaleString('en-US');
}
function fmtRent(lg, n) {
  if (lg === 'he') return '€' + n.toLocaleString('en-US') + ' לחודש';
  if (lg === 'el') return n.toLocaleString('de-DE') + ' € / μήνα';
  if (lg === 'fr') return n.toLocaleString('fr-FR').replace(/ /g, ' ') + ' € / mois';
  return '€' + n.toLocaleString('en-US') + ' / month';
}
function fmtSize(lg, n) {
  if (lg === 'he') return n + ' מ״ר';
  if (lg === 'el') return n + ' τ.μ.';
  return n + ' m²';
}
function fmtFloor(lg, code, penthouse) {
  let base;
  if (FLOOR_LABELS[lg][code]) base = FLOOR_LABELS[lg][code];
  else {
    const n = parseInt(code, 10);
    if (lg === 'en') base = n + (['th','st','nd','rd'][n] || 'th');
    else if (lg === 'he') base = String(n);
    else if (lg === 'el') base = n + 'ος';
    else base = n === 1 ? '1er' : n + 'e';
  }
  if (penthouse) base += { en: ' (penthouse)', he: ' (פנטהאוס)', el: ' (ρετιρέ)', fr: ' (attique)' }[lg];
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
    if (kind === 'rent') rows.push([l.fRent, fmtRent(lg, e.rent)]);
    else rows.push([l.fPrice, fmtPrice(lg, e.price)]);
    return rows;
  };
}

const SHEET_PHOTOS = {
  sale02: ['p1', 'p2', 'p3', 'p4'],
  sale03: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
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
  rent02: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  bldg01: ['p1', 'p2', 'p3', 'p4'],
  bldg02: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
};
const PHOTO_ALTS = {
  sale02: {"en": ["Living room", "Kitchen", "Bathroom", "Hallway"], "he": ["סלון", "מטבח", "חדר רחצה", "מסדרון"], "el": ["Σαλόνι", "Κουζίνα", "Μπάνιο", "Διάδρομος"], "fr": ["Salon", "Cuisine", "Salle de bain", "Couloir"]},
  sale03: {"en": ["Living room", "Bedroom", "TV and storage wall", "Kitchen", "View from the balcony", "Balcony at dusk"], "he": ["סלון", "חדר שינה", "קיר טלוויזיה ואחסון", "מטבח", "נוף מהמרפסת", "המרפסת בשקיעה"], "el": ["Σαλόνι", "Υπνοδωμάτιο", "Τοίχος τηλεόρασης και αποθήκευσης", "Κουζίνα", "Θέα από το μπαλκόνι", "Το μπαλκόνι το σούρουπο"], "fr": ["Salon", "Chambre", "Meuble TV et rangements", "Cuisine", "Vue depuis le balcon", "Le balcon au crépuscule"]},
  sale04: {"en": ["Living room with the balcony", "Entrance hall", "Room with balcony", "Bathroom"], "he": ["סלון עם המרפסת", "מסדרון כניסה", "חדר עם מרפסת", "חדר רחצה"], "el": ["Σαλόνι με το μπαλκόνι", "Χολ εισόδου", "Δωμάτιο με μπαλκόνι", "Μπάνιο"], "fr": ["Salon avec le balcon", "Hall d’entrée", "Chambre avec balcon", "Salle de bain"]},
  sale01: {"en": ["Living room with open kitchen", "Living room", "Kitchen", "Room", "Bathroom", "Balcony", "Building entrance lobby"], "he": ["סלון עם מטבח פתוח", "סלון", "מטבח", "חדר", "חדר רחצה", "מרפסת", "לובי כניסה לבניין"], "el": ["Σαλόνι με ανοιχτή κουζίνα", "Σαλόνι", "Κουζίνα", "Δωμάτιο", "Μπάνιο", "Μπαλκόνι", "Είσοδος πολυκατοικίας"], "fr": ["Séjour avec cuisine ouverte", "Séjour", "Cuisine", "Pièce", "Salle de bain", "Balcon", "Hall d’entrée de l’immeuble"]},
  sale05: {"en": ["Kitchen", "Bathroom", "Residents gym"], "he": ["מטבח", "חדר רחצה", "חדר כושר לדיירים"], "el": ["Κουζίνα", "Μπάνιο", "Γυμναστήριο κατοίκων"], "fr": ["Cuisine", "Salle de bain", "Salle de sport des résidents"]},
  sale06: {"en": ["Kitchen", "Bathroom with washing machine", "Balcony", "Entrance hall"], "he": ["מטבח", "חדר רחצה עם מכונת כביסה", "מרפסת", "מסדרון כניסה"], "el": ["Κουζίνα", "Μπάνιο με πλυντήριο", "Μπαλκόνι", "Χολ εισόδου"], "fr": ["Cuisine", "Salle de bain avec lave-linge", "Balcon", "Hall d’entrée"]},
  sale07: {"en": ["Kitchen close-up with hob, microwave and sink", "Bed with built-in wardrobes and mirror", "Kitchen with green and wood cabinets and fridge", "Dining table and entrance door", "Living area with sofa, dining table and kitchen", "Building entrance area", "Balcony with table and two chairs", "Bathroom with shower", "Building facade seen from below"], "he": ["מטבח מקרוב עם כיריים, מיקרוגל וכיור", "מיטה עם ארונות מובנים ומראה", "מטבח עם ארונות ירוקים ועץ ומקרר", "שולחן אוכל ודלת כניסה", "אזור מגורים עם ספה, שולחן אוכל ומטבח", "אזור הכניסה לבניין", "מרפסת עם שולחן ושני כיסאות", "חדר רחצה עם מקלחון", "חזית הבניין במבט מלמטה"], "el": ["Κουζίνα από κοντά με εστίες, φούρνο μικροκυμάτων και νεροχύτη", "Κρεβάτι με εντοιχισμένες ντουλάπες και καθρέφτη", "Κουζίνα με πράσινα και ξύλινα ντουλάπια και ψυγείο", "Τραπεζαρία και πόρτα εισόδου", "Χώρος καθιστικού με καναπέ, τραπεζαρία και κουζίνα", "Χώρος εισόδου του κτιρίου", "Μπαλκόνι με τραπέζι και δύο καρέκλες", "Μπάνιο με ντουζιέρα", "Πρόσοψη κτιρίου από κάτω"], "fr": ["Gros plan de la cuisine avec plaques, micro-ondes et évier", "Lit avec placards intégrés et miroir", "Cuisine avec placards verts et bois et réfrigérateur", "Table à manger et porte d’entrée", "Séjour avec canapé, table à manger et cuisine", "Entrée de l’immeuble", "Balcon avec table et deux chaises", "Salle de bain avec douche", "Façade de l’immeuble vue d’en bas"]},
  sale09: {"en": ["Living room", "Living and dining area", "Kitchen", "Bedroom", "Bathroom", "Living room with sofa"], "he": ["סלון", "אזור ישיבה ואוכל", "מטבח", "חדר שינה", "חדר רחצה", "סלון עם ספה"], "el": ["Σαλόνι", "Σαλόνι και τραπεζαρία", "Κουζίνα", "Υπνοδωμάτιο", "Μπάνιο", "Σαλόνι με καναπέ"], "fr": ["Salon", "Salon et salle à manger", "Cuisine", "Chambre", "Salle de bain", "Salon avec canapé"]},
  rent02: {"en": ["Living room with fireplace", "Kitchen", "Bedroom", "Shower", "Fireplace lounge", "Dining area"], "he": ["סלון עם אח", "מטבח", "חדר שינה", "מקלחת", "פינת ישיבה עם אח", "אזור אוכל"], "el": ["Σαλόνι με τζάκι", "Κουζίνα", "Υπνοδωμάτιο", "Ντους", "Γωνιά με τζάκι", "Τραπεζαρία"], "fr": ["Salon avec cheminée", "Cuisine", "Chambre", "Douche", "Coin cheminée", "Salle à manger"]},
  bldg01: {"en": ["Aerial view of the property today", "Architectural rendering", "Facade rendering", "Floor plan"], "he": ["מבט אווירי על הנכס כיום", "הדמיה אדריכלית", "הדמיית חזית", "תוכנית קומה"], "el": ["Εναέρια άποψη του ακινήτου σήμερα", "Αρχιτεκτονική απεικόνιση", "Απεικόνιση πρόσοψης", "Κατόψη"], "fr": ["Vue aérienne du bien aujourd’hui", "Rendu architectural", "Rendu de la façade", "Plan d’étage"]},
  bldg02: {"en": ["Studio with sofa and bed", "Studio apartment", "Living area with kitchenette", "Bedroom with mural wall", "Two-bed room", "Bedroom"], "he": ["סטודיו עם ספה ומיטה", "דירת סטודיו", "אזור מגורים עם מטבחון", "חדר שינה עם קיר ציור", "חדר עם שתי מיטות", "חדר שינה"], "el": ["Στούντιο με καναπέ και κρεβάτι", "Διαμέρισμα στούντιο", "Καθιστικό με κουζινάκι", "Υπνοδωμάτιο με τοιχογραφία", "Δωμάτιο με δύο κρεβάτια", "Υπνοδωμάτιο"], "fr": ["Studio avec canapé et lit", "Appartement studio", "Séjour avec kitchenette", "Chambre avec mur peint", "Chambre avec deux lits", "Chambre"]},
};

const GENERIC_ALT = { en: 'Apartment photo', he: 'תמונת דירה', el: 'Φωτογραφία διαμερίσματος', fr: 'Photo de l’appartement' };
['sale10', 'sale11', 'sale12', 'sale13'].forEach(k => {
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
  title: 'Koukaki',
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

const SECTIONS = [
  {
    headingKey: 'listingsHeading',
    target: 'listings-sale',
    groups: [
      { titleKey: 'catA', items: [LISTINGS[1]].concat(SALE_ITEMS.filter(x => x.price <= 150000)) },
      { titleKey: 'catB', items: [LISTINGS[2], LISTINGS[0]].concat(SALE_ITEMS.filter(x => x.price > 150000 && x.price <= 250000)) },
      {
        titleKey: 'catC',
        items: BUILD_SHEET.map(e => ({
          title: e.hood, dir: e.slug, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'buildEyebrow', noteKey: null, facts: sheetFacts(e, 'build'),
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
        items: RENT_SHEET.map(e => ({
          title: e.hood, dir: e.slug, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'rentEyebrow', noteKey: null, facts: sheetFacts(e, 'rent'),
        })),
      },
    ],
  },
];


const DESIGN1 = {
  title: 'Kolonos 1',
  dir: 'design1',
  photos: ['p1','p2','p3','p4','p5','p6'],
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
  photos: ['p1','p2','p3','p4','p5','p6'],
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
  photos: ['p1','p2','p3','p4','p5','p6'],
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
  photos: ['p1','p2','p3','p4','p5','p6','p7'],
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
  photos: ['p1','p2','p3','p4','p5','p6'],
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
  photos: ['p1','p2','p3','p4','p5','p6'],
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
  photos: ['p1','p2','p3','p4','p5','p6','p7'],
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
  photos: ['p1','p2','p3','p4','p5','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Koukaki 1',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Koukaki'],
  ],
};

const DESIGN10 = {
  title: 'Koukaki 2',
  dir: 'design10',
  photos: ['p1','p2','p3','p4','p5','p6'],
  altsKey: 'designAlt',
  altsTitle: 'Koukaki 2',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Koukaki'],
  ],
};

const DESIGN11 = {
  title: 'Pagrati',
  dir: 'design11',
  photos: ['p1','p2','p3','p4','p5','p6','p7'],
  altsKey: 'designAlt',
  altsTitle: 'Pagrati',
  eyebrowKey: 'designEyebrow',
  noteKey: null,
  facts: l => [
    [l.fNeigh, 'Pagrati'],
  ],
};

const DESIGNS = [DESIGN11, DESIGN3, DESIGN4, DESIGN9, DESIGN10, DESIGN1, DESIGN2, DESIGN5, DESIGN6, DESIGN7, DESIGN8];

const T = {
  en: {
    brandTag: 'Real estate in Athens',
    langLabel: 'Language',
    navMenu: 'Menu',
    navAbout: 'About us',
    navSale: 'Apartments for sale',
    navRent: 'Apartments for rent',
    navDone: 'Renovations by us',
    navDesigns: 'Designs by us',
    navDev: 'Projects in development',
    headerTitle: 'Homes and investments in central Athens',
    headerFact: 'Athens, Greece',
    headerIntro: 'Raphael Real Estate is an Athens brokerage. We help Greek and international buyers find, value and buy apartments in the city’s central neighbourhoods.',
    heroAlt: 'The Acropolis of Athens seen from Philopappos Hill',
    credit: 'Acropolis from Philopappos Hill. Photo: A.Savin, CC BY-SA 3.0, via Wikimedia Commons.',
    listingsHeading: 'For sale',
    catA: 'Apartments up to €150,000',
    catB: 'Apartments €150,000–€250,000',
    catC: 'Buildings and premium apartments over €250,000',
    rentHeading: 'Apartments for rent',
    buildingsHeading: 'Buildings for sale',
    saleEyebrow: 'Apartment for sale',
    rentEyebrow: 'Apartment for rent',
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
    l2floor: 'Ground', l2size: '55 m²', l2price: '€150,000',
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
    aboutBody: 'Our team has 5 years of experience in the Greek real estate market. We source deals for investors and have our own renovation team. Our team includes a lawyer, a notary, an engineer, an architect and a designer, so every stage of the purchase is handled by a professional.',
    teamAlt: 'Our renovation team on site',
    doneHeading: 'Renovations by us',
    designsHeading: 'Designs by us',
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
    introPhone: 'Raphael Real Estate is a development company working in Greek real estate, with a focus on Athens and the surrounding area. For five years we have sourced deals for investors and renovated and designed apartments with our own team. A lawyer, a notary, an engineer, an architect and a designer work alongside us, so every step is handled by a professional. We like to keep it simple and personal: tell us what you are looking for and we will guide you through it.',
    services5: [
      { name: 'Hospitality and residential development' },
      { name: 'Deal sourcing for investors' },
      { name: 'Renovations' },
      { name: 'Interior design and styling' },
      { name: 'Long-term property management' },
    ],
    services: [
      { name: 'Investor guidance' },
      { name: 'Deal sourcing and property sales' },
      { name: 'Renovation and interior design' },
    ],
    contactHeading: 'Talk to us',
    contactBody: 'Tell us what you are looking for, or ask about a listing, and we will reply on WhatsApp.',
    contactButton: 'Chat on WhatsApp',
    closing: 'Listed 29 Nov 2026. More properties are being added.',
    instagram: 'Instagram',
  },
  he: {
    brandTag: 'נדל״ן באתונה',
    langLabel: 'שפה',
    navMenu: 'תפריט',
    navAbout: 'מי אנחנו',
    navSale: 'דירות למכירה',
    navRent: 'דירות להשכרה',
    navDone: 'שיפוצים שביצענו',
    navDesigns: 'עיצובים שעשינו',
    navDev: 'פרויקטים בפיתוח',
    headerTitle: 'דירות והשקעות במרכז אתונה',
    headerFact: 'אתונה, יוון',
    headerIntro: 'רפאל נדל״ן היא חברת תיווך באתונה. אנחנו מלווים קונים מיוון ומהעולם בחיפוש, בהערכה ובקנייה של דירות בשכונות המרכז.',
    heroAlt: 'האקרופוליס של אתונה מגבעת פילופאפוס',
    credit: 'האקרופוליס מגבעת פילופאפוס. צילום: A.Savin, רישיון CC BY-SA 3.0, ויקימדיה קומונס.',
    listingsHeading: 'למכירה',
    catA: 'דירות עד €150,000',
    catB: 'דירות €150,000–€250,000',
    catC: 'בניינים ודירות פרימיום מעל €250,000',
    rentHeading: 'דירות להשכרה',
    buildingsHeading: 'בניינים למכירה',
    saleEyebrow: 'דירה למכירה',
    rentEyebrow: 'דירה להשכרה',
    buildEyebrow: 'בניין למכירה',
    fBeds: 'חדרי שינה', fOutdoor: 'מרפסת / חצר', fCondition: 'מצב', fEstRent: 'שכירות משוערת', fRent: 'שכירות', fFurnished: 'ריהוט', fFloors: 'קומות',
    _lang: 'he',
    l1eyebrow: 'דירה באמבלוקיפי',
    l1alts: [
      'סלון עם רצפת פרקט',
      'אזור המגורים הנפתח למרפסת',
      'מטבח עם מגירות בהירות ומשטח שחור',
      'חדר שינה עם דלת למרפסת',
      'חדר שינה עם ארון קיר',
      'חדר אמבטיה עם מקלחון',
      'מרפסת עם מעקה זכוכית מעל החצר',
      'מסדרון כניסה ומעלית',
    ],
    fNeigh: 'שכונה', fFloor: 'קומה', fSize: 'שטח', fLayout: 'חלוקה', fAspect: 'כיוון', fPrice: 'מחיר',
    layoutShared: 'חדר שינה וסלון',
    l1floor: '1', l1size: '60 מ״ר', l1aspect: 'צד אחורי', l1price: '€220,000',
    l1note: 'הבניין כולו שופץ מבית ומחוץ, כל התשתיות חדשות',
    l2eyebrow: 'דירה בפטרלונה',
    l2alts: [
      'סלון עם ספת קרם ושולחן זכוכית',
      'פינת ישיבה ליד החלון עם כורסה',
      'מטבח עם ארונות לבנים ומשטח עץ',
      'חדר שינה עם מיטת עץ וקיר כחול',
      'חצר אחורית פרטית עם ספסל קש',
      'פינת ישיבה בחצר עם שתי כורסאות קש',
    ],
    l2floor: 'קרקע', l2size: '55 מ״ר', l2price: '€150,000',
    l2note: 'קרוב מאוד לתחנת המטרו. הבניין כולו שופץ, מבית ומחוץ. מרוהטת לחלוטין, עם חצר אחורית פרטית לחלוטין, מחסן בתוך הדירה ו-2 מזגנים. מושכרת כרגע ב-€600 לחודש.',
    l3eyebrow: 'דירה בקליטאה',
    l3alts: [
      'סלון עם ספה ודלת מרפסת',
      'אזור מגורים ופינת אוכל מהכניסה',
      'אזור מגורים ואוכל עם תאורת תקרה',
      'פינת אוכל עם מנורת תלייה',
      'מטבח עם ארונות לבנים ומשטח שחור',
      'חדר אמבטיה עם מראה עגולה וכיור מונח',
      'מסדרון עם הצצה לחדר השינה',
    ],
    l3size: '54 מ״ר', l3price: '€190,000',
    l3note: 'סלון פונה לקדמה וחדר שינה פונה לחלק האחורי. 2 מרפסות.',
    aboutHeading: 'עלינו',
    aboutBody: 'לצוות שלנו ניסיון של 5 שנים בשוק הנדל״ן ביוון. אנו מאתרים עסקאות עבור משקיעים, ויש לנו צוות שיפוצים משלנו. הצוות שלנו כולל עורך דין, נוטריון, מהנדס, אדריכל ומעצב, כך שכל שלב בתהליך הרכישה מטופל על ידי איש מקצוע.',
    teamAlt: 'צוות השיפוצים שלנו בשטח',
    doneHeading: 'שיפוצים שביצענו',
    designsHeading: 'עיצובים שעשינו',
    designsSoon: 'פרויקטי עיצוב יתווספו כאן בקרוב.',
    designEyebrow: 'פרויקט עיצוב',
    designAlt: (n, i) => `${n}, תמונה ${i}`,
    devHeading: 'פרויקטים בפיתוח',
    devEyebrow: 'פרויקט בפיתוח',
    fBuilding: 'בניין',
    fType: 'סוג',
    done1eyebrow: 'פרויקט שהושלם',
    done1type: 'פנטהאוז',
    done2type: 'מיני פנטהאוז',
    done2layout: 'סטודיו',
    done3type: 'דירה',
    done3layout: '2 חדרי שינה',
    done3alts: ['מטבח מודרני עם תנור אינטגרלי וכירי זכוכית', 'אי מטבח עם תאורת תלייה', 'חדר שינה עם מאוורר תקרה ודלת מרפסת', 'חדר שינה שני עם מאוורר תקרה', 'כיור מונח עם ברז פליז', 'סלון עם דלתות מרפסת'],
    done3body: 'דירה בשטח 70 מ״ר בפסירי, עם שני חדרי שינה ומטבח וחדר רחצה מודרניים.',
    done4body: 'שיפוץ דירה בשטח 55 מ״ר.',
    done4alts: ['מטבח משופץ עם ארונות בגוון ירוק מרווה', 'ארונות מטבח וכיריים אינדוקציה', 'חדר עם רצפת פרקט חדשה בדוגמת הירינגבון', 'חדר רחצה משופץ עם מראה עם תאורה אחורית ומקלחון', 'מקלחון עם אריחים ירוקים כהים'],
    done5type: 'דירת אירוח (Airbnb)',
    done5body: 'ליד האקרופוליס.',
    done5alts: ['חדר שינה עם משענת ראש מקש וגופי תאורה תלויים', 'חדר רחצה עם מראה עגולה עם תאורה אחורית ומקלחון', 'מטבח עם קיר אריחים כחולים ופינת קפה', 'סלון עם סלי קיר דקורטיביים ומאוורר תקרה', 'סלון עם ספה פינתית ומטבח פתוח'],
    done6body: 'שיפוץ דירה בשטח 50 מ״ר. הפכנו את המטבח לחדר שינה ויצרנו שני חדרי שינה במקום אחד.',
    done6alts: ['מטבח עם ארונות לבנים ומבט אל אזור המגורים', 'מטבח ופרוזדור כניסה', 'חדר רחצה עם מראה עם תאורה אחורית ואסלה תלויה', 'מקלחון עם מחיצת זכוכית', 'חדר שינה עם דלת מרפסת ורצפת פרקט', 'חדר שינה עם ארון קיר ורצפת פרקט'],
    done2alts: ['אזור מגורים בסטודיו', 'חדר שינה עם מיטה זוגית', 'מרפסת פרטית עם כורסאות ושמשייה', 'דלפק מטבח ותנור', 'מקלחת גשם בחדר הרחצה'],
    done1body: 'פנטהאוז בשטח 60 מ״ר בקליתאה. הדירה הייתה דירת חדר שינה אחד, ויצרנו בה שני חדרי שינה.',
    done1alts: ['ארונות מובנים בחדר השינה', 'מטבח מקביל עם ארונות לבנים', 'מראה עגולה עם תאורה אחורית מעל כיור האמבטיה', 'חדר רחצה עם מקלחון', 'חדר שינה עם מסגרת מיטה חדשה', 'חדר שינה עם מזגן', 'מסדרון לכיוון אזור המגורים', 'מקרר משולב בארון'],
    fApartments: 'דירות',
    devBody: 'בניין בשטח 350 מ״ר בפטראלונה, שיחולק ל-8 דירות בביצוע באיכות גבוהה. בגג יהיו פינות ישיבה משותפות, ציוד כושר וג׳קוזי. בבניין תימכר גם דירת גולדן ויזה אחת.',
    devAlt: 'פרויקט הפיתוח בפטראלונה',
    devAltRender: 'הדמיית עיצוב של הבניין המוכן',
    devAltToday: 'הבניין בפטראלונה כפי שהוא כיום',
    devAltComposite: 'הדמיית עיצוב לפני ואחרי',
    devCapViz: 'הדמיית עיצוב',
    devCapToday: 'הבניין כיום',
    comingSoon: 'פרטים בקרוב.',
    servicesHeading: 'מה אנחנו עושים',
    introPhone: 'רפאל נדל״ן היא חברת יזמות בתחום הנדל״ן ביוון, עם התמקדות באתונה והסביבה. כבר חמש שנים שאנחנו מאתרים עסקאות למשקיעים, ומשפצים ומעצבים דירות עם צוות משלנו. לצידנו עורך דין, נוטריון, מהנדס, אדריכל ומעצב, כך שכל שלב מטופל על ידי איש מקצוע. אצלנו הכול פשוט ואישי: ספרו לנו מה אתם מחפשים ונלווה אתכם בדרך.',
    services5: [
      { name: 'יזמות בתחום המלונאות והדיור' },
      { name: 'איתור עסקאות למשקיעים' },
      { name: 'שיפוצים' },
      { name: 'עיצוב פנים וסטיילינג' },
      { name: 'ניהול נכסים לטווח ארוך' },
    ],
    services: [
      { name: 'לווי משקיעים' },
      { name: 'איתור עסקאות ומכירת נכסים' },
      { name: 'שיפוצים ועיצוב פנים' },
    ],
    contactHeading: 'דברו איתנו',
    contactBody: 'ספרו לנו מה אתם מחפשים או שאלו על נכס, ונענה בוואטסאפ.',
    contactButton: 'שליחת וואטסאפ',
    closing: 'פורסם ב-29 בנובמבר 2026. נכסים נוספים בדרך.',
    instagram: 'אינסטגרם',
  },
  el: {
    brandTag: 'Ακίνητα στην Αθήνα',
    langLabel: 'Γλώσσα',
    navMenu: 'Μενού',
    navAbout: 'Ποιοι είμαστε',
    navSale: 'Διαμερίσματα προς πώληση',
    navRent: 'Διαμερίσματα προς ενοικίαση',
    navDone: 'Ανακαινίσεις από εμάς',
    navDesigns: 'Σχεδιασμοί από εμάς',
    navDev: 'Έργα σε εξέλιξη',
    headerTitle: 'Κατοικίες και επενδύσεις στο κέντρο της Αθήνας',
    headerFact: 'Αθήνα, Ελλάδα',
    headerIntro: 'Η Raphael Real Estate είναι μεσιτικό γραφείο στην Αθήνα. Βοηθάμε Έλληνες και διεθνείς αγοραστές να βρουν, να αξιολογήσουν και να αγοράσουν διαμερίσματα στις κεντρικές γειτονιές της πόλης.',
    heroAlt: 'Η Ακρόπολη της Αθήνας από τον λόφο του Φιλοπάππου',
    credit: 'Η Ακρόπολη από τον λόφο του Φιλοπάππου. Φωτογραφία: A.Savin, CC BY-SA 3.0, Wikimedia Commons.',
    listingsHeading: 'Προς πώληση',
    catA: 'Διαμερίσματα έως €150.000',
    catB: 'Διαμερίσματα €150.000–€250.000',
    catC: 'Κτίρια και διαμερίσματα premium άνω των €250.000',
    rentHeading: 'Διαμερίσματα προς ενοικίαση',
    buildingsHeading: 'Κτίρια προς πώληση',
    saleEyebrow: 'Διαμέρισμα προς πώληση',
    rentEyebrow: 'Διαμέρισμα προς ενοικίαση',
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
    l2floor: 'Ισόγειο', l2size: '55 τ.μ.', l2price: '150.000 €',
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
    aboutBody: 'Η ομάδα μας έχει 5 χρόνια εμπειρίας στην ελληνική αγορά ακινήτων. Εντοπίζουμε ευκαιρίες για επενδυτές και διαθέτουμε δική μας ομάδα ανακαινίσεων. Η ομάδα μας περιλαμβάνει δικηγόρο, συμβολαιογράφο, μηχανικό, αρχιτέκτονα και διακοσμητή, ώστε κάθε στάδιο της αγοράς να γίνεται από επαγγελματία.',
    teamAlt: 'Η ομάδα ανακαινίσεών μας στο εργοτάξιο',
    doneHeading: 'Ανακαινίσεις από εμάς',
    designsHeading: 'Σχεδιασμοί από εμάς',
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
    introPhone: 'Η Raphael Real Estate είναι εταιρεία ανάπτυξης ακινήτων στην Ελλάδα, με επίκεντρο την Αθήνα και τα περίχωρα. Εδώ και πέντε χρόνια εντοπίζουμε ευκαιρίες για επενδυτές και ανακαινίζουμε και σχεδιάζουμε διαμερίσματα με τη δική μας ομάδα. Δίπλα μας είναι δικηγόρος, συμβολαιογράφος, μηχανικός, αρχιτέκτονας και διακοσμητής, ώστε κάθε στάδιο να γίνεται από επαγγελματία. Μας αρέσει να τα κρατάμε απλά και προσωπικά: πείτε μας τι ψάχνετε και θα σας καθοδηγήσουμε.',
    services5: [
      { name: 'Ανάπτυξη έργων φιλοξενίας και κατοικίας' },
      { name: 'Εντοπισμός ευκαιριών για επενδυτές' },
      { name: 'Ανακαινίσεις' },
      { name: 'Εσωτερική διακόσμηση και styling' },
      { name: 'Διαχείριση ακινήτων μακράς διάρκειας' },
    ],
    services: [
      { name: 'Καθοδήγηση επενδυτών' },
      { name: 'Εντοπισμός ευκαιριών και πώληση ακινήτων' },
      { name: 'Ανακαινίσεις και διακόσμηση' },
    ],
    contactHeading: 'Μιλήστε μαζί μας',
    contactBody: 'Πείτε μας τι ψάχνετε ή ρωτήστε για ένα ακίνητο και θα απαντήσουμε στο WhatsApp.',
    contactButton: 'Συνομιλία στο WhatsApp',
    closing: 'Δημοσιεύτηκε στις 29 Νοε 2026. Περισσότερα ακίνητα προστίθενται.',
    instagram: 'Instagram',
  },
  fr: {
    brandTag: 'Immobilier à Athènes',
    langLabel: 'Langue',
    navMenu: 'Menu',
    navAbout: 'Qui sommes-nous',
    navSale: 'Appartements à vendre',
    navRent: 'Appartements à louer',
    navDone: 'Rénovations par nos soins',
    navDesigns: 'Designs par nos soins',
    navDev: 'Projets en développement',
    headerTitle: 'Logements et investissements au centre d’Athènes',
    headerFact: 'Athènes, Grèce',
    headerIntro: 'Raphael Real Estate est une agence immobilière à Athènes. Nous aidons les acheteurs grecs et internationaux à trouver, évaluer et acheter des appartements dans les quartiers centraux.',
    heroAlt: 'L’Acropole d’Athènes vue de la colline de Philopappos',
    credit: 'L’Acropole vue de la colline de Philopappos. Photo : A.Savin, CC BY-SA 3.0, Wikimedia Commons.',
    listingsHeading: 'À vendre',
    catA: 'Appartements jusqu’à 150 000 €',
    catB: 'Appartements 150 000 €–250 000 €',
    catC: 'Immeubles et appartements premium à plus de 250 000 €',
    rentHeading: 'Appartements à louer',
    buildingsHeading: 'Immeubles à vendre',
    saleEyebrow: 'Appartement à vendre',
    rentEyebrow: 'Appartement à louer',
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
    l2floor: 'Rez-de-chaussée', l2size: '55 m²', l2price: '150 000 €',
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
    aboutBody: 'Notre équipe compte 5 ans d’expérience sur le marché immobilier grec. Nous dénichons des opportunités pour les investisseurs et disposons de notre propre équipe de rénovation. Notre équipe comprend un avocat, un notaire, un ingénieur, un architecte et un décorateur, afin que chaque étape de l’achat soit menée par un professionnel.',
    teamAlt: 'Notre équipe de rénovation sur le chantier',
    doneHeading: 'Rénovations par nos soins',
    designsHeading: 'Designs par nos soins',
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
    introPhone: 'Raphael Real Estate est une société de développement immobilier en Grèce, centrée sur Athènes et sa région. Depuis cinq ans, nous trouvons des opportunités pour les investisseurs et nous rénovons et aménageons des appartements avec notre propre équipe. Un avocat, un notaire, un ingénieur, un architecte et un décorateur travaillent à nos côtés, pour que chaque étape soit confiée à un professionnel. Chez nous, tout reste simple et personnel : dites-nous ce que vous cherchez et nous vous guidons pas à pas.',
    services5: [
      { name: 'Développement hôtelier et résidentiel' },
      { name: 'Recherche d’opportunités pour investisseurs' },
      { name: 'Rénovations' },
      { name: 'Design d’intérieur et stylisme' },
      { name: 'Gestion locative longue durée' },
    ],
    services: [
      { name: 'Accompagnement des investisseurs' },
      { name: 'Recherche d’opportunités et vente de biens' },
      { name: 'Rénovation et décoration d’intérieur' },
    ],
    contactHeading: 'Parlez-nous',
    contactBody: 'Dites-nous ce que vous cherchez ou posez une question sur un bien, nous répondons sur WhatsApp.',
    contactButton: 'Discuter sur WhatsApp',
    closing: 'Publié le 29 nov. 2026. D’autres biens arrivent.',
    instagram: 'Instagram',
  },
};

let lang = (new URLSearchParams(location.search).get('lang') || 'en');
if (!T[lang]) lang = 'en';

function t(key) { return T[lang][key]; }

function render() {
  const dir = lang === 'he' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll('#team-collage img').forEach(img => {
    if (!img.dataset.lb) { img.dataset.lb = '1'; img.addEventListener('click', () => openLightbox(img.src, img.alt)); }
  });

  document.querySelectorAll('#langbtns button, #menulang button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  function buildCard(item, idx) {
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
    title.textContent = item.title;
    card.appendChild(title);

    if (item.photos.length) {
      const carousel = document.createElement('div');
      carousel.className = 'carousel';
      const track = document.createElement('div');
      track.className = 'track';
      const altList = item.alts ? item.alts[lang] : (typeof t(item.altsKey) === 'function' ? item.photos.map((_, i) => t(item.altsKey)(item.altsTitle, i + 1)) : t(item.altsKey));
      altList.forEach((alt, i) => {
        const img = document.createElement('img');
        img.src = 'photos/' + item.dir + '/' + item.photos[i] + '.jpg';
        img.alt = alt;
        img.addEventListener('click', () => openLightbox(img.src, img.alt));
        img.addEventListener('load', () => updateCarButtons(track));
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
      grp.items.forEach((item, idx) => { ltrack.appendChild(buildCard(item, idx)); });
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
  if (dsgn) { dsgn.innerHTML = ''; DESIGNS.forEach((item, idx) => { dsgn.appendChild(buildCard(item, idx)); }); }

  const dwrap = document.getElementById('done');
  dwrap.innerHTML = '';
  [DONE3, DONE5, DONE1, DONE2, DONE4, DONE6].forEach((item, idx) => { dwrap.appendChild(buildCard(item, idx)); });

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
    const div = document.createElement('div');
    div.className = 'svc';
    const n = document.createElement('div'); n.className = 'svcname'; n.textContent = s.name;
    div.appendChild(n);
    svc5.appendChild(div);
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

function openLightbox(src, alt) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbimg');
  img.src = src; img.alt = alt;
  lb.hidden = false;
}
function closeLightbox() { document.getElementById('lightbox').hidden = true; }

function setView(v) {
  document.querySelectorAll('[data-view-section]').forEach(m => { m.hidden = m.dataset.viewSection !== v; });
  const dev = document.getElementById('devarticle');
  const slot = document.getElementById(v === 'dev' ? 'devslot-view' : 'devslot-home');
  if (dev && slot) slot.appendChild(dev);
  document.querySelectorAll('#menupanel button').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  document.getElementById('menupanel').hidden = true;
  document.getElementById('menubtn').setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0 });
  updateAllCarButtons();
}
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

if (!SHOW_DESIGNS) { document.querySelectorAll('[data-view="designs"], #view-designs').forEach(e => e.remove()); }
