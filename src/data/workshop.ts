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
  { id: 'motor-antrieb', title: 'Motor & Antrieb', featured: ['zahnriemen', 'wasserpumpe', 'kupplung', 'auspuff'] },
  { id: 'reifen', title: 'Reifen & Räder' },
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

// Services follow the owner's service posters (November 2026). Descriptions were drafted in December 2026
// and still need the owner's confirmation before the site goes live.
export const services: Service[] = [
  {
    id: 'hu-au',
    group: 'pruefung',
    title: 'HU/AU mit Vorab-Check',
    shortTitle: 'HU/AU',
    price: 165,
    summary: 'Vor dem Prüftermin sehen wir uns Bremsen, Licht, Reifen und Fahrwerk an und beheben Mängel nach Ihrer Freigabe. Danach prüft ein Prüfingenieur der GTÜ, einer amtlich anerkannten Überwachungsorganisation, Ihr Auto bei uns in der Werkstatt – ohne zweiten Weg zur Prüfstelle.',
    scope: [
      'Vorab-Check: Bremsen, Licht, Reifen und Fahrwerk',
      'Mängelbeseitigung nach Ihrer Freigabe',
      'HU und AU durch einen Prüfingenieur der GTÜ bei uns in der Werkstatt',
      'Nachuntersuchung innerhalb eines Monats',
    ],
    note: 'Ob es die neue Plakette gibt, entscheidet der Prüfingenieur. Bei erheblichen Mängeln haben Sie einen Monat Zeit für die Mängelbeseitigung und die Nachuntersuchung.',
  },
  {
    id: 'inspektion',
    group: 'pruefung',
    title: 'Inspektion',
    price: 40,
    summary: 'Wartung nach dem Serviceplan Ihres Fahrzeugs, abhängig von Kilometerstand und Wartungsintervall.',
    scope: [
      'Arbeiten nach Herstellervorgabe für Ihr Modell',
      'Motoröl, Ölfilter und Innenraumfilter wechseln',
      'Sichtprüfung von Bremsen, Fahrwerk, Reifen, Beleuchtung und Abgasanlage',
      'Fehlerspeicher auslesen',
      'Serviceanzeige zurückstellen und Eintrag ins Serviceheft',
    ],
    note: 'Zusatzarbeiten wie Zahnriemen, Zündkerzen oder Bremsflüssigkeit besprechen wir vorher mit Ihnen.',
  },
  {
    id: 'oelwechsel',
    group: 'pruefung',
    title: 'Ölwechsel',
    price: null,
    summary: 'Wechsel von Motoröl und Ölfilter nach Wartungsplan oder wenn das Fahrzeug den Ölservice anzeigt.',
    scope: [
      'Altöl ablassen oder absaugen',
      'Ölfilter und Dichtring der Ablassschraube erneuern',
      'Motoröl mit der Freigabe Ihres Herstellers einfüllen',
      'Ölwechselanzeige zurückstellen',
    ],
  },
  {
    id: 'fahrzeugdiagnose',
    group: 'pruefung',
    title: 'Fahrzeugdiagnose',
    shortTitle: 'Diagnose',
    price: 20,
    summary: 'Leuchtet eine Warnlampe, lesen wir den Fehlerspeicher aus und suchen die Ursache.',
    scope: [
      'Fehlerspeicher über die OBD-Schnittstelle auslesen',
      'Messwerte prüfen und die Ursache eingrenzen',
      'Fehlerprotokoll und Kostenvoranschlag für die Reparatur',
      'Fehlerspeicher nach der Reparatur löschen',
    ],
    note: 'Der Preis gilt für das Auslesen. Eine weitergehende Fehlersuche rechnen wir nach Aufwand ab und besprechen sie vorher mit Ihnen.',
  },
  {
    id: 'klimawartung',
    group: 'pruefung',
    title: 'Klimaservice',
    price: 70,
    summary: 'Kühlt die Klimaanlage nicht mehr richtig oder riecht es muffig aus der Lüftung, prüfen und warten wir die Anlage.',
    scope: [
      'Funktionsprüfung und Messung der Kühlleistung',
      'Kältemittel absaugen, aufbereiten und neu befüllen',
      'Dichtheit der Anlage prüfen',
      'Innenraumfilter wechseln',
      'Verdampfer bei Geruch desinfizieren',
    ],
  },
  {
    id: 'winter-check',
    group: 'pruefung',
    title: 'Winter-Check',
    price: null,
    summary: 'Durchsicht vor der kalten Jahreszeit: Batterie, Licht, Sicht, Frostschutz und Reifen.',
    scope: [
      'Batterie und Beleuchtung',
      'Heizung, Gebläse und Scheibenentfrostung',
      'Wischerblätter und Scheibenwaschanlage',
      'Frostschutz und Betriebsflüssigkeiten',
      'Bremsen, Reifenprofil und Luftdruck',
    ],
    note: 'Auf Wunsch beraten wir Sie zu Winterreifen. Seit dem 1. Oktober 2024 reicht die Kennzeichnung M+S allein nicht mehr aus, Winterreifen brauchen das Alpine-Symbol.',
  },
  {
    id: 'bremsenwechsel',
    group: 'bremsen-fahrwerk',
    title: 'Bremsen',
    price: 40,
    summary: 'Quietscht oder schleift es beim Bremsen, prüfen wir die Bremsanlage und tauschen verschlissene Teile.',
    scope: [
      'Bremsbeläge und Bremsscheiben wechseln',
      'Bremssättel prüfen, instand setzen oder tauschen',
      'Bremsschläuche und Bremsleitungen prüfen',
      'Bremsflüssigkeit wechseln, in der Regel alle zwei Jahre',
      'Fehlerdiagnose am ABS',
    ],
  },
  {
    id: 'fahrwerk',
    group: 'bremsen-fahrwerk',
    title: 'Fahrwerk',
    price: null,
    summary: 'Klappert es über Bodenwellen oder schwingt das Auto nach, prüfen wir das Fahrwerk und tauschen verschlissene Teile.',
    scope: [
      'Querlenker vorn und hinten',
      'Stoßdämpfer und Fahrwerksfedern',
      'Koppelstangen und Stabilisatorlager',
      'Fahrwerkslager und Buchsen',
      'Achsvermessung nach dem Tausch',
    ],
    note: 'Stoßdämpfer tauschen wir immer paarweise an einer Achse.',
  },
  {
    id: 'lenkung',
    group: 'bremsen-fahrwerk',
    title: 'Lenkung und Achsvermessung',
    shortTitle: 'Lenkung',
    price: null,
    summary: 'Zieht das Auto zur Seite oder steht das Lenkrad bei Geradeausfahrt schief, prüfen wir Lenkung und Achseinstellung.',
    scope: [
      'Spurstangen, Axialgelenke und Spurstangenköpfe',
      'Manschetten am Lenkgetriebe',
      'Lenkgetriebe reparieren oder tauschen',
      'Servolenkung prüfen, Flüssigkeit wechseln',
      'Achsvermessung und Spureinstellung',
    ],
  },
  {
    id: 'zahnriemen',
    group: 'motor-antrieb',
    title: 'Zahnriemenwechsel',
    shortTitle: 'Zahnriemen',
    price: null,
    summary: 'Für den Zahnriemen gibt der Hersteller ein Wechselintervall vor. Wir prüfen, wann er bei Ihrem Motor fällig ist, und wechseln ihn.',
    scope: [
      'Wechselintervall nach Herstellerangabe prüfen, nach Kilometern und Alter',
      'Zahnriemen wechseln',
      'Spannrolle und Umlenkrollen wechseln',
      'Wasserpumpe mitwechseln, wenn der Zahnriemen sie antreibt',
    ],
  },
  {
    id: 'wasserpumpe',
    group: 'motor-antrieb',
    title: 'Wasserpumpe',
    price: null,
    summary: 'Die Wasserpumpe hält das Kühlmittel im Umlauf. Ist sie undicht oder defekt, tauschen wir sie aus.',
    scope: [
      'Wasserpumpe wechseln',
      'Kühlsystem spülen, wenn das Kühlmittel verschmutzt ist',
      'Kühlmittel nach Herstellervorgabe einfüllen und System entlüften',
      'Kühlsystem auf Dichtheit prüfen',
    ],
    note: 'Treibt der Zahnriemen die Wasserpumpe an, lassen sich beide in einem Termin wechseln.',
  },
  {
    id: 'kupplung',
    group: 'motor-antrieb',
    title: 'Kupplung',
    price: null,
    summary: 'Rutscht die Kupplung, trennt sie nicht mehr sauber oder rupft sie beim Anfahren, wechseln wir den Kupplungssatz.',
    scope: [
      'Kupplungsscheibe, Druckplatte und Ausrücklager',
      'Zweimassenschwungrad (ZMS)',
      'Ausrückgabel, Führungshülse und Getriebeeingangswelle prüfen',
      'Teile der Kupplungsbetätigung bei Verschleiß erneuern',
    ],
  },
  {
    id: 'auspuff',
    group: 'motor-antrieb',
    title: 'Auspuff',
    price: null,
    summary: 'Wird der Auspuff lauter oder ist er undicht, prüfen wir die Abgasanlage und reparieren oder ersetzen beschädigte Teile.',
    scope: [
      'Rohre und Schalldämpfer',
      'Halter, Gummilager und Schellen',
      'Undichte Stellen an der Abgasanlage',
      'Katalysator und Lambdasonde prüfen und wechseln',
    ],
  },
  {
    id: 'motor',
    group: 'motor-antrieb',
    title: 'Motorreparatur',
    price: null,
    summary: 'Verliert der Motor Öl oder Kühlmittel, läuft er unrund oder macht er ungewohnte Geräusche, suchen wir die Ursache und reparieren ihn.',
    scope: [
      'Fehlersuche mit Diagnosegerät und Messungen',
      'Öl- und Kühlmittelverlust: Dichtungen erneuern',
      'Zylinderkopfdichtung wechseln, Zylinderkopf auf Ebenheit prüfen',
      'Steuerkette mit Kettenspanner und Gleitschienen wechseln',
      'Zündkerzen und Zündspulen wechseln',
    ],
  },
  {
    id: 'getriebe',
    group: 'motor-antrieb',
    title: 'Getriebe',
    price: null,
    summary: 'Schaltet das Getriebe schwer, verliert es Öl oder macht es Geräusche, prüfen wir Getriebe und Kupplung und beheben die Ursache.',
    scope: [
      'Getriebeöl nach Herstellervorgabe wechseln, bei Automatikgetrieben mit Ölfilter',
      'Undichtigkeiten am Getriebe beheben',
      'Kupplung und Zweimassenschwungrad',
      'Antriebswellen und Achsmanschetten',
      'Getriebe tauschen',
    ],
    note: 'Für Automatikgetriebe verwenden wir nur das vom Hersteller freigegebene Öl.',
  },
  {
    id: 'reifenwechsel',
    group: 'reifen',
    title: 'Reifenservice',
    price: null,
    priceFor: 'Reifen- und Räderwechsel',
    summary: 'Räderwechsel zur Saison, Reifenmontage, Einlagerung und neue Reifen.',
    scope: [
      'Räderwechsel mit dem vorgeschriebenen Anzugsdrehmoment',
      'Reifen montieren und auswuchten',
      'Einlagerung auf Anfrage',
      'Neureifen: Beratung, Bestellung und Montage',
      'Entsorgung von Altreifen',
    ],
    note: 'Lassen Sie die Radschrauben nach den ersten Kilometern nachziehen.',
  },
  {
    id: 'scheibenwechsel',
    group: 'glas-karosserie',
    title: 'Autoglas: Scheibe tauschen',
    shortTitle: 'Autoglas',
    price: null,
    summary: 'Ist eine Scheibe gerissen oder gebrochen, tauschen wir Front-, Seiten- oder Heckscheibe aus.',
    scope: [
      'Aus- und Einbau der Scheibe',
      'Kalibrierung der Frontkamera, wenn der Hersteller sie vorschreibt',
      'Abstimmung mit Ihrer Versicherung auf Wunsch',
    ],
    note: 'Ob und in welcher Höhe Ihre Versicherung die Kosten übernimmt, regelt Ihr Versicherungsvertrag.',
  },
  {
    id: 'unfallinstandsetzung',
    group: 'glas-karosserie',
    title: 'Unfallinstandsetzung',
    shortTitle: 'Unfallreparatur',
    price: null,
    summary: 'Nach einem Unfall nehmen wir den Schaden auf und setzen Ihr Fahrzeug instand. Auf Wunsch stimmen wir die Reparatur mit dem Gutachter und Ihrer Versicherung ab.',
    scope: [
      'Schadenaufnahme mit Fotos und Kostenvoranschlag',
      'Karosserieteile instand setzen oder tauschen',
      'Lackierarbeiten',
      'Fahrwerk, Lenkung und Achsvermessung nach dem Unfall',
      'Scheiben, Scheinwerfer und Leuchten',
    ],
    note: 'Ob und in welcher Höhe eine Versicherung die Kosten übernimmt, hängt von Ihrem Vertrag und vom Einzelfall ab.',
  },
  {
    id: 'abschleppen',
    group: 'glas-karosserie',
    title: 'Abschleppservice',
    shortTitle: 'Abschleppen',
    price: null,
    summary: 'Ist Ihr Auto nicht mehr fahrbereit, schleppt unser Partner [Partnername] es zu uns in die Werkstatt.',
    scope: [
      'Abschleppen durch [Partnername]',
      'Transport zu uns in die Werkstatt',
      'Diagnose und Reparatur bei uns nach Rücksprache',
      'Kontakt zum Partner: [Telefon]',
    ],
    note: 'Das Abschleppen führt [Partnername] durch, nicht KaRo Motors. Einsatzgebiet und Erreichbarkeit: [vom Partner bestätigen].',
  },
];

export const serviceById = (id: string) => {
  const service = services.find(entry => entry.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
};

export const formatPrice = (price: number) => `${price} €`;
