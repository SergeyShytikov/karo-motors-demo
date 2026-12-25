# KaRo Motors

[Demo öffnen](https://sergeyshytikov.github.io/karo-motors-demo/)

Deutschsprachiger Website-Entwurf für eine Kfz-Werkstatt in Hennigsdorf. Die Demo enthält die Startseite, den Katalog „Leistungen & Preise“ mit eigenen Seiten für die einzelnen Leistungen, Kontakt und Anfahrt sowie Impressum und Datenschutz. Der Rückrufwunsch öffnet einen E-Mail-Entwurf. Anrufe und versendete E-Mails gehen an die Werkstatt.

## Lokal öffnen

Mit Node.js 24 und npm:

```sh
npm ci
npm run build
npm run check
```

Danach lässt sich `dist/index.html` direkt im Browser öffnen. `npm run dev` startet den Entwicklungsserver.

`npm run check` prüft die zuletzt gebaute Version in `dist/`. Das Skript prüft auf allen 28 Seiten die Texte, Leerzeichen, lokalen Links, eingebundenen Ressourcen und Robots-Metadaten. Es kontrolliert auch die Partnerlogos, ausgewählte Angaben in Impressum und Datenschutz sowie die Zuordnung der 33 Rückruflinks zu den Arbeiten. Bei einem Fehler endet die Prüfung mit Exit-Code 1.

Für GitHub Pages verwendet die Website Verzeichnis-URLs. So lässt sich diese Variante lokal prüfen:

```sh
DEMO_HOST=github-pages npm run build && npm run check
```

## Veröffentlichung

Ein Push auf den Branch `demo` baut die Website mit GitHub Actions und veröffentlicht den Inhalt von `dist/` auf GitHub Pages. Preise und Kontaktdaten stehen in [workshop.ts](src/data/workshop.ts).

## Servicekatalog

„Ab“ bezeichnet den Einstiegspreis für die angegebene Arbeit. Eine Diagnose und die anschließende Reparatur sind getrennte Leistungen. Vor dem Einsatz als Werkstattpreisliste müssen die Beträge und der jeweilige Leistungsumfang bestätigt werden. In `services` stehen die sechs hervorgehobenen Leistungen zuerst. Jede Leistung hat mindestens einen Eintrag in `jobs`. Der erste Eintrag liefert den Einstiegspreis für die Übersicht. Ein Preis von `null` bedeutet „Auf Anfrage“.

Die URL einer Leistung folgt dem Muster `/leistungen/<id>/`. Die Links zum Rückruf übernehmen die gewählte Arbeit über `?leistung=`. Beim Hinzufügen einer Leistung braucht ihre ID ein passendes Piktogramm in `ServiceIcon.astro`.

## Fotos

Die Fotos illustrieren die Demo. Die Startseite zeigt oben zwei Autos auf Hebebühnen und weiter unten ein Notebook im Fahrzeuginnenraum. „Leistungen & Preise“ zeigt ein Auto mit geöffneter Motorhaube zwischen Werkstattgeräten, „Kontakt & Anfahrt“ einen Schlagschrauber an der Radmutter. Alle Motive sind verkleinert und werden als WebP von derselben Website geladen.

- Fahrzeuge auf Hebebühnen: [Jae Park auf Pexels](https://www.pexels.com/photo/cars-in-car-repair-shop-4756887/).
- Notebook im Fahrzeug: [ThisIsEngineering auf Pexels](https://www.pexels.com/photo/engineer-testing-sound-system-3862610/).
- Auto in der Werkstatt: [serjan midili auf Unsplash](https://unsplash.com/photos/a-red-car-is-in-a-garage-for-repairs-7tqN3HvUswQ).
- Schlagschrauber am Rad: [Tekton auf Unsplash](https://unsplash.com/photos/black-and-silver-car-wheel-O_ufcLVTAYw).

Für die Pexels-Bilder gilt die [Pexels-Lizenz](https://www.pexels.com/license/), für die Unsplash-Bilder die [Unsplash-Lizenz](https://unsplash.com/license).

## Logo

Das Logo in Kopf- und Fußzeile ist das eigene Logo der Werkstatt, die [PNG-Datei](https://karo-motors.com/wp-content/uploads/2023/07/LOGO-png.png) stammt von ihrer früheren Website.

## Schriften und Icons

Barlow und Barlow Semi Condensed liegen als WOFF2 in `public/fonts/` und stehen unter der [SIL Open Font License](public/fonts/OFL-Barlow.txt). Die zweifarbigen Piktogramme in [ServiceIcon.astro](src/components/ServiceIcon.astro) sind eigene Entwürfe. Die übrigen Linien-Icons stammen von [Lucide](https://lucide.dev/) (ISC-Lizenz). Das WhatsApp-Symbol und das Instagram-Symbol stammen aus [Bootstrap Icons 1.13.1](https://github.com/twbs/icons/tree/v1.13.1/icons) (`whatsapp.svg`, `instagram.svg`). Die MIT-Lizenz steht in beiden SVG-Dateien. Farben und Schriftregeln stehen in [DESIGN.md](DESIGN.md).

Das [Google-Maps-Symbol](https://www.gstatic.com/images/branding/product/2x/maps_48dp.png) neben „Route planen“ und bei den Bewertungen wird lokal aus `public/media/google-maps.png` geladen. Bewertungsdurchschnitt und Anzahl liegen lokal in [workshop.ts](src/data/workshop.ts). Erst ein Klick öffnet Google Maps oder Instagram.

## Partner vor dem Footer

Auf der Startseite, im Katalog und auf der Kontaktseite stehen unter „Unsere Partner“ drei lokal gespeicherte Logos.

- Das [Logo](https://karo-motors.com/wp-content/uploads/2023/11/logo1-1.webp) stammt von der früheren Website der Werkstatt und führt zur Prüfstelle [Ingenieurbüro Kungel](https://www.ibkungel.de/).
- Das [Zeichen „GTÜ-Prüfstützpunkt“](https://www.kurth-autokrane.de/wp-content/uploads/2020/08/gtue-logo-plakette_pruefstuetzpunkt_RGB.png) wurde am 25.12.2026 von einer fremden Website heruntergeladen, auf 720 px Breite verkleinert und führt zur HU/AU vor Ort.
- Das [Logo von Castrol Service](https://karo-motors.com/wp-content/uploads/2023/08/castrol.webp) stammt von der früheren Website der Werkstatt und führt zum Ölwechsel.
