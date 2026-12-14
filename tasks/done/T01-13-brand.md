---
id: T01-13
nazev: Barvy a písmo REMAX (brand.css, převzato z RSH)
soubory:
  - src/styles/brand.css
akceptace: npx vitest run tests/davka-01/styly.test.mjs -t "brand.css"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Stejné barvy a písmo Montserrat jako realitnisuperhrdina.cz; písmo se bere ze složky data/brand.

Vytvoř nový soubor `src/styles/brand.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Brand REMAX 2026 (převzato z realitnisuperhrdina, schváleno tam 2026-10-28): jediné místo pro barvy a písmo webu.
   Písmo Montserrat (licence SIL OFL, viz data/brand/fonts/Montserrat-OFL.txt) hostujeme u nás, žádné Google Fonts. */
@font-face {
  font-family: 'Montserrat';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url('../../data/brand/fonts/montserrat-latin-ext-wght-normal.woff2') format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF,
    U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
}

@font-face {
  font-family: 'Montserrat';
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url('../../data/brand/fonts/montserrat-latin-wght-normal.woff2') format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329,
    U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}

:root {
  --paper: #f7f5ee; /* Cream */
  --ink: #0c2749; /* Bridge Blue: text, nadpisy, hover tlačítek */
  --muted: #475a72; /* Bridge Blue v 75 % na Cream */
  --line: #cdd0d0; /* Bridge Blue v 18 % na Cream */
  --action: #0043ff; /* Primary Blue: tlačítka, focus */
  --action-ink: #ffffff;
  --focus: #0043ff;
  --notice: #deebef; /* Sky Blue #A3D4F2 v 30 % na Cream */
  --accent-red: #aa1120; /* Bridge Red: jen tenký akcent a text, ne tlačítka */
  --font-body: 'Montserrat', Arial, sans-serif;
  color-scheme: light;
}
```

## Výsledek runneru

- čas: 2026-12-14 20:49:06
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T01-13
- základ: main
- commit: 429ab8a192f56c62dac16a1da873fa7ebaed2b3c
- změněné soubory: src/styles/brand.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
