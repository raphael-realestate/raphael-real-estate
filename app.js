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
  { hood: 'Exarchia', price: 105000, size: 40, floor: 'SB', beds: '1', outdoor: 'yard', renovated: 1 },
  { hood: 'Metaxourgeio', price: 110000, slug: 'sale03', size: 45, floor: '5', outdoor: 'balcony', estRent: 650, renovated: 1 },
  { hood: 'Kypseli', price: 128500, size: 42, floor: '2', beds: '1', renovated: 1 },
  { hood: 'Kypseli', price: 130000, size: 49, floor: 'G', slug: 'sale04', outdoor: 'balcony', renovated: 1 },
  { hood: 'Kypseli', price: 130000, size: 49, floor: 'RG', beds: '1', outdoor: 'balcony', renovated: 1 },
  { hood: 'Egaleo', price: 138000, slug: 'sale05', size: 37, floor: '1', beds: 'studio', outdoor: 'balcony', renovated: 1 },
  { hood: 'Kypseli', price: 145000, size: 70, floor: '3', beds: '2', outdoor: 'balcony', renovated: 0 },
  { hood: 'Kypseli', price: 149000, slug: 'sale06', size: 66, floor: '3', beds: '1', outdoor: 'balcony', renovated: 0 },
  { hood: 'Pagrati', price: 149000, slug: 'sale07', size: 30, floor: '2', beds: 'studio', outdoor: 'balcony', estRent: 650, renovated: 1 },
  { hood: 'Zografou', price: 180000, size: 97, floor: '3', beds: '3', outdoor: 'balcony', renovated: 0 },
  { hood: 'Pagrati', price: 188000, slug: 'sale08', size: 56, outdoor: 'balcony', renovated: 1 },
  { hood: 'Exarchia', price: 250000, slug: 'sale09', size: 48, floor: '2', beds: '1', renovated: 1 },
];

