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

// Demo only. Every amount is displayed with a visible "Musterpreis" label.
// The first job is the example shown in the overview, never a price for the whole category.
export type Job = {
  name: string;
  price: number | null;
  unit?: string;
  detail: string;
  id?: string;
};

export type Service = {
  id: string;
  title: string;
  boardLabel?: string;
  summary: string;
  scope: string[];
  note?: string;
  jobs: [Job, ...Job[]];
};

export const services: Service[] = [
  {
    id: 'hu-au',
    title: 'HU/AU',
    boardLabel: 'Pkw inkl. Prüfgebühr',
    summary: 'Ein Prüfingenieur der GTÜ nimmt die Hauptuntersuchung bei uns in Hennigsdorf ab. Auf Wunsch schauen wir uns Ihr Auto schon vor dem Prüftermin an.',
    scope: [
      'Beim Vorab-Check prüfen wir Bremsen, Licht, Reifen und Fahrwerk.',
      'Wir besprechen mögliche Mängel mit Ihnen. Reparaturen geben Sie separat frei.',
      'Zur HU gehört die Abgasuntersuchung, sofern sie für Ihr Fahrzeug vorgeschrieben ist.',
    ],
    note: 'Über die Prüfplakette entscheidet der Prüfingenieur. Bitte bringen Sie die Zulassungsbescheinigung Teil I und bei einer Nachprüfung den Prüfbericht mit.',
    jobs: [
      { name: 'HU/AU für Pkw', unit: 'inkl. Prüfgebühr', price: 165, detail: 'Hauptuntersuchung mit Abgasuntersuchung für einen Pkw inklusive Prüfgebühr. Vorab-Check, Reparaturen und Nachprüfung sind separat.' },
      { id: 'vorab-check', name: 'Vorab-Check zur HU', price: 35, detail: 'Sicht- und Funktionsprüfung vor dem Termin. Die eigentliche HU/AU ist separat.' },
    ],
  },
  {
    id: 'reifenwechsel',
    title: 'Reifenservice',
    boardLabel: '4 Räder wechseln bis 17″',
    summary: 'Sind Ihre Sommer- oder Winterreifen schon auf Felgen? Dann brauchen Sie einen Räderwechsel. Bringen Sie Reifen ohne Felgen mit, wählen Sie die Reifenmontage.',
    scope: [
      'Beim Räderwechsel kontrollieren wir Profil und Luftdruck und ziehen die Radschrauben mit dem vorgeschriebenen Drehmoment an.',
      'Nach der Reifenmontage wuchten wir die Räder aus.',
      'Wenn Sie die Räder bei uns einlagern möchten, fragen Sie bitte vorab nach einem freien Platz.',
    ],
    note: 'Für ein Angebot brauchen wir die Anzahl der Räder und die Reifengröße. Bei 205/55 R16 steht die 16 für die Felgengröße in Zoll.',
    jobs: [
      { name: 'Räderwechsel', unit: '4 Räder bis 17 Zoll', price: 45, detail: 'Vier Kompletträder bis 17 Zoll am Pkw wechseln. Auswuchten und Einlagerung sind separat.' },
      { id: 'einlagerung', name: 'Räder einlagern', unit: '4 Räder pro Saison', price: 40, detail: 'Ein Satz mit vier Pkw-Rädern für eine Saison. Der Räderwechsel ist separat.' },
      { id: 'montage', name: 'Reifenmontage', unit: 'pro Reifen bis 17 Zoll', price: 24, detail: 'Pro Reifen bis 17 Zoll. Alten Reifen abnehmen, mitgebrachten Reifen aufziehen und Rad auswuchten. Entsorgung separat.' },
      { id: 'auswuchten', name: 'Räder auswuchten', unit: 'pro losem Rad', price: 12, detail: 'Pro losem Pkw-Rad inklusive Ausgleichsgewichten. Bei der Reifenmontage bereits enthalten.' },
      { id: 'entsorgung', name: 'Altreifen entsorgen', unit: 'pro Reifen ohne Felge', price: 4, detail: 'Pro Pkw-Reifen ohne Felge. Die Demontage ist separat.' },
    ],
  },
  {
    id: 'oelwechsel',
    title: 'Ölwechsel',
    boardLabel: 'Filter und bis zu 4 l Öl',
    summary: 'Welches Öl Ihr Motor braucht und wie viel hineinpasst, hängt vom Fahrzeug ab. Wir prüfen die Herstellerfreigabe vor dem Wechsel.',
    scope: [
      'Altöl je nach Motor ablassen oder absaugen',
      'Ölfilter ersetzen und bei Bedarf den Dichtring erneuern',
      'Frisches Motoröl einfüllen, Ölstand und Dichtheit prüfen',
      'Ölserviceanzeige zurücksetzen, sofern vorgesehen',
    ],
    jobs: [{ name: 'Ölwechsel mit Filter', unit: 'Filter und bis zu 4 l Öl', price: 89, detail: 'Für einen Kleinwagen inklusive Ölfilter, bis zu vier Litern freigegebenem Motoröl und Altölentsorgung. Der Preis hängt von Ölsorte und Füllmenge ab.' }],
  },
  {
    id: 'bremsenwechsel',
    title: 'Bremsen',
    summary: 'Quietscht oder schleift es beim Bremsen? Wir sehen nach, wie weit Beläge und Scheiben abgenutzt sind und welche Teile gewechselt werden müssen.',
    scope: [
      'Beläge und Scheiben auf Verschleiß prüfen',
      'Bremssättel, Schläuche und Leitungen kontrollieren',
      'Verschlissene Beläge und Scheiben achsweise wechseln',
      'Bremsflüssigkeit nach Herstellervorgabe erneuern',
    ],
    jobs: [
      { name: 'Bremsbeläge vorn', unit: 'inkl. Einbau', price: 149, detail: 'Beide Vorderräder eines Kleinwagens, inklusive Belagsatz und Einbau. Bremsscheiben sind separat.' },
      { id: 'scheiben', name: 'Scheiben und Beläge vorn', unit: 'inkl. Einbau', price: 299, detail: 'Zwei Bremsscheiben und ein Satz Bremsbeläge für die Vorderachse eines Kleinwagens, inklusive Einbau.' },
      { id: 'fluessigkeit', name: 'Bremsflüssigkeit wechseln', price: 59, detail: 'Bremsflüssigkeit an einem Pkw erneuern und Bremssystem entlüften, inklusive Flüssigkeit.' },
    ],
  },
  {
    id: 'inspektion',
    title: 'Inspektion',
    boardLabel: 'Kleine Inspektion (Lohn)',
    summary: 'Der Wartungsplan, der Kilometerstand und der letzte Service bestimmen, welche Arbeiten jetzt fällig sind. Bringen Sie bitte Ihr Serviceheft mit, falls vorhanden.',
    scope: [
      'Wartungsplan mit dem letzten Service abgleichen',
      'Bremsen, Fahrwerk, Reifen und Beleuchtung kontrollieren',
      'Fällige Öl- und Filterwechsel mit Ihnen abstimmen',
      'Serviceanzeige zurücksetzen, sofern vorgesehen',
    ],
    jobs: [{ name: 'Kleine Inspektion', unit: 'nur Arbeitszeit', price: 119, detail: 'Arbeitszeit für die kleine Inspektion eines Pkw nach Wartungsplan. Öl und Filter berechnen wir nach Materialbedarf. Weitere Arbeiten stimmen wir vorher mit Ihnen ab.' }],
  },
  {
    id: 'klimawartung',
    title: 'Klimaservice',
    summary: 'Die Anlage kühlt kaum oder aus der Lüftung kommt ein muffiger Geruch? Wir prüfen, ob eine Wartung genügt oder ob die Anlage undicht ist.',
    scope: [
      'Funktion und Kühlleistung prüfen',
      'Anlage auf Undichtigkeiten kontrollieren',
      'Bei der Wartung Kältemittel absaugen und die Anlage nach Herstellervorgabe befüllen',
      'Bei Geruch Innenraumfilter und Verdampfer prüfen',
    ],
    jobs: [
      { name: 'Klimawartung R134a', unit: 'bis zu 100 g zusätzlich', price: 99, detail: 'Für eine funktionsfähige Pkw-Anlage mit R134a, inklusive bis zu 100 g zusätzlichem Kältemittel. Bei anderen Kältemitteln oder einer leeren Anlage klären wir den Aufwand vorab.' },
      { id: 'check', name: 'Klimaanlage prüfen', price: 25, detail: 'Funktionsprüfung und Messung der Kühlleistung. Ohne Befüllung oder Reparatur.' },
    ],
  },
  {
    id: 'fahrzeugdiagnose',
    title: 'Fahrzeugdiagnose',
    summary: 'Eine Warnlampe leuchtet? Ein gespeicherter Fehlercode gibt uns einen ersten Hinweis. Um die Ursache zu finden, sind manchmal weitere Messungen nötig.',
    scope: [
      'Fehlerspeicher auslesen und die Meldungen erklären',
      'Weitere Prüfungen und den Aufwand mit Ihnen abstimmen',
      'Bei der Fehlersuche Messwerte und betroffene Bauteile prüfen',
      'Nach der Reparatur die Funktion kontrollieren',
    ],
    jobs: [
      { name: 'Fehlerspeicher auslesen', price: 20, detail: 'Fehlercodes am Fahrzeug auslesen und erläutern. Weitere Messungen und Reparaturen sind separat.' },
      { id: 'fehlersuche', name: 'Fehlersuche', price: null, detail: 'Wir grenzen den Fehler mit gezielten Prüfungen ein. Der Aufwand hängt von der Meldung und den Symptomen ab.' },
    ],
  },
  {
    id: 'batterie',
    title: 'Starterbatterie',
    summary: 'Dreht der Anlasser nur langsam? Wir prüfen, ob die 12-Volt-Batterie noch genügend Leistung für den nächsten Start hat.',
    scope: ['Ladezustand und Startleistung testen', 'Anschlüsse auf festen Sitz und Korrosion prüfen', 'Bei Bedarf eine passende Ersatzbatterie mit Ihnen auswählen'],
    jobs: [{ name: 'Batterietest', price: 15, detail: 'Eine 12-Volt-Starterbatterie im Pkw testen. Eine neue Batterie und der Einbau sind separat.' }],
  },
  {
    id: 'beleuchtung',
    title: 'Beleuchtung',
    summary: 'Ein Scheinwerfer fällt aus oder das Bremslicht bleibt dunkel? Wir prüfen die betroffene Leuchte und die Stromversorgung.',
    scope: ['Abblendlicht, Fernlicht und Blinker prüfen', 'Rückleuchten und Bremslicht kontrollieren', 'Defekte Leuchtmittel je nach Bauart wechseln'],
    jobs: [{ name: 'Licht prüfen', price: 15, detail: 'Funktionsprüfung der Außenbeleuchtung an einem Pkw. Leuchtmittel, Einbau und elektrische Fehlersuche sind separat.' }],
  },
  {
    id: 'winter-check',
    title: 'Winter-Check',
    summary: 'Vor dem ersten Frost prüfen wir, ob Ihr Auto zuverlässig startet, die Scheiben frei werden und der Frostschutz ausreicht.',
    scope: ['Batterie und Licht testen', 'Heizung, Gebläse, Scheibenwischer und Waschanlage prüfen', 'Frostschutz im Kühlmittel und Waschwasser messen', 'Bremsen, Reifendruck und Profil kontrollieren'],
    jobs: [{ name: 'Winter-Check für Pkw', price: 29, detail: 'Kontrollen an einem Pkw. Nachfüllmengen, Ersatzteile und Räderwechsel sind separat.' }],
  },
  {
    id: 'fahrwerk',
    title: 'Fahrwerk',
    summary: 'Poltert es auf Kopfsteinpflaster oder schwingt das Fahrzeug nach? Wir suchen nach Spiel in der Radaufhängung und prüfen die Stoßdämpfer.',
    scope: ['Querlenker, Gelenke und Buchsen prüfen', 'Stoßdämpfer auf Schäden und Ölverlust kontrollieren', 'Koppelstangen und Stabilisatorlager prüfen', 'Defekte Teile nach Rücksprache wechseln'],
    jobs: [{ name: 'Fahrwerk prüfen', price: 39, detail: 'Sicht- und Spielprüfung der Radaufhängung an Vorder- und Hinterachse. Ohne Achsvermessung und Ersatzteile.' }],
  },
  {
    id: 'federn',
    title: 'Fahrwerksfedern',
    summary: 'Steht eine Seite des Autos tiefer als die andere? Eine gebrochene Feder ist oft erst auf der Hebebühne zu erkennen.',
    scope: ['Federn und Federsitze auf Bruch und Korrosion prüfen', 'Zustand der gegenüberliegenden Feder beurteilen', 'Wechsel an der betroffenen Achse mit Ihnen abstimmen'],
    jobs: [{ name: 'Federn hinten wechseln', unit: 'beide Federn inkl. Einbau', price: 249, detail: 'Beispiel für einen Kleinwagen mit getrennt montierten Federn und Dämpfern. Zwei Hinterachsfedern inklusive Einbau, ohne Achsvermessung.' }],
  },
  {
    id: 'achsvermessung',
    title: 'Achsvermessung',
    summary: 'Steht das Lenkrad bei Geradeausfahrt schief oder nutzen sich die Reifen einseitig ab? Wir vergleichen die Stellung der Räder mit den Sollwerten Ihres Fahrzeugs.',
    scope: ['Reifen und Fahrwerk vor der Messung prüfen', 'Achsgeometrie messen und Abweichungen erklären', 'Spur bei Bedarf und nach Rücksprache einstellen'],
    jobs: [{ name: 'Achsen vermessen', price: 69, detail: 'Messung an Vorder- und Hinterachse eines Pkw. Einstellarbeiten und Reparaturen sind separat.' }],
  },
  {
    id: 'lenkung',
    title: 'Lenkung',
    summary: 'Hat das Lenkrad Spiel oder geht es beim Einparken ungewöhnlich schwer? Wir prüfen die mechanischen Teile und die Lenkunterstützung.',
    scope: ['Spurstangen, Spurstangenköpfe und Gelenke prüfen', 'Lenkgetriebe und Manschetten auf Schäden kontrollieren', 'Bei hydraulischer Servolenkung den Flüssigkeitsstand prüfen'],
    jobs: [{ name: 'Lenkung prüfen', price: 35, detail: 'Mechanische Prüfung der Lenkung an einem Pkw. Spur einstellen, Ersatzteile und Reparaturen sind separat.' }],
  },
  {
    id: 'motor',
    title: 'Motorreparatur',
    summary: 'Der Motor läuft unruhig, verliert Öl oder braucht plötzlich mehr Kühlmittel? Beschreiben Sie uns, wann das Problem auftritt. Das hilft bei der Fehlersuche.',
    scope: ['Fehlerspeicher und Messwerte auswerten', 'Motor auf Öl- und Kühlmittelverlust untersuchen', 'Zündanlage prüfen und bei Bedarf Zündkerzen wechseln', 'Je nach Befund Steuerkette oder Zylinderkopfdichtung erneuern'],
    jobs: [{ name: 'Motorreparatur', price: null, detail: 'Nach der Diagnose besprechen wir mit Ihnen, welche Teile und wie viel Arbeitszeit die Reparatur erfordert.' }],
  },
  {
    id: 'getriebe',
    title: 'Getriebe',
    summary: 'Ein Gang lässt sich schwer einlegen oder das Getriebe macht Geräusche? Wir prüfen, woher die Schaltprobleme kommen.',
    scope: ['Schaltfunktion prüfen und nach Ölverlust suchen', 'Getriebeöl bei Automatikgetrieben nach Herstellervorgabe wechseln', 'Bei größeren Schäden einen Austausch mit Ihnen besprechen'],
    jobs: [
      { name: 'Getriebe prüfen', price: 39, detail: 'Schaltfunktion, Geräusche und Dichtheit an einem Pkw prüfen. Ölwechsel und Reparatur sind separat.' },
      { id: 'oel', name: 'Automatikgetriebeöl wechseln', price: null, detail: 'Bauart, Ölmenge und Filter unterscheiden sich je nach Getriebe. Bitte nennen Sie uns Modell, Motor und Getriebeart.' },
    ],
  },
  {
    id: 'kupplung',
    title: 'Kupplung',
    summary: 'Steigt die Drehzahl beim Beschleunigen, ohne dass der Wagen schneller wird? Wir prüfen, ob die Kupplung rutscht oder die Betätigung klemmt.',
    scope: ['Kupplungsbetätigung und Ausrückmechanik prüfen', 'Beim Wechsel Kupplungsscheibe, Druckplatte und Ausrücklager erneuern', 'Falls vorhanden, das Zweimassenschwungrad mitprüfen'],
    jobs: [{ name: 'Kupplung wechseln', price: null, detail: 'Der Aufwand hängt vom Antrieb und vom Zugang zum Getriebe ab. Ein neues Zweimassenschwungrad kalkulieren wir bei Bedarf separat.' }],
  },
  {
    id: 'zahnriemen',
    title: 'Zahnriemen',
    summary: 'Wann der Zahnriemen fällig ist, hängt von Motor, Alter und Laufleistung ab. Wir gleichen diese Angaben mit dem Wartungsplan ab.',
    scope: ['Wechselintervall prüfen', 'Zahnriemen und die vorgesehenen Spann- und Umlenkrollen wechseln', 'Klären, ob es sinnvoll ist, die Wasserpumpe gleich mitzuwechseln'],
    jobs: [{ name: 'Zahnriemen wechseln', price: null, detail: 'Für ein Angebot brauchen wir die genaue Motorvariante und den Kilometerstand. Wir weisen aus, welche Rollen und ob eine Wasserpumpe enthalten sind.' }],
  },
  {
    id: 'wasserpumpe',
    title: 'Wasserpumpe',
    summary: 'Sinkt der Kühlmittelstand, prüfen wir, ob die Wasserpumpe undicht ist oder an einer anderen Stelle Kühlmittel austritt.',
    scope: ['Wasserpumpe und Anschlüsse auf Undichtigkeiten prüfen', 'Defekte Pumpe ersetzen und passendes Kühlmittel auffüllen', 'Kühlsystem entlüften und auf Dichtheit prüfen'],
    jobs: [{ name: 'Wasserpumpe wechseln', price: null, detail: 'Der Einbau hängt davon ab, wie die Pumpe angetrieben wird und ob wir dafür den Zahnriemen abnehmen müssen.' }],
  },
  {
    id: 'auspuff',
    title: 'Auspuff',
    summary: 'Der Auspuff klappert oder ist lauter als sonst? Auf der Hebebühne sehen wir, ob eine Halterung lose oder ein Rohr undicht ist.',
    scope: ['Rohre und Schalldämpfer auf Schäden prüfen', 'Halter, Gummilager und Schellen kontrollieren', 'Undichte Stellen reparieren oder beschädigte Teile ersetzen', 'Bei Bedarf den Katalysator prüfen'],
    jobs: [{ name: 'Auspuff prüfen', price: 25, detail: 'Sichtprüfung der Abgasanlage und der Aufhängung an einem Pkw. Ohne Reparatur und Ersatzteile.' }],
  },
  {
    id: 'scheibenwechsel',
    title: 'Autoglas',
    summary: 'Bei einem Steinschlag entscheiden Lage, Größe und Tiefe des Schadens, ob sich die Frontscheibe reparieren lässt oder ein Austausch nötig ist.',
    scope: ['Schaden begutachten und Reparaturmöglichkeit prüfen', 'Geeignete Steinschläge in der Frontscheibe reparieren', 'Beschädigte Front-, Seiten- oder Heckscheibe bei Bedarf ersetzen', 'Eine vorgeschriebene Kalibrierung der Frontkamera vorab mit Ihnen abstimmen'],
    jobs: [
      { name: 'Steinschlag reparieren', price: 99, detail: 'Ein reparabler Steinschlag in der Frontscheibe außerhalb des Fahrersichtfelds. Wir prüfen die Stelle vorab.' },
      { id: 'tausch', name: 'Scheibe tauschen', price: null, detail: 'Scheibentyp, Heizung, Sensoren und Kameras bestimmen den Aufwand. Bitte nennen Sie uns das Fahrzeug und die betroffene Scheibe.' },
    ],
  },
  {
    id: 'smart-repair',
    title: 'Smart Repair',
    summary: 'Eine kleine Delle in der Tür oder ein oberflächlicher Kratzer? Wir schauen uns die Stelle an und prüfen, ob sich der Schaden punktuell beheben lässt.',
    scope: ['Größe, Tiefe und Lage der betroffenen Stelle prüfen', 'Mit Ihnen besprechen, welche lokale Ausbesserung möglich ist', 'Kleine Schäden nach Absprache ausbessern'],
    jobs: [{ name: 'Kleine Delle entfernen', price: 89, detail: 'Eine gut zugängliche kleine Delle bei intaktem Lack. Ob sich die Stelle dafür eignet, sehen wir bei der Besichtigung.' }],
  },
  {
    id: 'abschleppen',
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
