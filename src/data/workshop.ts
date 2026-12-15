const street = 'Philipp-Pforr-Straße 9A';
const city = '16761 Hennigsdorf';
const phoneNumber = '4917622355822';

export const workshop = {
  name: 'KaRo Motors',
  owner: 'Roman Krich',
  phone: '+49 176 223 558 22',
  phoneHref: `tel:+${phoneNumber}`,
  whatsappHref: `https://wa.me/${phoneNumber}`,
  email: 'info@karo-motors.com',
  street,
  city,
  hours: [
    { days: 'Montag–Freitag', short: 'Mo–Fr', time: '09:00–19:00' },
    { days: 'Samstag', short: 'Sa', time: '10:00–16:00' },
    { days: 'Sonntag', short: 'So', time: 'Geschlossen' },
  ],
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${street}, ${city}`)}`,
};

export const homeCopy = {
  intro: 'Steht die Inspektion an oder leuchtet eine Warnlampe? Rufen Sie uns an und vereinbaren Sie einen Termin.',
  aboutTitle: 'Ihre freie Werkstatt vor Ort.',
  aboutBody: 'Wir warten und reparieren Fahrzeuge in der Philipp-Pforr-Straße 9A. Unser Kfz-Meisterbetrieb ist in der Handwerksrolle der Handwerkskammer Potsdam eingetragen.',
};

export type GroupId = 'pruefung' | 'bremsen-fahrwerk' | 'motor-antrieb' | 'reifen' | 'glas-karosserie';

// The home page overview shows at most this many services per group on phones; the services page lists all.
export const phoneServicesPerGroup = 4;

// featured: services listed first in the home page overview, in this order. On phones only the first
// phoneServicesPerGroup are shown, so a group with more services needs this list. Ids must belong to the group.
export const groups: { id: GroupId; title: string; featured?: string[] }[] = [
  { id: 'pruefung', title: 'Prüfung & Wartung', featured: ['hu-au', 'inspektion', 'oelwechsel', 'fahrzeugdiagnose'] },
  { id: 'bremsen-fahrwerk', title: 'Bremsen, Fahrwerk & Lenkung' },
  { id: 'reifen', title: 'Reifen & Räder' },
  { id: 'motor-antrieb', title: 'Motor & Antrieb', featured: ['zahnriemen', 'kupplung', 'motor', 'getriebe'] },
  { id: 'glas-karosserie', title: 'Glas, Karosserie & Abschleppen' },
];

export type Service = {
  id: string;
  group: GroupId;
  title: string;
  // Label for the home page overview, where phones fit two services per line. Falls back to title.
  shortTitle?: string;
  // Starting price in euros as published by the workshop; null means "auf Anfrage".
  price: number | null;
  // What the starting price refers to, when the service covers more than one job.
  priceFor?: string;
  summary?: string;
  scope?: string[];
  note?: string;
};