const RENT_SHEET = [
  { hood: 'Vironas', rent: 400, slug: 'rent01', size: 22, beds: 'studio', floor: 'G', outdoor: 'yard' },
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
  sale07: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  sale08: ['p1', 'p2', 'p3', 'p4', 'p5'],
  sale09: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'],
  rent01: ['p1', 'p2', 'p3', 'p4', 'p5'],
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
  sale07: {"en": ["Open-plan living area and kitchen", "Kitchen toward the balcony door", "Room with fitted wardrobe", "Bathroom", "Balcony", "Building facade"], "he": ["אזור מגורים ומטבח פתוחים", "מטבח לכיוון דלת המרפסת", "חדר עם ארון מובנה", "חדר רחצה", "מרפסת", "חזית הבניין"], "el": ["Ενιαίος χώρος καθιστικού και κουζίνας", "Κουζίνα προς την πόρτα του μπαλκονιού", "Δωμάτιο με εντοιχισμένη ντουλάπα", "Μπάνιο", "Μπαλκόνι", "Πρόσοψη κτιρίου"], "fr": ["Séjour et cuisine ouverts", "Cuisine vers la porte du balcon", "Chambre avec placard intégré", "Salle de bain", "Balcon", "Façade de l’immeuble"]},
  sale08: {"en": ["Open kitchen and dining area", "Room with desk", "Dining area", "Bathroom with washing machine", "Shower"], "he": ["מטבח פתוח ואזור אוכל", "חדר עם שולחן עבודה", "אזור אוכל", "חדר רחצה עם מכונת כביסה", "מקלחת"], "el": ["Ανοιχτή κουζίνα και τραπεζαρία", "Δωμάτιο με γραφείο", "Τραπεζαρία", "Μπάνιο με πλυντήριο", "Ντους"], "fr": ["Cuisine ouverte et salle à manger", "Chambre avec bureau", "Salle à manger", "Salle de bain avec lave-linge", "Douche"]},
  sale09: {"en": ["Living room", "Living and dining area", "Kitchen", "Bedroom", "Bathroom", "Living room with sofa"], "he": ["סלון", "אזור ישיבה ואוכל", "מטבח", "חדר שינה", "חדר רחצה", "סלון עם ספה"], "el": ["Σαλόνι", "Σαλόνι και τραπεζαρία", "Κουζίνα", "Υπνοδωμάτιο", "Μπάνιο", "Σαλόνι με καναπέ"], "fr": ["Salon", "Salon et salle à manger", "Cuisine", "Chambre", "Salle de bain", "Salon avec canapé"]},
  rent01: {"en": ["Main room", "Kitchen", "Bathroom", "Private yard", "Yard with planters"], "he": ["החדר המרכזי", "מטבח", "חדר רחצה", "חצר פרטית", "חצר עם עציצים"], "el": ["Κύριο δωμάτιο", "Κουζίνα", "Μπάνιο", "Ιδιωτική αυλή", "Αυλή με γλάστρες"], "fr": ["Pièce principale", "Cuisine", "Salle de bain", "Cour privée", "Cour avec jardinières"]},
  rent02: {"en": ["Living room with fireplace", "Kitchen", "Bedroom", "Shower", "Fireplace lounge", "Dining area"], "he": ["סלון עם אח", "מטבח", "חדר שינה", "מקלחת", "פינת ישיבה עם אח", "אזור אוכל"], "el": ["Σαλόνι με τζάκι", "Κουζίνα", "Υπνοδωμάτιο", "Ντους", "Γωνιά με τζάκι", "Τραπεζαρία"], "fr": ["Salon avec cheminée", "Cuisine", "Chambre", "Douche", "Coin cheminée", "Salle à manger"]},
  bldg01: {"en": ["Aerial view of the property today", "Architectural rendering", "Facade rendering", "Floor plan"], "he": ["מבט אווירי על הנכס כיום", "הדמיה אדריכלית", "הדמיית חזית", "תוכנית קומה"], "el": ["Εναέρια άποψη του ακινήτου σήμερα", "Αρχιτεκτονική απεικόνιση", "Απεικόνιση πρόσοψης", "Κατόψη"], "fr": ["Vue aérienne du bien aujourd’hui", "Rendu architectural", "Rendu de la façade", "Plan d’étage"]},
  bldg02: {"en": ["Studio with sofa and bed", "Studio apartment", "Living area with kitchenette", "Bedroom with mural wall", "Two-bed room", "Bedroom"], "he": ["סטודיו עם ספה ומיטה", "דירת סטודיו", "אזור מגורים עם מטבחון", "חדר שינה עם קיר ציור", "חדר עם שתי מיטות", "חדר שינה"], "el": ["Στούντιο με καναπέ και κρεβάτι", "Διαμέρισμα στούντιο", "Καθιστικό με κουζινάκι", "Υπνοδωμάτιο με τοιχογραφία", "Δωμάτιο με δύο κρεβάτια", "Υπνοδωμάτιο"], "fr": ["Studio avec canapé et lit", "Appartement studio", "Séjour avec kitchenette", "Chambre avec mur peint", "Chambre avec deux lits", "Chambre"]},
};

const SECTIONS = [
  {
    headingKey: 'listingsHeading',
    items: LISTINGS.concat(SALE_SHEET.map(e => ({
      title: e.hood, dir: e.slug, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'saleEyebrow', noteKey: null, facts: sheetFacts(e, 'sale'),
    }))),
  },
  {
    headingKey: 'rentHeading',
    items: RENT_SHEET.map(e => ({
      title: e.hood, dir: e.slug, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'rentEyebrow', noteKey: null, facts: sheetFacts(e, 'rent'),
    })),
  },
  {
    headingKey: 'buildingsHeading',
    items: BUILD_SHEET.map(e => ({
      title: e.hood, dir: e.slug, photos: SHEET_PHOTOS[e.slug] || [], alts: PHOTO_ALTS[e.slug], eyebrowKey: 'buildEyebrow', noteKey: null, facts: sheetFacts(e, 'build'),
    })),
  },
];


