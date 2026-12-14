---
id: T01-15
nazev: Vzhled výpisu a detailu nabídek (nabidky.css, nový)
soubory:
  - src/styles/nabidky.css
akceptace: npx vitest run tests/davka-01/styly.test.mjs -t "nabidky.css"
edit_format: whole
max_pokusu: 2
zavisi_na: T01-14
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Vzhled filtrů, mřížky karet (3 vedle sebe na počítači, 1 na mobilu), stránkování, galerie a detailu.

Vytvoř nový soubor `src/styles/nabidky.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Výpis a detail nabídek. HTML generuje PHP (public/lib/render-*.php), proto jsou styly globální. */
.uvod {
  padding: clamp(2rem, 6vw, 3.5rem) 0 1.5rem;
}

.uvod-nadtitulek {
  margin: 0 0 0.5rem;
  color: var(--accent-red);
  font-size: 0.9375rem;
  font-weight: 600;
}

.uvod h1 {
  margin: 0 0 0.75rem;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.uvod-perex {
  max-width: 44rem;
  margin: 0;
  color: var(--muted);
}

.vypis {
  padding-bottom: 3rem;
}

/* Filtry */
.filtry {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  gap: 0.875rem 1rem;
  align-items: end;
  margin: 0 0 1.5rem;
  padding: 1.25rem;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  background: #ffffff;
}

.filtry-pole {
  display: grid;
  gap: 0.25rem;
}

.filtry-pole label {
  font-size: 0.875rem;
  font-weight: 600;
}

.filtry select,
.filtry input[type='number'] {
  width: 100%;
  min-height: 2.75rem;
  padding: 0.5rem 0.625rem;
  border: 1px solid var(--muted);
  border-radius: 0.375rem;
  background: #ffffff;
  color: var(--ink);
  font: inherit;
  font-size: 0.9375rem;
}

.filtry-zaskrtavaci {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.75rem;
}

.filtry-zaskrtavaci input {
  width: 1.25rem;
  height: 1.25rem;
  margin: 0;
}

.filtry-akce {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
}

.filtry-zrusit {
  font-size: 0.9375rem;
}

.vypis-pocet {
  margin: 0 0 1rem;
  color: var(--muted);
  font-weight: 600;
}

.vypis-zprava {
  padding: 1.5rem;
  border-radius: 0.5rem;
  background: var(--notice);
}

/* Karty */
.vypis-mrizka {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
  gap: 1.5rem;
}

.karta {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  background: #ffffff;
}

.karta-odkaz {
  display: flex;
  flex-direction: column;
  height: 100%;
  text-decoration: none;
}

.karta-odkaz:hover .karta-titulek {
  text-decoration: underline;
}

.karta-foto {
  position: relative;
  overflow: hidden;
  aspect-ratio: 3 / 2;
  background: var(--line);
}

.karta-foto img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.karta-stitek {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.25rem 0.625rem;
  border-radius: 0.25rem;
  background: var(--ink);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.karta--prodano .karta-foto img {
  filter: grayscale(0.6);
}

.karta-telo {
  display: grid;
  gap: 0.375rem;
  padding: 1rem 1.125rem 1.25rem;
}

.karta-cena {
  margin: 0;
  color: var(--action);
  font-size: 1.25rem;
  font-weight: 700;
}

.karta-titulek {
  margin: 0;
  font-size: 1rem;
  line-height: 1.35;
}

.karta-misto,
.karta-parametry {
  margin: 0;
  color: var(--muted);
  font-size: 0.9375rem;
}

/* Stránkování */
.strankovani ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.375rem;
  margin: 2rem 0 0;
  padding: 0;
  list-style: none;
}

.strankovani a,
.strankovani span {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0 0.75rem;
  border: 1px solid var(--line);
  border-radius: 0.375rem;
  background: #ffffff;
  text-decoration: none;
}

.strankovani span[aria-current] {
  border-color: var(--ink);
  background: var(--ink);
  color: #ffffff;
  font-weight: 700;
}

/* Detail */
.detail-obal {
  padding: 1.5rem 1.25rem 3rem;
}

.detail-zpet {
  margin: 0 0 1rem;
}

.detail-hlavicka h1 {
  margin: 0 0 0.5rem;
  font-size: clamp(1.625rem, 4vw, 2.5rem);
  line-height: 1.15;
}

.detail-stav {
  display: inline-block;
  margin: 0 0 0.75rem;
  padding: 0.25rem 0.625rem;
  border-radius: 0.25rem;
  background: var(--ink);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.detail--na-prodej .detail-stav {
  background: var(--action);
}

.detail-misto,
.detail-parametry {
  margin: 0 0 0.5rem;
  color: var(--muted);
}

.detail-cena {
  margin: 0 0 0.25rem;
  color: var(--action);
  font-size: 1.75rem;
  font-weight: 700;
}

.galerie {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: 0.5rem;
  margin: 1.5rem 0 1rem;
}

.galerie-dalsi {
  margin: 0 0 2rem;
}

.galerie-dalsi summary {
  min-height: 2.75rem;
  padding: 0.625rem 0;
  font-weight: 650;
  cursor: pointer;
}

.galerie-dalsi .galerie {
  margin-top: 0.5rem;
}

.galerie-foto {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 3 / 2;
  border-radius: 0.375rem;
  background: var(--line);
}

.galerie-foto--hlavni {
  grid-column: 1 / -1;
  aspect-ratio: 16 / 9;
}

.galerie-foto img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-popis,
.detail-vybaveni {
  max-width: 46rem;
  margin: 0 0 2rem;
}

.detail-popis h2,
.detail-vybaveni h2,
.detail-zajem h2 {
  margin: 0 0 0.75rem;
  font-size: 1.375rem;
}

.detail-vybaveni ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.detail-vybaveni li {
  padding: 0.375rem 0.75rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #ffffff;
  font-size: 0.9375rem;
}

.detail-zajem {
  max-width: 46rem;
  margin: 0 0 1.5rem;
  padding: 1.5rem;
  border-left: 4px solid var(--accent-red);
  border-radius: 0.5rem;
  background: var(--notice);
}

.detail-zajem p {
  margin: 0 0 1rem;
}

.detail-zajem p:last-child {
  margin: 0;
}

.detail-cislo {
  color: var(--muted);
  font-size: 0.875rem;
}

.detail-nenalezeno {
  max-width: 40rem;
  padding: 2rem 0;
}
```

## Výsledek runneru

- čas: 2026-12-14 20:50:13
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.8
- větev: task/T01-15
- základ: task/T01-14
- commit: 6832c41c8f0013d64f1e5b2acaca26a2f3b464a8
- změněné soubory: src/styles/nabidky.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
