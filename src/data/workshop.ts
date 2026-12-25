const street = 'Philipp-Pforr-Straße 9A';
const city = '16761 Hennigsdorf';
const phoneNumber = '4917622355822';

export const workshop = {
  name: 'KaRo Motors',
  owner: 'Roman Krich',
  phone: '+49 176 223 558 22',
  phoneHref: `tel:+${phoneNumber}`,
  whatsappHref: `https://wa.me/${phoneNumber}`,
  instagramHandle: '@karo_motors',
  instagramUrl: 'https://www.instagram.com/karo_motors/',
  email: 'info@karo-motors.com',
  street,
  city,
  hours: [
    { days: 'Montag–Freitag', short: 'Mo–Fr', time: '09:00–18:00' },
    { days: 'Samstag', short: 'Sa', time: '10:00–14:00' },
    { days: 'Sonntag', short: 'So', time: 'Geschlossen' },
  ],
  routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${street}, ${city}`)}`,
  reviews: {
    rating: '4,9',
    stars: 5,
    count: 287,
    checkedDate: '23.12.2026',
    checkedMonth: '12/2026',
    url: 'https://www.google.com/maps?cid=17964727060358789346&hl=de',
  },
};

export const homeCopy = {
  intro: 'HU/AU durch die GTÜ bei uns im Haus, Inspektion, Reifenservice, Bremsen, Diagnose und Reparaturen. Vereinbaren Sie Ihren Termin telefonisch, per WhatsApp oder Rückrufanfrage.',
  aboutTitle: 'Ihre freie Werkstatt vor Ort.',
  aboutBody: 'Wir warten und reparieren Fahrzeuge in der Philipp-Pforr-Straße 9A. Unsere Kfz-Meisterwerkstatt ist in der Handwerksrolle der Handwerkskammer Potsdam eingetragen.',
};

// Base starting prices, shown as "ab". The first job is shown in the overview, never a price for the whole category.
export type Job = {
  name: string;
  price: number | null;
  unit?: string;
  detail: string;
  id?: string;
};

export const serviceGroups = ['wartung', 'fahrwerk', 'antrieb', 'elektrik', 'karosserie'] as const;

export type Service = {
  id: string;
  group: (typeof serviceGroups)[number];
  title: string;
  priceLabel?: string;
  summary: string;
  scope: string[];
  note?: string;
  jobs: [Job, ...Job[]];
};

