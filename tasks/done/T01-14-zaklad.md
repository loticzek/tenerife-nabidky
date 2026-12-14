---
id: T01-14
nazev: Základní styly stránky (zaklad.css, nový)
soubory:
  - src/styles/zaklad.css
akceptace: npx vitest run tests/davka-01/styly.test.mjs -t "zaklad.css"
edit_format: whole
max_pokusu: 2
zavisi_na: T01-13
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Základ vzhledu: písmo, šířka obsahu, odkaz „Přeskočit na obsah“ a modré tlačítko.

Vytvoř nový soubor `src/styles/zaklad.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Základ stránky: písmo, odkazy, obal obsahu, tlačítko. Barvy jen z proměnných v brand.css. */
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}

img {
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-underline-offset: 0.2em;
}

a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}

.wrap {
  width: 100%;
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.skip-link {
  position: absolute;
  left: 1rem;
  top: -3rem;
  z-index: 30;
  padding: 0.5rem 0.75rem;
  background: var(--ink);
  color: var(--paper);
  text-decoration: none;
}

.skip-link:focus {
  top: 1rem;
}

.tlacitko {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.625rem 1.25rem;
  border: 0;
  border-radius: 0.375rem;
  background: var(--action);
  color: var(--action-ink);
  font: inherit;
  font-weight: 650;
  text-decoration: none;
  cursor: pointer;
}

.tlacitko:hover {
  background: var(--ink);
}

main {
  display: block;
  min-height: 60vh;
}
```

## Výsledek runneru

- čas: 2026-12-14 20:49:26
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.3
- větev: task/T01-14
- základ: task/T01-13
- commit: 2783f5b146e562726c97c04c2a7177b17fce7b3d
- změněné soubory: src/styles/zaklad.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
