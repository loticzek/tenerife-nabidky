---
id: T03-17
nazev: Vzhled mapy (src/styles/mapa.css, nový)
soubory:
  - src/styles/mapa.css
akceptace: npx vitest run tests/davka-03/styly.test.mjs -t "mapa.css"
zavisi_na: T03-16
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Rozbalovací mapa ve výpisu, mapa v detailu, body v barvě značky (v REMAX West jejich červená).

Vytvoř nový soubor `src/styles/mapa.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Mapa nabídek (výpis i detail, obě varianty vzhledu). Vzhled samotné mapy je z data/leaflet/leaflet.css. */
.mapa-obal {
  margin: 0 0 1.5rem;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  background: #ffffff;
}

.mapa-obal summary {
  min-height: 2.75rem;
  padding: 0.625rem 1rem;
  font-weight: 650;
  cursor: pointer;
}

.mapa-obal[open] summary {
  border-bottom: 1px solid var(--line);
}

.mapa {
  height: clamp(18rem, 55vh, 32rem);
  background: var(--notice);
}

.mapa--detail {
  height: clamp(16rem, 40vh, 24rem);
  max-width: 46rem;
  border-radius: 0.5rem;
}

.detail-mapa {
  margin: 0 0 2rem;
}

.mapa-poznamka {
  margin: 0;
  padding: 0.5rem 1rem;
  color: var(--muted);
  font-size: 0.875rem;
}

.detail-mapa .mapa-poznamka {
  padding: 0.5rem 0 0;
}

/* Body nabídek: kruhy v barvě značky (CSS přebije barvy, které Leaflet nastaví atributy). */
.mapa-bod {
  fill: var(--accent-red);
  stroke: #ffffff;
}

.rw .mapa-bod {
  fill: var(--rw-secondary);
}

.mapa-bublina p {
  display: grid;
  gap: 0.125rem;
  margin: 0 0 0.5rem;
  font-family: var(--font-body);
  font-size: 0.875rem;
}

.mapa-bublina p:last-child {
  margin: 0;
}

.mapa-bublina a {
  color: var(--ink);
  font-weight: 650;
}

.mapa-bublina span {
  color: var(--muted);
}

/* Varianta REMAX West: rozbalovací mapa ve stylu jejich výpisu (hranaté rohy, modrá). */
.rw .mapa-obal {
  border-radius: 0;
  border-color: var(--rw-obrys);
}

.rw .mapa-obal summary {
  color: var(--rw-primary);
  text-transform: uppercase;
}
```

## Výsledek runneru

- čas: 2026-12-15 20:08:57
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T03-17
- základ: task/T03-16
- commit: 0bee55a0e04b9040309ab3a4d51ad70ee75408b1
- změněné soubory: src/styles/mapa.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