export const services: Service[] = [
  {
    id: 'hu-au',
    group: 'wartung',
    title: 'HU/AU',
    priceLabel: 'Pkw inkl. Prüfgebühr',
    summary: 'Ein Prüfingenieur der GTÜ nimmt die Hauptuntersuchung direkt bei uns in Hennigsdorf ab. Auf Wunsch prüfen wir Ihr Auto schon vor dem Termin.',
    scope: [
      'Beim Vorab-Check prüfen wir Bremsen, Beleuchtung, Reifen und Fahrwerk.',
      'Mögliche Mängel besprechen wir mit Ihnen. Reparaturen führen wir erst nach Ihrer Freigabe aus.',
      'Die Abgasuntersuchung gehört zur HU, sofern sie für Ihr Fahrzeug vorgeschrieben ist.',
    ],
    note: 'Über die Prüfplakette entscheidet der Prüfingenieur. Bitte bringen Sie die Zulassungsbescheinigung Teil I mit, zur Nachprüfung auch den Prüfbericht.',
    jobs: [
      { name: 'HU/AU für Pkw', unit: 'inkl. Prüfgebühr', price: 165, detail: 'Hauptuntersuchung mit Abgasuntersuchung für einen Pkw, inklusive Prüfgebühr. Vorab-Check, Reparaturen und Nachprüfung werden separat berechnet.' },
      { id: 'vorab-check', name: 'Vorab-Check zur HU', price: 35, detail: 'Sicht- und Funktionsprüfung vor dem HU-Termin. Die HU/AU selbst wird separat berechnet.' },
    ],
  },
  {
    id: 'reifenwechsel',
    group: 'fahrwerk',
    title: 'Reifenservice',
    priceLabel: '4 Räder inkl. Auswuchten',
    summary: 'Sind Ihre Sommer- oder Winterreifen bereits auf Felgen montiert, brauchen Sie einen Räderwechsel. Für Reifen ohne Felgen wählen Sie die Reifenmontage.',
    scope: [
      'Beim Räderwechsel prüfen wir Profiltiefe und Luftdruck und ziehen die Radschrauben mit dem vorgeschriebenen Drehmoment an.',
      'Beim Räderwechsel und bei der Reifenmontage wuchten wir die Räder aus.',
      'Wenn Sie Ihre Räder bei uns einlagern möchten, fragen Sie bitte vorab nach einem freien Platz.',
    ],
    note: 'Für ein Angebot nennen Sie uns bitte die Anzahl der Räder und die Reifengröße, zum Beispiel 205/55 R16. Die Größe steht auf der Reifenflanke.',
    jobs: [
      { name: 'Räderwechsel', unit: '4 Räder inkl. Auswuchten', price: 52, detail: 'Vier Pkw-Kompletträder wechseln und auswuchten. Dabei prüfen wir Luftdruck und Profiltiefe. Die Einlagerung kostet extra.' },
      { id: 'einlagerung', name: 'Räder einlagern', unit: '4 Räder pro Saison', price: 65, detail: 'Ein Satz mit vier Pkw-Rädern für eine Saison. Der Räderwechsel wird separat berechnet.' },
      { id: 'montage', name: 'Reifenmontage', unit: 'pro Reifen auf Stahlfelge', price: 15, detail: 'Einen mitgebrachten Pkw-Reifen auf eine Stahlfelge ziehen und das Rad auswuchten. Bei Alufelgen und Sondergrößen kann der Preis abweichen. Die Entsorgung des alten Reifens kostet extra.' },
      { id: 'auswuchten', name: 'Räder auswuchten', unit: 'pro losem Rad', price: 12, detail: 'Ein einzelnes, bereits abmontiertes Pkw-Rad auswuchten. Beim Räderwechsel und bei der Reifenmontage ist das Auswuchten schon enthalten.' },
      { id: 'entsorgung', name: 'Altreifen entsorgen', unit: 'pro Reifen ohne Felge', price: 10, detail: 'Entsorgung eines Pkw-Reifens ohne Felge. Die Demontage von der Felge wird separat berechnet.' },
    ],
  },
  {
    id: 'oelwechsel',
    group: 'wartung',
    title: 'Ölwechsel',
    priceLabel: 'Inkl. Motoröl und Filter',
    summary: 'Wir wechseln Motoröl und Ölfilter und verwenden dabei das Öl, das der Hersteller für Ihren Motor vorschreibt.',
    scope: [
      'Altöl ablassen oder absaugen',
      'Ölfilter ersetzen und bei Bedarf den Dichtring der Ablassschraube erneuern',
      'Frisches Motoröl einfüllen, Ölstand und Dichtheit prüfen',
      'Ölserviceanzeige zurücksetzen, sofern vorhanden',
    ],
    jobs: [{ name: 'Ölwechsel mit Filter', unit: 'inkl. Motoröl und Filter', price: 100, detail: 'Wir wechseln Motoröl und Ölfilter und entsorgen das Altöl.' }],
  },
  {
    id: 'bremsenwechsel',
    group: 'fahrwerk',
    title: 'Bremsen',
    priceLabel: 'Beläge vorn inkl. Einbau',
    summary: 'Quietscht oder schleift es beim Bremsen? Wir prüfen, wie weit Beläge und Scheiben abgenutzt sind und welche Teile gewechselt werden müssen.',
    scope: [
      'Beläge und Scheiben auf Verschleiß prüfen',
      'Bremssättel, Schläuche und Leitungen kontrollieren',
      'Verschlissene Beläge und Scheiben achsweise wechseln',
      'Bremsflüssigkeit nach Herstellervorgabe erneuern',
    ],
    jobs: [
      { name: 'Bremsbeläge vorn', unit: 'inkl. Einbau', price: 180, detail: 'Ein Satz Bremsbeläge für die Vorderachse eines Pkw, inklusive Einbau. Sind auch die Bremsscheiben verschlissen, besprechen wir den Wechsel vorab mit Ihnen.' },
      { id: 'scheiben', name: 'Scheiben und Beläge vorn', unit: 'inkl. Einbau', price: 280, detail: 'Zwei Bremsscheiben und ein Satz Bremsbeläge für die Vorderachse eines Pkw, inklusive Einbau. Der Preis hängt von der Bremsanlage ab.' },
      { id: 'fluessigkeit', name: 'Bremsflüssigkeit wechseln', price: 75, detail: 'Bremsflüssigkeit erneuern und das Bremssystem entlüften, inklusive Bremsflüssigkeit. Ist dafür ein Diagnosetester nötig, klären wir den Mehraufwand vorab.' },
    ],
  },
  {
    id: 'inspektion',
    group: 'wartung',
    title: 'Inspektion',
    priceLabel: 'Kleine Inspektion mit Ölwechsel',
    summary: 'Welche Arbeiten fällig sind, richtet sich nach dem Wartungsplan, dem Kilometerstand und dem letzten Service. Bringen Sie bitte Ihr Serviceheft mit, falls vorhanden.',
    scope: [
      'Wartungsplan mit dem letzten Service abgleichen',
      'Motoröl und Ölfilter wechseln',
      'Kühlmittel, Bremsflüssigkeit und Scheibenwaschwasser prüfen',
      'Sicht- und Funktionsprüfung von Beleuchtung, Bremsen, Reifen, Fahrwerk und Auspuff',
      'Weitere fällige Arbeiten vorab mit Ihnen abstimmen',
      'Serviceanzeige zurücksetzen, sofern vorhanden',
    ],
    jobs: [{ name: 'Kleine Inspektion', unit: 'inkl. Ölwechsel mit Ölfilter', price: 150, detail: 'Wir wechseln Motoröl und Ölfilter und führen eine Sicht- und Funktionsprüfung durch. Je nach Wartungsplan können weitere Filter, Zündkerzen oder andere Arbeiten fällig sein. Die Kosten dafür besprechen wir, bevor wir anfangen.' }],
  },
  {
    id: 'klimawartung',
    group: 'wartung',
    title: 'Klimaservice',
    summary: 'Die Klimaanlage kühlt kaum oder aus der Lüftung riecht es muffig? Wir prüfen, ob eine Wartung genügt oder ob die Anlage undicht ist.',
    scope: [
      'Funktion, Druck und Kühlleistung prüfen',
      'Anlage auf Dichtheit kontrollieren',
      'Bei der Wartung das Kältemittel absaugen und die Anlage nach Herstellervorgabe neu befüllen',
      'Bei Geruch Innenraumfilter und Verdampfer prüfen',
    ],
    jobs: [
      { name: 'Klimawartung', price: 100, detail: 'Für eine funktionierende Pkw-Klimaanlage. Wir prüfen die Kühlleistung, saugen das Kältemittel ab, befüllen die Anlage nach Herstellervorgabe und prüfen sie erneut. Kältemittel wird je nach Bedarf separat berechnet. Ist die Anlage leer, suchen wir zuerst die Ursache.' },
      { id: 'check', name: 'Klimaanlage prüfen', unit: 'Kurzcheck, 15 Minuten', price: 20, detail: 'Funktions-, Druck- und Dichtheitsprüfung sowie Messung der Kühlleistung. Ohne Befüllung oder Reparatur.' },
    ],
  },
  {
    id: 'fahrzeugdiagnose',
    group: 'elektrik',
    title: 'Fahrzeugdiagnose',
    summary: 'Eine Warnlampe leuchtet? Wir lesen den Fehlerspeicher aus und erklären Ihnen, was die Fehlercodes bedeuten. Ob ein Sensor defekt oder nur ein Stecker locker ist, zeigt sich oft erst bei der weiteren Prüfung.',
    scope: [
      'Fehlerspeicher auslesen und die Meldungen erklären',
      'Weitere Prüfungen und den Aufwand mit Ihnen abstimmen',
      'Bei der Fehlersuche Messwerte und betroffene Bauteile prüfen',
      'Nach der Reparatur die Funktion kontrollieren',
    ],
    jobs: [
      { name: 'Fehlerspeicher auslesen', price: 20, detail: 'Wir lesen die Fehlercodes aus und erklären sie Ihnen. Weitere Messungen, Ersatzteile und Einbau kosten extra.' },
      { id: 'fehlersuche', name: 'Fehlersuche', price: 50, detail: 'Welche Messungen wir durchführen, vereinbaren wir vorab mit Ihnen. Muss etwa ein Sensor ersetzt werden, nennen wir Ihnen die Kosten für das Ersatzteil und den Einbau. Wir tauschen ihn erst nach Ihrer Freigabe aus.' },
    ],
  },
  {
    id: 'batterie',
    group: 'elektrik',
    title: 'Starterbatterie',
    priceLabel: 'Licht- & Batterie-Check',
    summary: 'Dreht der Anlasser nur langsam? Wir prüfen, ob die 12-Volt-Batterie noch genug Leistung für den Start hat, auch bei Kälte.',
    scope: ['Ladezustand und Startleistung testen', 'Anschlüsse auf festen Sitz und Korrosion prüfen', 'Bei Bedarf mit Ihnen eine passende Ersatzbatterie auswählen'],
    jobs: [{ name: 'Licht und Batterie prüfen', price: 35, detail: 'Wir testen die 12-Volt-Starterbatterie, die Lichtmaschine und die Außenbeleuchtung. Eine neue Batterie und der Einbau kosten extra.' }],
  },
  {
    id: 'beleuchtung',
    group: 'elektrik',
    title: 'Beleuchtung',
    priceLabel: 'Licht- & Batterie-Check',
    summary: 'Ein Scheinwerfer ist ausgefallen oder das Bremslicht bleibt dunkel? Wir prüfen die betroffene Leuchte und ihre Stromversorgung.',
    scope: ['Abblendlicht, Fernlicht und Blinker prüfen', 'Rückleuchten und Bremslicht kontrollieren', 'Defekte Leuchtmittel je nach Bauart wechseln'],
    jobs: [{ name: 'Licht und Batterie prüfen', price: 35, detail: 'Der gemeinsame Check umfasst Außenbeleuchtung, Starterbatterie und Lichtmaschine. Leuchtmittel und Einbau kosten extra.' }],
  },
  {
    id: 'winter-check',
    group: 'wartung',
    title: 'Winter-Check',
    summary: 'Vor dem ersten Frost prüfen wir, ob Ihr Auto zuverlässig anspringt, die Scheiben frei werden und der Frostschutz ausreicht.',
    scope: ['Batterie und Beleuchtung testen', 'Heizung, Gebläse, Scheibenwischer und Scheibenwaschanlage prüfen', 'Frostschutz in Kühlmittel und Scheibenwaschwasser messen', 'Bremsen, Reifendruck und Profiltiefe kontrollieren'],
    jobs: [{ name: 'Winter-Check für Pkw', price: 40, detail: 'Das Nachfüllen von Flüssigkeiten, Ersatzteile und der Räderwechsel kosten extra.' }],
  },
  {
    id: 'fahrwerk',
    group: 'fahrwerk',
    title: 'Fahrwerk',
    priceLabel: 'Erstprüfung, 30 Min.',
    summary: 'Poltert es auf Kopfsteinpflaster oder schwingt das Auto nach? Wir suchen nach Spiel in der Radaufhängung und prüfen die Stoßdämpfer.',
    scope: ['Querlenker, Gelenke und Buchsen prüfen', 'Stoßdämpfer auf Schäden und Ölverlust kontrollieren', 'Koppelstangen und Stabilisatorlager prüfen', 'Defekte Teile nach Rücksprache wechseln'],
    jobs: [{ name: 'Fahrwerk prüfen', unit: 'Erstprüfung, 30 Minuten', price: 40, detail: 'Sicht- und Spielprüfung der Radaufhängung an Vorder- und Hinterachse. Ohne Achsvermessung und Ersatzteile.' }],
  },
  {
    id: 'federn',
    group: 'fahrwerk',
    title: 'Fahrwerksfedern',
    summary: 'Steht Ihr Auto schief oder auf einer Seite tiefer als sonst? Wir prüfen die Federn vorn und hinten und wechseln defekte Federn bei Bedarf achsweise.',
    scope: ['Federn und Federsitze vorn und hinten auf Bruch und Korrosion prüfen', 'Bei Bedarf beide Federn einer Achse wechseln', 'Den Wechsel vorher mit Ihnen abstimmen'],
    jobs: [{ name: 'Federn wechseln', unit: 'eine Achse (vorn oder hinten), inkl. Einbau', price: 300, detail: 'Zwei Federn an der Vorder- oder Hinterachse eines Pkw, inklusive Einbau. Eine anschließende Achsvermessung wird separat berechnet.' }],
  },
  {
    id: 'achsvermessung',
    group: 'fahrwerk',
    title: 'Achsvermessung',
    summary: 'Steht das Lenkrad bei Geradeausfahrt schief oder nutzen sich die Reifen einseitig ab? Wir vergleichen die Stellung der Räder mit den Sollwerten Ihres Fahrzeugs.',
    scope: ['Reifen und Fahrwerk vor der Messung prüfen', 'Achsgeometrie messen und Abweichungen erklären', 'Spur bei Bedarf und nach Rücksprache einstellen'],
    jobs: [{ name: 'Achsvermessung mit Einstellung', price: 90, detail: 'Vorder- und Hinterachse vermessen und bei Bedarf die Spur einstellen. Müssen vorher defekte Teile ersetzt werden, besprechen wir die Kosten mit Ihnen.' }],
  },
  {
    id: 'lenkung',
    group: 'fahrwerk',
    title: 'Lenkung',
    priceLabel: 'Erstprüfung, 30 Min.',
    summary: 'Hat das Lenkrad Spiel oder lässt es sich beim Einparken nur schwer drehen? Wir prüfen die mechanischen Teile und die Lenkunterstützung.',
    scope: ['Spurstangen, Spurstangenköpfe und Gelenke prüfen', 'Lenkgetriebe und Manschetten auf Schäden kontrollieren', 'Bei hydraulischer Servolenkung den Flüssigkeitsstand prüfen'],
    jobs: [{ name: 'Lenkung prüfen', unit: 'Erstprüfung, 30 Minuten', price: 40, detail: 'Mechanische Prüfung der Lenkung an einem Pkw. Spureinstellung, Ersatzteile und Reparaturen werden separat berechnet.' }],
  },
  {
    id: 'motor',
    group: 'antrieb',
    title: 'Motordiagnose & Reparatur',
    priceLabel: 'Nur Motordiagnose',
    summary: 'Der Motor läuft unruhig, verliert Öl oder braucht plötzlich mehr Kühlmittel? Beschreiben Sie uns, wann das Problem auftritt. Das erleichtert die Fehlersuche.',
    scope: ['Fehlerspeicher und Messwerte auswerten', 'Motor auf Öl- und Kühlmittelverlust untersuchen', 'Zündanlage prüfen und bei Bedarf Zündkerzen wechseln', 'Je nach Befund Steuerkette oder Zylinderkopfdichtung erneuern'],
    jobs: [{ name: 'Motordiagnose', price: 50, detail: 'Wir lesen die Fehlercodes aus und prüfen die Messwerte. Was die Reparatur kostet, hängt vom Befund ab. Für Teile und Einbau erhalten Sie ein separates Angebot.' }],
  },
  {
    id: 'getriebe',
    group: 'antrieb',
    title: 'Getriebe',
    priceLabel: 'Erstprüfung, 30 Min.',
    summary: 'Ein Gang lässt sich schwer einlegen oder das Getriebe macht Geräusche? Wir prüfen, woher die Schaltprobleme kommen.',
    scope: ['Schaltfunktion prüfen und nach Ölverlust suchen', 'Getriebeöl bei Automatikgetrieben nach Herstellervorgabe wechseln', 'Bei größeren Schäden einen Austausch mit Ihnen besprechen'],
    jobs: [
      { name: 'Getriebe prüfen', unit: 'Erstprüfung, 30 Minuten', price: 40, detail: 'Schaltfunktion, Geräusche und Dichtheit an einem Pkw prüfen. Ölwechsel und Reparatur werden separat berechnet.' },
      { id: 'oel', name: 'Automatikgetriebeöl wechseln', unit: 'ohne Spülung', price: 350, detail: 'Ölwechsel am Automatikgetriebe ohne Spülung. Ölmenge und Filter hängen vom Getriebetyp ab. Bitte nennen Sie uns Modell, Motor und Getriebeart.' },
    ],
  },
  {
    id: 'kupplung',
    group: 'antrieb',
    title: 'Kupplung',
    priceLabel: 'Nur Arbeitslohn, Teile extra',
    summary: 'Steigt die Drehzahl beim Beschleunigen, ohne dass das Auto schneller wird? Wir prüfen, ob die Kupplung rutscht oder die Betätigung klemmt.',
    scope: ['Kupplungsbetätigung und Ausrücker prüfen', 'Beim Wechsel Kupplungsscheibe, Druckplatte und Ausrücklager erneuern', 'Ein vorhandenes Zweimassenschwungrad mitprüfen'],
    jobs: [{ name: 'Kupplung wechseln', unit: 'Arbeitslohn, Teile extra', price: 600, detail: 'Wir bauen die alte Kupplung aus und die neue ein. Der Kupplungssatz und ein eventuell nötiges Zweimassenschwungrad werden separat berechnet.' }],
  },
  {
    id: 'zahnriemen',
    group: 'antrieb',
    title: 'Zahnriemen & Steuerkette',
    priceLabel: 'Nur Arbeitslohn, Teile extra',
    summary: 'Den Zahnriemen wechseln wir nach Wartungsplan. Rasselt die Steuerkette oder meldet der Motor einen Fehler, prüfen wir sie und wechseln sie bei Bedarf.',
    scope: [
      'Wechselintervall des Zahnriemens laut Wartungsplan prüfen',
      'Zahnriemen, Spann- und Umlenkrollen sowie die Wasserpumpe in der Regel gemeinsam wechseln',
      'Steuerkette, Kettenspanner und Führungsschienen prüfen und bei Bedarf wechseln',
      'Passende Teile für Ihren Motor auswählen und die Teilekosten vorab nennen',
    ],
    jobs: [{ name: 'Zahnriemen oder Steuerkette wechseln', unit: 'Arbeitslohn, Teile extra', price: 600, detail: 'Arbeitslohn für den Wechsel. Beim Zahnriemen tauschen wir Rollen und Wasserpumpe in der Regel mit, bei der Steuerkette Spanner und Führungsschienen. Die Ersatzteile berechnen wir separat nach Fahrzeugmodell. Für ein Angebot nennen Sie uns bitte die Motorvariante und den Kilometerstand.' }],
  },
  {
    id: 'wasserpumpe',
    group: 'antrieb',
    title: 'Wasserpumpe',
    priceLabel: 'Inkl. Pumpe und Einbau',
    summary: 'Sinkt der Kühlmittelstand, prüfen wir, ob die Wasserpumpe undicht ist oder an einer anderen Stelle Kühlmittel austritt.',
    scope: ['Wasserpumpe und Anschlüsse auf Undichtigkeiten prüfen', 'Defekte Pumpe ersetzen und passendes Kühlmittel auffüllen', 'Kühlsystem entlüften und auf Dichtheit prüfen'],
    jobs: [{ name: 'Wasserpumpe wechseln', unit: 'inkl. Pumpe und Einbau', price: 300, detail: 'Der Aufwand hängt davon ab, wie die Pumpe angetrieben wird und ob wir dafür den Zahnriemen abnehmen müssen. Einen zusätzlichen Zahnriemenwechsel besprechen wir vorab mit Ihnen.' }],
  },
  {
    id: 'auspuff',
    group: 'antrieb',
    title: 'Auspuff',
    priceLabel: 'Sichtprüfung, 15 Min.',
    summary: 'Der Auspuff klappert oder ist lauter als sonst? Auf der Hebebühne sehen wir, ob eine Halterung lose oder ein Rohr undicht ist.',
    scope: ['Rohre und Schalldämpfer auf Schäden prüfen', 'Halter, Gummilager und Schellen kontrollieren', 'Undichte Stellen reparieren oder beschädigte Teile ersetzen', 'Bei Bedarf den Katalysator prüfen'],
    jobs: [{ name: 'Auspuff prüfen', unit: 'Sichtprüfung, 15 Minuten', price: 20, detail: 'Sichtprüfung der Abgasanlage und ihrer Aufhängung an einem Pkw. Ohne Reparatur und Ersatzteile.' }],
  },
  {
    id: 'scheibenwechsel',
    group: 'karosserie',
    title: 'Autoglas',
    summary: 'Scheibe gerissen oder beschädigt? Wir tauschen Front-, Seiten- und Heckscheiben aus, auch bei Versicherungsschäden. Steinschläge und Risse reparieren wir nicht.',
    scope: ['Front-, Seiten- oder Heckscheibe ausbauen und ersetzen', 'Eine vorgeschriebene Kalibrierung der Frontkamera vorab mit Ihnen abstimmen', 'Auf Wunsch einen Kostenvoranschlag für Ihre Versicherung erstellen'],
    note: 'Die Rechnung geht an Sie. Ob und in welcher Höhe Ihre Versicherung die Kosten übernimmt, regelt Ihr Versicherungsvertrag.',
    jobs: [{ id: 'tausch', name: 'Autoscheibe tauschen', price: null, detail: 'Scheibentyp, Heizung, Sensoren und Kameras bestimmen den Aufwand. Bitte nennen Sie uns das Fahrzeug und die betroffene Scheibe.' }],
  },
  {
    id: 'smart-repair',
    group: 'karosserie',
    title: 'Smart Repair',
    summary: 'Eine kleine Delle in der Tür oder ein oberflächlicher Kratzer? Wir sehen uns die Stelle an und prüfen, ob sich der Schaden punktuell beheben lässt.',
    scope: ['Größe, Tiefe und Lage des Schadens prüfen', 'Mit Ihnen besprechen, welche lokale Ausbesserung möglich ist', 'Kleine Schäden nach Absprache ausbessern'],
    jobs: [{ name: 'Kleine Delle entfernen', price: 50, detail: 'Eine gut zugängliche kleine Delle bei intaktem Lack. Ob sich die Stelle dafür eignet, sehen wir bei der Besichtigung.' }],
  },
  {
    id: 'abschleppen',
    group: 'karosserie',
    title: 'Abschleppservice über Partner',
    priceLabel: 'Fahrzeugannahme nach dem Abschleppen',
    summary: 'Ihr Auto ist nicht mehr fahrbereit? Ein externer Abschleppdienst kann es zu uns in die Werkstatt bringen.',
    scope: ['Abholort, Termin und Transportkosten direkt mit dem Abschleppdienst klären', 'Annahme des Fahrzeugs telefonisch oder per Rückruf mit uns abstimmen', 'Fehlersuche und Reparatur separat mit uns vereinbaren'],
    jobs: [{ name: 'Fahrzeugannahme nach dem Abschleppen', price: null, detail: 'Den Transport organisiert und berechnet der Abschleppdienst. Wann wir Ihr Fahrzeug in der Werkstatt annehmen, stimmen Sie telefonisch oder per Rückruf mit uns ab.' }],
  },
];

export const featured = services.slice(0, 6);
export const further = services.slice(featured.length);
export const serviceUrl = (id: string) => `/leistungen/${id}/`;
export const jobKey = (service: Service, job: Job) => job.id ? `${service.id}-${job.id}` : service.id;
