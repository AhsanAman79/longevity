# L8ngevity — Website (One-Pager)

Moderne, flüssige Single-Page-Website für die **L8ngevity Klinik & VIP Members Club**, Frankfurt. Marke stilisiert **„L8ngevity"** (das „o" ist ein goldenes **8** aus Unendlichzeichen + DNA-Strang). Claim: **„Entspannt verjüngen."** Statisches HTML/CSS/JS, keine Build-Tools.

## Stil & Technik
- **Fonts:** Hanken Grotesk (Headlines/Body) + IBM Plex Mono (Labels/Eyebrows/Daten) + Syne (Menü/Buttons) — via Google Fonts.
- **Palette:** warm-neutral (Porcelain/Sand/Oak) + Signature Gold (`#B08A46`), Charcoal Ink Text.
- **Effekte:** Lenis Smooth-Scroll, IntersectionObserver-Reveals, Glas-Nav & Glas-Cards, Grain + Gold-Sheen im Hero, Mono-Ticker, expandierende Hover-Galerie, Hairline-Grids, eckige/Pill-Buttons, **dezente Logo_8-Wasserzeichen** im Hintergrund (responsive).
- **Barrierefreiheit:** `prefers-reduced-motion` respektiert; mobiles Menü komplett hinter Burger.

## Assets (`assets/`)
- `wordmark-longevity.png` — Wortmarke „L8ngevity" (schwarz + goldenes 8) → Nav + Über-uns-Lockup
- `wordmark-longevity-light.png` — helle Wortmarke (Porcelain-Schrift, goldenes 8) → Footer (dunkler Grund)
- `logo8.png` — goldenes 8 (Unendlich + DNA) → **Favicon** + dezente Hintergrund-Wasserzeichen
- Bilder sonst: CSS-Gradient-Platzhalter (Galerie/Hero) — echte Fotos später ergänzen.

## Dateien
| Datei | Inhalt |
|-------|--------|
| `index.html` | One-Pager: Hero · Status quo · **Ein Termin ersetzt ein halbes Jahr (Kern-USP)** · Prinzipien · Der Ort · Epigenetik · **Die 8 / L8-Wissenschaft** · Gemeinsame Auswertung · Über uns · Mitgliedschaft · Leistungen · Preise · Kreis · FAQ · Bewerbung · Footer |
| `styles.css` | Design-System (inkl. `.wm8`-Wasserzeichen) |
| `script.js` | Smooth-Scroll, Reveals, mobiles Menü, Count-up |

## Lokale Vorschau
```
cd website_longevity
py -m http.server 5100
# http://localhost:5100
```

## Deployment
Gepusht nach `github.com/AhsanAman79/longevity-praxis-konzept` (privat), Branch `main`.

## Vor Livegang
- **Markenklärung Longevity / L8ngevity** (DPMA/EUIPO, Klassen 44/5/3/35/41) + Domain sichern.
- **Recht:** Impressum/Datenschutz sind Platzhalter; Bewerbungsformular ist Demo-Frontend → DSGVO-konform anbinden. Keine Heilversprechen (HWG). „Klinik"-Bezeichnung werberechtlich prüfen. inMediq/Cardiovascular-Twin-Transparenzhinweis beibehalten.
- **Bilder:** professionelle Fotos ergänzen (warm, hell, keine Personen/kein Rotstich).
