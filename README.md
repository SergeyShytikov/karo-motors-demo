# KaRo Motors

[Demo öffnen](https://sergeyshytikov.github.io/karo-motors-demo/)

Deutschsprachiger Website-Entwurf für eine Kfz-Werkstatt in Hennigsdorf. Die Demo enthält die Startseite, den Katalog „Services & Preise“ mit eigenen Seiten für die einzelnen Leistungen, Kontakt und Anfahrt sowie Impressum und Datenschutz. Der Rückrufwunsch öffnet einen E-Mail-Entwurf. Anrufe und versendete E-Mails gehen an die Werkstatt.

## Lokal öffnen

Mit Node.js 24 und npm:

```sh
npm ci
npm run build
```

Danach lässt sich `dist/index.html` direkt im Browser öffnen. `npm run dev` startet den Entwicklungsserver.

## Veröffentlichung

Ein Push auf den Branch `demo` baut die Website mit GitHub Actions und veröffentlicht den Inhalt von `dist/` auf GitHub Pages. Preise und Kontaktdaten stehen in [workshop.ts](src/data/workshop.ts).

## Servicekatalog

Alle Beträge sind unverbindliche Musterpreise für die Demo. „Ab“ bezeichnet den Einstiegspreis für die angegebene Arbeit. Eine Diagnose und die anschließende Reparatur sind getrennte Leistungen. Vor dem Einsatz als Werkstattpreisliste müssen die Beträge und der jeweilige Leistungsumfang bestätigt werden. In `services` stehen die sechs hervorgehobenen Services zuerst. Jede Leistung hat mindestens einen Eintrag in `jobs`. Der erste Eintrag liefert das Preisbeispiel für die Übersicht. Ein Preis von `null` bedeutet „Auf Anfrage“.

Die URL einer Leistung folgt dem Muster `/leistungen/<id>/`. Die Links zum Rückruf übernehmen die gewählte Arbeit über `?leistung=`. Beim Hinzufügen einer Leistung braucht ihre ID ein passendes Piktogramm in `ServiceIcon.astro`.

## Fotos

Die Fotos illustrieren die Demo. Die Startseite zeigt oben zwei Autos auf Hebebühnen und weiter unten ein Notebook im Fahrzeuginnenraum. „Services & Preise“ zeigt ein Auto mit geöffneter Motorhaube zwischen Werkstattgeräten, „Kontakt & Anfahrt“ einen Schlagschrauber an der Radmutter. Alle Motive sind verkleinert und werden als WebP von derselben Website geladen.

- Fahrzeuge auf Hebebühnen: [Jae Park auf Pexels](https://www.pexels.com/photo/cars-in-car-repair-shop-4756887/).
- Notebook im Fahrzeug: [ThisIsEngineering auf Pexels](https://www.pexels.com/photo/engineer-testing-sound-system-3862610/).
- Auto in der Werkstatt: [serjan midili auf Unsplash](https://unsplash.com/photos/a-red-car-is-in-a-garage-for-repairs-7tqN3HvUswQ).
- Schlagschrauber am Rad: [Tekton auf Unsplash](https://unsplash.com/photos/black-and-silver-car-wheel-O_ufcLVTAYw).

Für die Pexels-Bilder gilt die [Pexels-Lizenz](https://www.pexels.com/license/), für die Unsplash-Bilder die [Unsplash-Lizenz](https://unsplash.com/license).

## Logo

Das Logo in Kopf- und Fußzeile ist das eigene Logo der Werkstatt, die [PNG-Datei](https://karo-motors.com/wp-content/uploads/2023/07/LOGO-png.png) stammt von ihrer früheren Website.

## Schriften und Icons

Barlow und Barlow Semi Condensed liegen als WOFF2 in `public/fonts/` und stehen unter der [SIL Open Font License](public/fonts/OFL-Barlow.txt). Die zweifarbigen Piktogramme in [ServiceIcon.astro](src/components/ServiceIcon.astro) sind eigene Entwürfe. Die übrigen Linien-Icons stammen von [Lucide](https://lucide.dev/) (ISC-Lizenz). Das WhatsApp-Symbol und das Instagram-Symbol stammen aus [Bootstrap Icons 1.13.1](https://github.com/twbs/icons/tree/v1.13.1/icons) (`whatsapp.svg`, `instagram.svg`). Die MIT-Lizenz steht in beiden SVG-Dateien. Farben und Schriftregeln stehen in [DESIGN.md](DESIGN.md).

Das [Google-Maps-Symbol](https://www.gstatic.com/images/branding/product/2x/maps_48dp.png) neben „Route planen“ und bei den Bewertungen wird lokal aus `public/media/google-maps.png` geladen. Bewertungsdurchschnitt, Anzahl und Stand liegen lokal in [workshop.ts](src/data/workshop.ts). Erst ein Klick öffnet Google Maps oder Instagram.

## Marken vor dem Footer

Das [GTÜ-Logo](https://www.gtue.de/fm/871/gtue-logo_rot-grau.png) kennzeichnet die HU/AU vor Ort. Das [Castrol-Service-Logo](https://karo-motors.com/wp-content/uploads/2023/08/castrol.webp) stammt aus dem Bereich „Unsere Partner“ auf der [Website der Werkstatt](https://karo-motors.com/).

Die Markenleiste auf Startseite, Leistungs- und Kontaktseite verlinkt die zugehörigen Leistungen. Die Logos stammen von [MANN-FILTER](https://www.mann-filter.com/de-de.html) und [Bosch Mobility Aftermarket](https://www.boschaftermarket.com/de/de/).