const T = {
  en: {
    brandTag: 'Real estate in Athens',
    langLabel: 'Language',
    headerTitle: 'Homes and investments in central Athens',
    headerFact: 'Athens, Greece',
    headerIntro: 'Raphael Real Estate is an Athens brokerage. We help Greek and international buyers find, value and buy apartments in the city’s central neighbourhoods.',
    heroAlt: 'The Acropolis of Athens seen from Philopappos Hill',
    credit: 'Acropolis from Philopappos Hill. Photo: A.Savin, CC BY-SA 3.0, via Wikimedia Commons.',
    listingsHeading: 'For sale',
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
    l1note: 'The whole building has been renovated, inside and out.',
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
    doneHeading: 'Completed projects',
    devHeading: 'Projects in development',
    devEyebrow: 'Development project',
    fBuilding: 'Building',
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
    services: [
      { name: 'Apartment sales', detail: 'Homes for sale in central Athens, from the first viewing to the notary.' },
      { name: 'Investor guidance', detail: 'Yield estimates, renovation potential and Golden Visa eligible properties.' },
      { name: 'Selling your property', detail: 'Pricing, photography and marketing in Greek, English and Hebrew.' },
    ],
    contactHeading: 'Talk to us',
    contactBody: 'Tell us what you are looking for, or ask about a listing, and we will reply on WhatsApp.',
    contactButton: 'Chat on WhatsApp',
    closing: 'Listed 29 Nov 2026. More properties are being added.',
  },
  he: {
    brandTag: 'נדל״ן באתונה',
    langLabel: 'שפה',
    headerTitle: 'דירות והשקעות במרכז אתונה',
    headerFact: 'אתונה, יוון',
    headerIntro: 'רפאל נדל״ן היא חברת תיווך באתונה. אנחנו מלווים קונים מיוון ומהעולם בחיפוש, בהערכה ובקנייה של דירות בשכונות המרכז.',
    heroAlt: 'האקרופוליס של אתונה מגבעת פילופאפוס',
    credit: 'האקרופוליס מגבעת פילופאפוס. צילום: A.Savin, רישיון CC BY-SA 3.0, ויקימדיה קומונס.',
    listingsHeading: 'למכירה',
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
    l1note: 'הבניין כולו שופץ, מבית ומחוץ.',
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
    doneHeading: 'פרויקטים שביצענו',
    devHeading: 'פרויקטים בפיתוח',
    devEyebrow: 'פרויקט בפיתוח',
    fBuilding: 'בניין',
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
    services: [
      { name: 'מכירת דירות', detail: 'דירות למכירה במרכז אתונה, מהצפייה הראשונה ועד להשלמת העסקה.' },
      { name: 'ליווי משקיעים', detail: 'הערכות תשואה, פוטנציאל שיפוץ ונכסים שמתאימים לגולדן ויזה.' },
      { name: 'מכירת הנכס שלכם', detail: 'תמחור, צילום ושיווק ביוונית, באנגלית ובעברית.' },
    ],
    contactHeading: 'דברו איתנו',
    contactBody: 'ספרו לנו מה אתם מחפשים או שאלו על נכס, ונענה בוואטסאפ.',
    contactButton: 'שליחת וואטסאפ',
    closing: 'פורסם ב-29 בנובמבר 2026. נכסים נוספים בדרך.',
  },
  el: {
    brandTag: 'Ακίνητα στην Αθήνα',
    langLabel: 'Γλώσσα',
    headerTitle: 'Κατοικίες και επενδύσεις στο κέντρο της Αθήνας',
    headerFact: 'Αθήνα, Ελλάδα',
    headerIntro: 'Η Raphael Real Estate είναι μεσιτικό γραφείο στην Αθήνα. Βοηθάμε Έλληνες και διεθνείς αγοραστές να βρουν, να αξιολογήσουν και να αγοράσουν διαμερίσματα στις κεντρικές γειτονιές της πόλης.',
    heroAlt: 'Η Ακρόπολη της Αθήνας από τον λόφο του Φιλοπάππου',
    credit: 'Η Ακρόπολη από τον λόφο του Φιλοπάππου. Φωτογραφία: A.Savin, CC BY-SA 3.0, Wikimedia Commons.',
    listingsHeading: 'Προς πώληση',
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
    l1note: 'Ολόκληρο το κτίριο έχει ανακαινιστεί, εσωτερικά και εξωτερικά.',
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
    doneHeading: 'Ολοκληρωμένα έργα',
    devHeading: 'Έργα σε εξέλιξη',
    devEyebrow: 'Έργο σε ανάπτυξη',
    fBuilding: 'Κτίριο',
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
    services: [
      { name: 'Πωλήσεις διαμερισμάτων', detail: 'Διαμερίσματα προς πώληση στο κέντρο της Αθήνας, από την πρώτη επίσκεψη έως το συμβόλαιο.' },
      { name: 'Καθοδήγηση επενδυτών', detail: 'Εκτιμήσεις απόδοσης, δυνατότητες ανακαίνισης και ακίνητα κατάλληλα για Χρυσή Βίζα.' },
      { name: 'Πώληση του ακινήτου σας', detail: 'Τιμολόγηση, φωτογράφηση και προβολή στα ελληνικά, αγγλικά και εβραϊκά.' },
    ],
    contactHeading: 'Μιλήστε μαζί μας',
    contactBody: 'Πείτε μας τι ψάχνετε ή ρωτήστε για ένα ακίνητο και θα απαντήσουμε στο WhatsApp.',
    contactButton: 'Συνομιλία στο WhatsApp',
    closing: 'Δημοσιεύτηκε στις 29 Νοε 2026. Περισσότερα ακίνητα προστίθενται.',
  },
  fr: {
    brandTag: 'Immobilier à Athènes',
    langLabel: 'Langue',
    headerTitle: 'Logements et investissements au centre d’Athènes',
    headerFact: 'Athènes, Grèce',
    headerIntro: 'Raphael Real Estate est une agence immobilière à Athènes. Nous aidons les acheteurs grecs et internationaux à trouver, évaluer et acheter des appartements dans les quartiers centraux.',
    heroAlt: 'L’Acropole d’Athènes vue de la colline de Philopappos',
    credit: 'L’Acropole vue de la colline de Philopappos. Photo : A.Savin, CC BY-SA 3.0, Wikimedia Commons.',
    listingsHeading: 'À vendre',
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
    l1note: 'L’immeuble entier a été rénové, intérieur et extérieur.',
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
    doneHeading: 'Projets réalisés',
    devHeading: 'Projets en développement',
    devEyebrow: 'Projet en développement',
    fBuilding: 'Immeuble',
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
    services: [
      { name: 'Vente d’appartements', detail: 'Appartements à vendre au centre d’Athènes, de la première visite au notaire.' },
      { name: 'Conseil aux investisseurs', detail: 'Estimations de rendement, potentiel de rénovation et biens éligibles au Golden Visa.' },
      { name: 'Vendre votre bien', detail: 'Prix, photographie et marketing en grec, anglais et hébreu.' },
    ],
    contactHeading: 'Parlez-nous',
    contactBody: 'Dites-nous ce que vous cherchez ou posez une question sur un bien, nous répondons sur WhatsApp.',
    contactButton: 'Discuter sur WhatsApp',
    closing: 'Publié le 29 nov. 2026. D’autres biens arrivent.',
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

  document.querySelectorAll('#langbtns button').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  const wrap = document.getElementById('listings');
  wrap.innerHTML = '';
  SECTIONS.forEach(sec => {
    if (!sec.items.length) return;
    const h = document.createElement('h2');
    h.textContent = t(sec.headingKey);
    wrap.appendChild(h);
    sec.items.forEach((item, idx) => {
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
      const altList = item.alts ? item.alts[lang] : t(item.altsKey);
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

    wrap.appendChild(card);
    });
  });

  document.querySelectorAll('.devgallery img').forEach(img => {
    if (!img.dataset.lb) { img.dataset.lb = '1'; img.addEventListener('click', () => openLightbox(img.src, img.alt)); }
  });

  const svc = document.getElementById('services');
  svc.innerHTML = '';
  t('services').forEach(s => {
    const div = document.createElement('div');
    div.className = 'svc';
    const n = document.createElement('div'); n.className = 'svcname'; n.textContent = s.name;
    const d = document.createElement('div'); d.className = 'svcdetail'; d.textContent = s.detail;
    div.appendChild(n); div.appendChild(d);
    svc.appendChild(div);
  });
}

function scrollTrack(track, dir) {
  const img = track.querySelector('img');
  const step = img ? img.getBoundingClientRect().width + 10 : 300;
  const amount = dir * step;
  track.scrollBy({ left: document.documentElement.dir === 'rtl' ? -amount : amount, behavior: 'smooth' });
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
  document.querySelectorAll('.track').forEach(updateCarButtons);
}

function openLightbox(src, alt) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbimg');
  img.src = src; img.alt = alt;
  lb.hidden = false;
}
function closeLightbox() { document.getElementById('lightbox').hidden = true; }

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