// Services follow the owner's service posters (November 2026) and reviewed scope texts (December 2026).
export const services: Service[] = [
  {
    id: 'hu-au',
    group: 'pruefung',
    title: 'HU/AU mit Vorab-Check',
    shortTitle: 'HU/AU',
    price: 165,
    summary: 'Die Hauptuntersuchung (HU) nimmt ein Prüfingenieur der GTÜ, einer amtlich anerkannten Überwachungsorganisation, bei uns in der Werkstatt ab. Vor dem Termin prüfen wir Ihr Fahrzeug.',
    scope: [
      'Vorab-Check von Bremsen, Beleuchtung, Reifen und Fahrwerk',
      'Festgestellte Mängel vorab mit Ihnen besprechen',
      'Reparaturen erst nach Ihrer Freigabe',
      'HU vor Ort inklusive Abgasuntersuchung (AU), soweit vorgeschrieben',
    ],
    note: 'Über die Prüfplakette entscheidet der Prüfingenieur. Bei erheblichen Mängeln müssen diese unverzüglich behoben werden; die Nachprüfung ist innerhalb eines Monats mit dem Prüfbericht möglich.',
  },
  {
    id: 'inspektion',
    group: 'pruefung',
    title: 'Inspektion',
    price: 40,
    summary: 'Wartung nach Herstellervorgabe – abhängig von Wartungsplan, Kilometerstand und letztem Service.',
    scope: [
      'Wartungsumfang nach Herstellervorgabe prüfen',
      'Bremsen, Fahrwerk, Reifen und Beleuchtung kontrollieren',
      'Motoröl und Filter wechseln, soweit laut Wartungsplan fällig',
      'Serviceanzeige zurücksetzen, sofern vorgesehen',
    ],
    note: 'Zusätzliche Arbeiten besprechen wir vorher mit Ihnen.',
  },
  {
    id: 'oelwechsel',
    group: 'pruefung',
    title: 'Ölwechsel',
    price: null,
    summary: 'Wechsel von Motoröl und Ölfilter mit passender Herstellerfreigabe.',
    scope: [
      'Altöl je nach Fahrzeug ablassen oder absaugen',
      'Ölfilter nach Wartungsplan und bei Bedarf Dichtring der Ablassschraube erneuern',
      'Motoröl nach Herstellerfreigabe einfüllen und Ölstand prüfen',
      'Ölserviceanzeige zurücksetzen, sofern vorhanden',
    ],
  },
  {
    id: 'fahrzeugdiagnose',
    group: 'pruefung',
    title: 'Fahrzeugdiagnose',
    shortTitle: 'Diagnose',
    price: 20,
    priceFor: 'das Auslesen des Fehlerspeichers',
    summary: 'Leuchtet eine Warnlampe? Wir lesen den Fehlerspeicher aus und ordnen die Meldungen ein.',
    scope: [
      'Fehlerspeicher auslesen und Fehlercodes auswerten',
      'Bei Bedarf Messwerte prüfen und die Ursache eingrenzen',
      'Nächste Schritte vorab mit Ihnen besprechen',
      'Nach einer Reparatur die betroffene Funktion prüfen',
    ],
    note: 'Ein Fehlercode allein zeigt oft noch nicht das defekte Bauteil. Eine weitergehende Fehlersuche stimmen wir vorher mit Ihnen ab.',
  },
  {
    id: 'klimawartung',
    group: 'pruefung',
    title: 'Klimaservice',
    price: 70,
    summary: 'Kühlt die Klimaanlage kaum noch oder riecht die Lüftung muffig? Wir prüfen und warten die Anlage.',
    scope: [
      'Funktion und Kühlleistung prüfen',
      'Klimaanlage auf Undichtigkeiten kontrollieren',
      'Bei Bedarf Kältemittel absaugen und die Anlage nach Herstellervorgabe neu befüllen',
      'Bei Geruch Innenraumfilter und Verdampfer prüfen',
    ],
  },
  {
    id: 'winter-check',
    group: 'pruefung',
    title: 'Winter-Check',
    price: null,
    summary: 'Durchsicht vor der kalten Jahreszeit: Batterie, Licht, Heizung, Frostschutz und Reifen.',
    scope: [
      'Batterie und Beleuchtung testen',
      'Heizung, Gebläse und Scheibenentfrostung prüfen',
      'Wischerblätter und Scheibenwaschanlage kontrollieren',
      'Frostschutz im Kühlmittel und Scheibenwaschwasser prüfen',
      'Bremsen, Reifenprofil und Luftdruck kontrollieren',
    ],
    note: 'Bei winterlichen Straßenverhältnissen sind Reifen mit Alpine-Symbol vorgeschrieben; M+S allein reicht nicht aus.',
  },
  {
    id: 'bremsenwechsel',
    group: 'bremsen-fahrwerk',
    title: 'Bremsen',
    price: 40,
    summary: 'Quietscht oder schleift es beim Bremsen? Wir prüfen die Bremsanlage und tauschen verschlissene Teile.',
    scope: [
      'Bremsbeläge und Bremsscheiben prüfen und bei Bedarf wechseln',
      'Bremssättel, Bremsschläuche und Leitungen kontrollieren',
      'Bremsflüssigkeit nach Herstellervorgabe wechseln',
      'Bei einer ABS-Warnmeldung den Fehlerspeicher auslesen',
    ],
  },
  {
    id: 'fahrwerk',
    group: 'bremsen-fahrwerk',
    title: 'Fahrwerk',
    price: null,
    summary: 'Klappert es auf unebener Straße oder schwingt das Auto nach? Wir prüfen die Radaufhängung und tauschen verschlissene Teile.',
    scope: [
      'Querlenker, Gelenke und Buchsen prüfen',
      'Stoßdämpfer und Federn kontrollieren',
      'Koppelstangen und Stabilisatorlager prüfen',
      'Defekte Teile ersetzen und Achsen vermessen, wenn erforderlich',
    ],
    note: 'Wir empfehlen, beide Stoßdämpfer einer Achse gemeinsam zu wechseln.',
  },
  {
    id: 'lenkung',
    group: 'bremsen-fahrwerk',
    title: 'Lenkung und Achsvermessung',
    shortTitle: 'Lenkung',
    price: null,
    summary: 'Zieht Ihr Auto zur Seite oder steht das Lenkrad schief? Wir prüfen Lenkung und Achsgeometrie.',
    scope: [
      'Spurstangen, Spurstangenköpfe und Gelenke prüfen',
      'Lenkgetriebe und Manschetten auf Schäden kontrollieren',
      'Lenkgetriebe je nach Befund instand setzen oder austauschen',
      'Bei hydraulischer Servolenkung Flüssigkeit prüfen und bei Bedarf wechseln',
      'Achsen vermessen und bei Bedarf Spur einstellen',
    ],
  },
  {
    id: 'zahnriemen',
    group: 'motor-antrieb',
    title: 'Zahnriemenwechsel',
    shortTitle: 'Zahnriemen',
    price: null,
    summary: 'Wir prüfen anhand der Herstellervorgaben, wann der Zahnriemen Ihres Motors fällig ist, und wechseln ihn.',
    scope: [
      'Laufleistung und Alter mit dem Wartungsplan abgleichen',
      'Zahnriemen wechseln',
      'Spann- und Umlenkrollen nach Herstellervorgabe erneuern',
      'Vorab klären, ob die Wasserpumpe im selben Termin mitgewechselt werden sollte',
    ],
  },
  {
    id: 'kupplung',
    group: 'motor-antrieb',
    title: 'Kupplung',
    price: null,
    summary: 'Rutscht die Kupplung, trennt sie nicht richtig oder rupft sie beim Anfahren? Wir prüfen, ob ein Wechsel nötig ist.',
    scope: [
      'Kupplung und Kupplungsbetätigung prüfen',
      'Ausrückgabel und Führungshülse prüfen, sofern vorhanden',
      'Kupplungsscheibe, Druckplatte und Ausrücklager als Satz erneuern',
      'Bei Fahrzeugen mit Zweimassenschwungrad (ZMS) dessen Zustand mitprüfen',
    ],
  },
  {
    id: 'motor',
    group: 'motor-antrieb',
    title: 'Motorreparatur',
    price: null,
    summary: 'Läuft der Motor unruhig, macht Geräusche oder verliert Öl oder Kühlmittel? Wir suchen die Ursache und reparieren ihn nach Rücksprache.',
    scope: [
      'Fehlerspeicher auslesen und Messwerte prüfen',
      'Motor auf Öl- und Kühlmittelverlust untersuchen',
      'Steuerkette wechseln',
      'Zylinderkopfdichtung erneuern',
      'Zündanlage prüfen und bei Bedarf Zündkerzen wechseln',
    ],
  },
  {
    id: 'getriebe',
    group: 'motor-antrieb',
    title: 'Getriebe',
    price: null,
    summary: 'Schaltet das Getriebe schwer, verliert es Öl oder macht Geräusche? Wir prüfen die Ursache und stimmen Wartung oder Reparatur mit Ihnen ab.',
    scope: [
      'Getriebe auf Undichtigkeiten, Schaltprobleme und Geräusche prüfen',
      'Ölwechsel bei Automatikgetrieben nach Herstellervorgabe',
      'Je nach Fahrzeug auch Kupplung und Zweimassenschwungrad prüfen',
      'Getriebe bei Bedarf austauschen',
    ],
    note: 'Für Automatikgetriebe verwenden wir das vom Hersteller freigegebene Öl.',
  },
  {
    id: 'auspuff',
    group: 'motor-antrieb',
    title: 'Auspuff',
    price: null,
    summary: 'Ist der Auspuff lauter als sonst oder klappert er? Wir prüfen die Abgasanlage auf Undichtigkeiten und lose Halter.',
    scope: [
      'Rohre und Schalldämpfer auf Schäden prüfen',
      'Halterungen, Gummilager und Schellen kontrollieren',
      'Undichte Stellen reparieren oder beschädigte Teile ersetzen',
      'Katalysator prüfen und bei Bedarf austauschen',
    ],
  },
  {
    id: 'wasserpumpe',
    group: 'motor-antrieb',
    title: 'Wasserpumpe',
    price: null,
    summary: 'Ist die Wasserpumpe undicht oder defekt, tauschen wir sie aus – bei vielen Motoren auch zusammen mit dem Zahnriemen.',
    scope: [
      'Wasserpumpe prüfen und bei Bedarf ersetzen',
      'Passendes Kühlmittel nach Herstellervorgabe auffüllen',
      'Kühlsystem entlüften und auf Dichtheit prüfen',
    ],
    note: 'Auf Wunsch wechseln wir das Kühlmittel vollständig.',
  },
  {
    id: 'reifenwechsel',
    group: 'reifen',
    title: 'Reifenservice',
    price: null,
    priceFor: 'Reifen- und Räderwechsel',
    summary: 'Saisonaler Räderwechsel, Reifenmontage, Einlagerung und neue Reifen.',
    scope: [
      'Kompletträder wechseln und mit vorgeschriebenem Drehmoment befestigen',
      'Neue Reifen bestellen und auf die Felgen montieren',
      'Räder nach der Reifenmontage auswuchten',
      'Räder auf Anfrage einlagern',
      'Altreifen entsorgen',
    ],
  },
  {
    id: 'scheibenwechsel',
    group: 'glas-karosserie',
    title: 'Autoglas: Scheibe tauschen',
    shortTitle: 'Autoglas',
    price: null,
    summary: 'Wir tauschen beschädigte Front-, Seiten- und Heckscheiben aus. Bei einer Frontscheibe klären wir vorab, ob die Kamera der Assistenzsysteme kalibriert werden muss.',
    scope: [
      'Beschädigte Scheibe ausbauen und neue Scheibe einsetzen',
      'Ablauf einer vorgeschriebenen Kamerakalibrierung vorab mit Ihnen abstimmen',
    ],
  },
  {
    id: 'unfallinstandsetzung',
    group: 'glas-karosserie',
    title: 'Unfallinstandsetzung',
    shortTitle: 'Unfallreparatur',
    price: null,
    summary: 'Nach einem Unfall prüfen wir die Schäden an Ihrem Fahrzeug und besprechen, was repariert oder ersetzt werden sollte.',
    scope: [
      'Unfallschaden aufnehmen und Reparaturumfang besprechen',
      'Beschädigte Karosserieteile instand setzen oder austauschen',
      'Erforderliche Lackierarbeiten abstimmen',
      'Je nach Schaden Fahrwerk, Lenkung, Beleuchtung und Scheiben prüfen',
    ],
  },
  {
    id: 'abschleppen',
    group: 'glas-karosserie',
    title: 'Abschleppservice',
    shortTitle: 'Abschleppen',
    price: null,
    summary: 'Wenn Ihr Auto nicht mehr fahrbereit ist, kann ein Abschlepppartner es zu uns in die Werkstatt bringen.',
    scope: [
      'Transport des Fahrzeugs durch den Abschleppdienst',
      'Fehlersuche in unserer Werkstatt nach Rücksprache',
      'Reparatur nach Ihrer Freigabe',
    ],
    note: 'Das Abschleppen führt ein externer Abschleppdienst durch, nicht KaRo Motors. Einsatzgebiet, Abholzeit und Kosten klären Sie bitte vorab mit dem Abschleppdienst.',
  },
];

export const serviceById = (id: string) => {
  const service = services.find(entry => entry.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
};

export const formatPrice = (price: number) => `${price} €`;
