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
    count: 279,
    checkedDate: '16.12.2026',
    url: 'https://www.google.com/maps/place//data=!4m4!3m3!1s0x47a8ff8a1beb2ce1:0xf94f8814878878e2!9m1!1b1?hl=de',
  },
};

export const homeCopy = {
  intro: 'Steht die Inspektion an oder leuchtet eine Warnlampe? Rufen Sie uns an und vereinbaren Sie einen Termin.',
  aboutTitle: 'Ihre freie Werkstatt vor Ort.',
  aboutBody: 'Wir warten und reparieren Fahrzeuge in der Philipp-Pforr-Straße 9A. Unser Kfz-Meisterbetrieb ist in der Handwerksrolle der Handwerkskammer Potsdam eingetragen.',
};

// Demo only. Amounts are illustrative starting prices, shown as "Musterpreis" and "ab".
// The first job is the example shown in the overview, never a price for the whole category.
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
    summary: 'Ein Prüfingenieur der GTÜ nimmt die Hauptuntersuchung bei uns in Hennigsdorf ab. Auf Wunsch schauen wir uns Ihr Auto schon vor dem Prüftermin an.',
    scope: [
      'Beim Vorab-Check prüfen wir Bremsen, Licht, Reifen und Fahrwerk.',
      'Wir besprechen mögliche Mängel mit Ihnen. Reparaturen geben Sie separat frei.',
      'Zur HU gehört die Abgasuntersuchung, sofern sie für Ihr Fahrzeug vorgeschrieben ist.',
    ],
    note: 'Über die Prüfplakette entscheidet der Prüfingenieur. Bitte bringen Sie die Zulassungsbescheinigung Teil I und bei einer Nachprüfung den Prüfbericht mit.',
    jobs: [
      { name: 'HU/AU für Pkw', unit: 'inkl. Prüfgebühr', price: 165, detail: 'Hauptuntersuchung mit Abgasuntersuchung für einen Pkw inklusive Prüfgebühr. Vorab-Check, Reparaturen und Nachprüfung sind separat.' },
      { id: 'vorab-check', name: 'Vorab-Check zur HU', price: 34.99, detail: 'Sicht- und Funktionsprüfung vor dem Termin. Die eigentliche HU/AU ist separat.' },
    ],
  },
  {
    id: 'reifenwechsel',
    group: 'fahrwerk',
    title: 'Reifenservice',
    priceLabel: '4 Räder inkl. Wuchten',
    summary: 'Sind Ihre Sommer- oder Winterreifen schon auf Felgen? Dann brauchen Sie einen Räderwechsel. Bringen Sie Reifen ohne Felgen mit, wählen Sie die Reifenmontage.',
    scope: [
      'Beim Räderwechsel kontrollieren wir Profil und Luftdruck und ziehen die Radschrauben mit dem vorgeschriebenen Drehmoment an.',
      'Beim Räderwechsel und bei der Reifenmontage wuchten wir die Räder aus.',
      'Wenn Sie die Räder bei uns einlagern möchten, fragen Sie bitte vorab nach einem freien Platz.',
    ],
    note: 'Für ein Angebot brauchen wir die Anzahl der Räder und die Reifengröße. Bei 205/55 R16 steht die 16 für die Felgengröße in Zoll.',
    jobs: [
      { name: 'Räderwechsel', unit: '4 Räder bis 17 Zoll', price: 52, detail: 'Vier Pkw-Kompletträder bis 17 Zoll wechseln und auswuchten. Wir prüfen auch Luftdruck und Profiltiefe. Die Einlagerung kostet extra.' },
      { id: 'einlagerung', name: 'Räder einlagern', unit: '4 Räder pro Saison', price: 65, detail: 'Ein Satz mit vier Pkw-Rädern für eine Saison. Der Räderwechsel ist separat.' },
      { id: 'montage', name: 'Reifenmontage', unit: 'pro Reifen auf Stahlfelge', price: 15, detail: 'Einen mitgebrachten Pkw-Reifen auf eine Stahlfelge ziehen und das Rad auswuchten. Für Alufelgen und Sondergrößen kann der Preis abweichen. Die Entsorgung des alten Reifens kostet extra.' },
      { id: 'auswuchten', name: 'Räder auswuchten', unit: 'pro losem Rad', price: 11.50, detail: 'Ein einzelnes, bereits abmontiertes Pkw-Rad auswuchten. Beim Räderwechsel und bei der Reifenmontage ist das Auswuchten schon enthalten.' },
      { id: 'entsorgung', name: 'Altreifen entsorgen', unit: 'pro Reifen ohne Felge', price: 10, detail: 'Pro Pkw-Reifen ohne Felge. Die Demontage ist separat.' },
    ],
  },
  {
    id: 'oelwechsel',
    group: 'wartung',
    title: 'Ölwechsel',
    priceLabel: 'Inkl. Motoröl und Filter',
    summary: 'Welches Öl Ihr Motor braucht und wie viel hineinpasst, hängt vom Fahrzeug ab. Wir prüfen die Herstellerfreigabe vor dem Wechsel.',
    scope: [
      'Altöl je nach Motor ablassen oder absaugen',
      'Ölfilter ersetzen und bei Bedarf den Dichtring erneuern',
      'Frisches Motoröl einfüllen, Ölstand und Dichtheit prüfen',
      'Ölserviceanzeige zurücksetzen, sofern vorgesehen',
    ],
    jobs: [{ name: 'Ölwechsel mit Filter', unit: 'inkl. Motoröl und Filter', price: 99, detail: 'Wir wechseln das Motoröl und den Filter und entsorgen das Altöl. Wie viel der Wechsel für Ihr Auto kostet, hängt von der vorgeschriebenen Ölsorte und der Füllmenge ab.' }],
  },
  {
    id: 'bremsenwechsel',
    group: 'fahrwerk',
    title: 'Bremsen',
    priceLabel: 'Beläge vorn inkl. Einbau',
    summary: 'Quietscht oder schleift es beim Bremsen? Wir sehen nach, wie weit Beläge und Scheiben abgenutzt sind und welche Teile gewechselt werden müssen.',
    scope: [
      'Beläge und Scheiben auf Verschleiß prüfen',
      'Bremssättel, Schläuche und Leitungen kontrollieren',
      'Verschlissene Beläge und Scheiben achsweise wechseln',
      'Bremsflüssigkeit nach Herstellervorgabe erneuern',
    ],
    jobs: [
      { name: 'Bremsbeläge vorn', unit: 'inkl. Einbau', price: 180, detail: 'Ein Satz Bremsbeläge für die Vorderachse eines Pkw, inklusive Einbau. Sind auch die Bremsscheiben verschlissen, besprechen wir den Wechsel vorab mit Ihnen.' },
      { id: 'scheiben', name: 'Scheiben und Beläge vorn', unit: 'inkl. Einbau', price: 280, detail: 'Zwei Bremsscheiben und ein Satz Bremsbeläge für die Vorderachse eines Pkw, inklusive Einbau. Der Preis hängt von der Bremsanlage ab.' },
      { id: 'fluessigkeit', name: 'Bremsflüssigkeit wechseln', price: 74.99, detail: 'Bremsflüssigkeit erneuern und Bremssystem entlüften, inklusive Flüssigkeit. Erfordert das Fahrzeug einen Diagnose-Tester, klären wir den Mehraufwand vorab.' },
    ],
  },
  {
    id: 'inspektion',
    group: 'wartung',
    title: 'Inspektion',
    priceLabel: 'Klein, mit Ölwechsel',
    summary: 'Der Wartungsplan, der Kilometerstand und der letzte Service bestimmen, welche Arbeiten jetzt fällig sind. Bringen Sie bitte Ihr Serviceheft mit, falls vorhanden.',
    scope: [
      'Wartungsplan mit dem letzten Service abgleichen',
      'Bremsen, Fahrwerk, Reifen und Beleuchtung kontrollieren',
      'Motoröl und Ölfilter wechseln, weitere fällige Arbeiten mit Ihnen abstimmen',
      'Serviceanzeige zurücksetzen, sofern vorgesehen',
    ],
    jobs: [{ name: 'Kleine Inspektion', unit: 'inkl. Ölwechsel mit Ölfilter', price: 149, detail: 'Sichtprüfung und Ölwechsel mit Motoröl und Ölfilter für einen Pkw. Je nach Wartungsplan können weitere Filter, Zündkerzen oder andere Arbeiten fällig sein. Wir besprechen die Kosten, bevor wir anfangen.' }],
  },
  {
    id: 'klimawartung',
    group: 'wartung',
    title: 'Klimaservice',
    summary: 'Die Anlage kühlt kaum oder aus der Lüftung kommt ein muffiger Geruch? Wir prüfen, ob eine Wartung genügt oder ob die Anlage undicht ist.',
    scope: [
      'Funktion und Kühlleistung prüfen',
      'Anlage auf Undichtigkeiten kontrollieren',
      'Bei der Wartung Kältemittel absaugen und die Anlage nach Herstellervorgabe befüllen',
      'Bei Geruch Innenraumfilter und Verdampfer prüfen',
    ],
    jobs: [
      { name: 'Klimawartung R134a', price: 99.99, detail: 'Für eine funktionierende Pkw-Anlage mit R134a. Wir prüfen die Kühlleistung, saugen das Kältemittel ab, befüllen die Anlage nach Herstellervorgabe und prüfen sie erneut. Bei einer leeren Anlage klären wir zuerst die Ursache.' },
      { id: 'check', name: 'Klimaanlage prüfen', unit: 'Kurzcheck, 15 Minuten', price: 20, detail: 'Funktionsprüfung und Messung der Kühlleistung. Ohne Befüllung oder Reparatur.' },
    ],
  },
  {
    id: 'fahrzeugdiagnose',
    group: 'elektrik',
    title: 'Fahrzeugdiagnose',
    summary: 'Eine Warnlampe leuchtet? Wir lesen die Fehlercodes aus und erklären Ihnen, was sie bedeuten. Ob zum Beispiel ein Sensor defekt oder nur ein Stecker lose ist, zeigt sich oft erst bei der weiteren Prüfung.',
    scope: [
      'Fehlerspeicher auslesen und die Meldungen erklären',
      'Weitere Prüfungen und den Aufwand mit Ihnen abstimmen',
      'Bei der Fehlersuche Messwerte und betroffene Bauteile prüfen',
      'Nach der Reparatur die Funktion kontrollieren',
    ],
    jobs: [
      { name: 'Fehlerspeicher auslesen', price: 20, detail: 'Der Einstiegspreis umfasst das Auslesen und Erklären der Fehlercodes. Weitere Messungen, Ersatzteile und Einbau kosten extra.' },
      { id: 'fehlersuche', name: 'Fehlersuche', price: 49, detail: 'Wir vereinbaren vorab, welche Messungen wir durchführen. Muss etwa ein Sensor ersetzt werden, nennen wir Ihnen die Kosten für das Teil und den Einbau. Erst mit Ihrer Freigabe tauschen wir ihn aus.' },
    ],
  },
  {
    id: 'batterie',
    group: 'elektrik',
    title: 'Starterbatterie',
    summary: 'Dreht der Anlasser nur langsam? Wir prüfen, ob die 12-Volt-Batterie noch genügend Leistung für den nächsten Start hat.',
    scope: ['Ladezustand und Startleistung testen', 'Anschlüsse auf festen Sitz und Korrosion prüfen', 'Bei Bedarf eine passende Ersatzbatterie mit Ihnen auswählen'],
    jobs: [{ name: 'Licht und Batterie prüfen', price: 11.99, detail: 'Wir testen die 12-Volt-Starterbatterie, die Lichtmaschine und die Außenbeleuchtung. Eine neue Batterie und der Einbau kosten extra.' }],
  },
  {
    id: 'beleuchtung',
    group: 'elektrik',
    title: 'Beleuchtung',
    summary: 'Ein Scheinwerfer fällt aus oder das Bremslicht bleibt dunkel? Wir prüfen die betroffene Leuchte und die Stromversorgung.',
    scope: ['Abblendlicht, Fernlicht und Blinker prüfen', 'Rückleuchten und Bremslicht kontrollieren', 'Defekte Leuchtmittel je nach Bauart wechseln'],
    jobs: [{ name: 'Licht und Batterie prüfen', price: 11.99, detail: 'Der gemeinsame Check umfasst Außenbeleuchtung, Starterbatterie und Lichtmaschine. Leuchtmittel und Einbau kosten extra.' }],
  },
  {
    id: 'winter-check',
    group: 'wartung',
    title: 'Winter-Check',
    summary: 'Vor dem ersten Frost prüfen wir, ob Ihr Auto zuverlässig startet, die Scheiben frei werden und der Frostschutz ausreicht.',
    scope: ['Batterie und Licht testen', 'Heizung, Gebläse, Scheibenwischer und Waschanlage prüfen', 'Frostschutz im Kühlmittel und Waschwasser messen', 'Bremsen, Reifendruck und Profil kontrollieren'],
    jobs: [{ name: 'Winter-Check für Pkw', price: 39.99, detail: 'Kontrollen an einem Pkw. Nachfüllmengen, Ersatzteile und Räderwechsel sind separat.' }],
  },
  {
    id: 'fahrwerk',
    group: 'fahrwerk',
    title: 'Fahrwerk',
    priceLabel: 'Erstprüfung, 30 Min.',
    summary: 'Poltert es auf Kopfsteinpflaster oder schwingt das Fahrzeug nach? Wir suchen nach Spiel in der Radaufhängung und prüfen die Stoßdämpfer.',
    scope: ['Querlenker, Gelenke und Buchsen prüfen', 'Stoßdämpfer auf Schäden und Ölverlust kontrollieren', 'Koppelstangen und Stabilisatorlager prüfen', 'Defekte Teile nach Rücksprache wechseln'],
    jobs: [{ name: 'Fahrwerk prüfen', unit: 'Erstprüfung, 30 Minuten', price: 40, detail: 'Sicht- und Spielprüfung der Radaufhängung an Vorder- und Hinterachse. Ohne Achsvermessung und Ersatzteile.' }],
  },
  {
    id: 'federn',
    group: 'fahrwerk',
    title: 'Fahrwerksfedern',
    summary: 'Steht eine Seite des Autos tiefer als die andere? Eine gebrochene Feder ist oft erst auf der Hebebühne zu erkennen.',
    scope: ['Federn und Federsitze auf Bruch und Korrosion prüfen', 'Zustand der gegenüberliegenden Feder beurteilen', 'Wechsel an der betroffenen Achse mit Ihnen abstimmen'],
    jobs: [{ name: 'Federn hinten wechseln', unit: 'beide Federn inkl. Einbau', price: 300, detail: 'Zwei Federn an der Hinterachse eines Pkw inklusive Einbau. Eine anschließende Achsvermessung ist separat.' }],
  },
  {
    id: 'achsvermessung',
    group: 'fahrwerk',
    title: 'Achsvermessung',
    summary: 'Steht das Lenkrad bei Geradeausfahrt schief oder nutzen sich die Reifen einseitig ab? Wir vergleichen die Stellung der Räder mit den Sollwerten Ihres Fahrzeugs.',
    scope: ['Reifen und Fahrwerk vor der Messung prüfen', 'Achsgeometrie messen und Abweichungen erklären', 'Spur bei Bedarf und nach Rücksprache einstellen'],
    jobs: [{ name: 'Achsvermessung mit Einstellung', price: 89.95, detail: 'Vorder- und Hinterachse vermessen und bei Bedarf die Spur einstellen. Falls wir vorher defekte Teile ersetzen müssen, besprechen wir die Kosten mit Ihnen.' }],
  },
  {
    id: 'lenkung',
    group: 'fahrwerk',
    title: 'Lenkung',
    priceLabel: 'Erstprüfung, 30 Min.',
    summary: 'Hat das Lenkrad Spiel oder geht es beim Einparken ungewöhnlich schwer? Wir prüfen die mechanischen Teile und die Lenkunterstützung.',
    scope: ['Spurstangen, Spurstangenköpfe und Gelenke prüfen', 'Lenkgetriebe und Manschetten auf Schäden kontrollieren', 'Bei hydraulischer Servolenkung den Flüssigkeitsstand prüfen'],
    jobs: [{ name: 'Lenkung prüfen', unit: 'Erstprüfung, 30 Minuten', price: 40, detail: 'Mechanische Prüfung der Lenkung an einem Pkw. Spur einstellen, Ersatzteile und Reparaturen sind separat.' }],
  },
  {
    id: 'motor',
    group: 'antrieb',
    title: 'Motorreparatur',
    priceLabel: 'Nur Motordiagnose',
    summary: 'Der Motor läuft unruhig, verliert Öl oder braucht plötzlich mehr Kühlmittel? Beschreiben Sie uns, wann das Problem auftritt. Das hilft bei der Fehlersuche.',
    scope: ['Fehlerspeicher und Messwerte auswerten', 'Motor auf Öl- und Kühlmittelverlust untersuchen', 'Zündanlage prüfen und bei Bedarf Zündkerzen wechseln', 'Je nach Befund Steuerkette oder Zylinderkopfdichtung erneuern'],
    jobs: [{ name: 'Motordiagnose', price: 49, detail: 'Wir lesen die Fehlercodes aus und prüfen die Messwerte. Was die Reparatur kostet, hängt vom Befund ab. Teile und Einbau bieten wir Ihnen gesondert an.' }],
  },
  {
    id: 'getriebe',
    group: 'antrieb',
    title: 'Getriebe',
    priceLabel: 'Erstprüfung, 30 Min.',
    summary: 'Ein Gang lässt sich schwer einlegen oder das Getriebe macht Geräusche? Wir prüfen, woher die Schaltprobleme kommen.',
    scope: ['Schaltfunktion prüfen und nach Ölverlust suchen', 'Getriebeöl bei Automatikgetrieben nach Herstellervorgabe wechseln', 'Bei größeren Schäden einen Austausch mit Ihnen besprechen'],
    jobs: [
      { name: 'Getriebe prüfen', unit: 'Erstprüfung, 30 Minuten', price: 40, detail: 'Schaltfunktion, Geräusche und Dichtheit an einem Pkw prüfen. Ölwechsel und Reparatur sind separat.' },
      { id: 'oel', name: 'Automatikgetriebeöl wechseln', unit: 'ohne Spülung', price: 349, detail: 'Ölwechsel am Automatikgetriebe ohne Spülung. Ölmenge und Filter hängen vom Getriebetyp ab. Bitte nennen Sie uns Modell, Motor und Getriebeart.' },
    ],
  },
  {
    id: 'kupplung',
    group: 'antrieb',
    title: 'Kupplung',
    priceLabel: 'Wechsel ohne Teile',
    summary: 'Steigt die Drehzahl beim Beschleunigen, ohne dass der Wagen schneller wird? Wir prüfen, ob die Kupplung rutscht oder die Betätigung klemmt.',
    scope: ['Kupplungsbetätigung und Ausrückmechanik prüfen', 'Beim Wechsel Kupplungsscheibe, Druckplatte und Ausrücklager erneuern', 'Falls vorhanden, das Zweimassenschwungrad mitprüfen'],
    jobs: [{ name: 'Kupplung wechseln', unit: 'Arbeitszeit ohne Teile', price: 600, detail: 'Ausbau der alten und Einbau der neuen Kupplung. Der Kupplungssatz und ein eventuell nötiges Zweimassenschwungrad kommen hinzu. Der Arbeitsaufwand hängt vom Zugang zum Getriebe ab.' }],
  },
  {
    id: 'zahnriemen',
    group: 'antrieb',
    title: 'Zahnriemen',
    priceLabel: 'Wechsel ohne Teile',
    summary: 'Wann der Zahnriemen fällig ist, hängt von Motor, Alter und Laufleistung ab. Wir gleichen diese Angaben mit dem Wartungsplan ab.',
    scope: ['Wechselintervall prüfen', 'Zahnriemen und die vorgesehenen Spann- und Umlenkrollen wechseln', 'Klären, ob es sinnvoll ist, die Wasserpumpe gleich mitzuwechseln'],
    jobs: [{ name: 'Zahnriemen wechseln', unit: 'Arbeitszeit ohne Teile', price: 600, detail: 'Der Preis bezieht sich auf die Arbeitszeit für den Wechsel. Zahnriemen, Rollen und eine eventuell nötige Wasserpumpe kommen hinzu. Für ein Angebot brauchen wir die Motorvariante und den Kilometerstand.' }],
  },
  {
    id: 'wasserpumpe',
    group: 'antrieb',
    title: 'Wasserpumpe',
    summary: 'Sinkt der Kühlmittelstand, prüfen wir, ob die Wasserpumpe undicht ist oder an einer anderen Stelle Kühlmittel austritt.',
    scope: ['Wasserpumpe und Anschlüsse auf Undichtigkeiten prüfen', 'Defekte Pumpe ersetzen und passendes Kühlmittel auffüllen', 'Kühlsystem entlüften und auf Dichtheit prüfen'],
    jobs: [{ name: 'Wasserpumpe wechseln', unit: 'inkl. Pumpe und Einbau', price: 300, detail: 'Der Aufwand hängt davon ab, wie die Pumpe angetrieben wird und ob wir dafür den Zahnriemen abnehmen müssen. Einen zusätzlichen Zahnriemenwechsel besprechen wir vorab.' }],
  },
  {
    id: 'auspuff',
    group: 'antrieb',
    title: 'Auspuff',
    priceLabel: 'Sichtprüfung, 15 Min.',
    summary: 'Der Auspuff klappert oder ist lauter als sonst? Auf der Hebebühne sehen wir, ob eine Halterung lose oder ein Rohr undicht ist.',
    scope: ['Rohre und Schalldämpfer auf Schäden prüfen', 'Halter, Gummilager und Schellen kontrollieren', 'Undichte Stellen reparieren oder beschädigte Teile ersetzen', 'Bei Bedarf den Katalysator prüfen'],
    jobs: [{ name: 'Auspuff prüfen', unit: 'Sichtprüfung, 15 Minuten', price: 20, detail: 'Sichtprüfung der Abgasanlage und der Aufhängung an einem Pkw. Ohne Reparatur und Ersatzteile.' }],
  },
  {
    id: 'scheibenwechsel',
    group: 'karosserie',
    title: 'Autoglas',
    summary: 'Bei einem Steinschlag entscheiden Lage, Größe und Tiefe des Schadens, ob sich die Frontscheibe reparieren lässt oder ein Austausch nötig ist.',
    scope: ['Schaden begutachten und Reparaturmöglichkeit prüfen', 'Geeignete Steinschläge in der Frontscheibe reparieren', 'Beschädigte Front-, Seiten- oder Heckscheibe bei Bedarf ersetzen', 'Eine vorgeschriebene Kalibrierung der Frontkamera vorab mit Ihnen abstimmen'],
    jobs: [
      { name: 'Steinschlag reparieren', price: 100, detail: 'Ein reparabler Steinschlag in der Frontscheibe außerhalb des Fahrersichtfelds. Wir prüfen die Stelle vorab.' },
      { id: 'tausch', name: 'Scheibe tauschen', price: null, detail: 'Scheibentyp, Heizung, Sensoren und Kameras bestimmen den Aufwand. Bitte nennen Sie uns das Fahrzeug und die betroffene Scheibe.' },
    ],
  },
  {
    id: 'smart-repair',
    group: 'karosserie',
    title: 'Smart Repair',
    summary: 'Eine kleine Delle in der Tür oder ein oberflächlicher Kratzer? Wir schauen uns die Stelle an und prüfen, ob sich der Schaden punktuell beheben lässt.',
    scope: ['Größe, Tiefe und Lage der betroffenen Stelle prüfen', 'Mit Ihnen besprechen, welche lokale Ausbesserung möglich ist', 'Kleine Schäden nach Absprache ausbessern'],
    jobs: [{ name: 'Kleine Delle entfernen', price: 50, detail: 'Eine gut zugängliche kleine Delle bei intaktem Lack. Ob sich die Stelle dafür eignet, sehen wir bei der Besichtigung.' }],
  },
  {
    id: 'abschleppen',
    group: 'karosserie',
    title: 'Abschleppen über Partner',
    summary: 'Ihr Auto ist nicht mehr fahrbereit? Ein externer Abschleppdienst kann es zu uns in die Werkstatt bringen.',
    scope: ['Abholort, Termin und Transportkosten direkt mit dem Abschlepppartner klären', 'Fahrzeugannahme mit unserer Werkstatt abstimmen', 'Fehlersuche und Reparatur bei uns separat vereinbaren'],
    jobs: [{ name: 'Transport zur Werkstatt', price: null, detail: 'Den Transport berechnet der Abschleppdienst. Für die Annahme Ihres Fahrzeugs erreichen Sie uns telefonisch.' }],
  },
];

export const featured = services.slice(0, 6);
export const further = services.slice(featured.length);
export const serviceUrl = (id: string) => `/leistungen/${id}/`;
export const jobKey = (service: Service, job: Job) => job.id ? `${service.id}-${job.id}` : service.id;
