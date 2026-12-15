---
id: T03-18
nazev: Vzhled formuláře (src/styles/poptavka.css, nový)
soubory:
  - src/styles/poptavka.css
akceptace: npx vitest run tests/davka-03/styly.test.mjs -t "poptavka.css"
zavisi_na: T03-17
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Formulář ve dvou sloupcích, zprávy po odeslání, v REMAX West červené tlačítko.

Vytvoř nový soubor `src/styles/poptavka.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Poptávkový formulář v detailu nabídky (obě varianty vzhledu). Barvy jen z proměnných v brand.css a remax.css. */
.poptavka {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 0.75rem 1rem;
  margin: 0 0 1rem;
}

.poptavka-pole {
  display: grid;
  gap: 0.25rem;
  margin: 0;
}

.poptavka-pole--zprava,
.poptavka-souhlas,
.poptavka-odeslat {
  grid-column: 1 / -1;
}

.poptavka-pole label {
  font-size: 0.875rem;
  font-weight: 600;
}

.poptavka-nepovinne {
  color: var(--muted);
  font-weight: 400;
}

.poptavka input,
.poptavka textarea {
  width: 100%;
  min-height: 2.75rem;
  padding: 0.5rem 0.625rem;
  border: 1px solid var(--muted);
  border-radius: 0.375rem;
  background: #ffffff;
  color: var(--ink);
  font: inherit;
  font-size: 1rem;
}

.poptavka textarea {
  min-height: 6.5rem;
  resize: vertical;
}

.detail-zajem .poptavka-souhlas {
  margin: 0;
  color: var(--muted);
  font-size: 0.875rem;
}

.detail-zajem .poptavka-odeslat {
  margin: 0;
}

/* Past na roboty: lidem skrytá, čtečkám obrazovky také (aria-hidden), roboti ji vyplní. */
.poptavka-past {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.poptavka-zprava {
  padding: 0.75rem 1rem;
  border-radius: 0.375rem;
  background: #ffffff;
  font-weight: 600;
}

.poptavka-zprava--ok {
  border-left: 4px solid var(--action);
}

.poptavka-zprava--chyba {
  border-left: 4px solid var(--accent-red);
  color: var(--accent-red);
}

.poptavka-alternativa {
  font-size: 0.9375rem;
}

/* Varianta REMAX West: tlačítko a rámeček v barvách remax-west.cz. */
.rw .detail-zajem .tlacitko {
  border-radius: 0;
  background: var(--rw-secondary);
  text-transform: uppercase;
}

.rw .detail-zajem .tlacitko:hover,
.rw .detail-zajem .tlacitko:focus-visible {
  background: var(--rw-secondary-hover);
}
```

## Výsledek runneru

- čas: 2026-12-15 20:09:21
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T03-18
- základ: task/T03-17
- commit: dc3bf2bec790e96c78e4798aca7314ffe4f30d37
- změněné soubory: src/styles/poptavka.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
