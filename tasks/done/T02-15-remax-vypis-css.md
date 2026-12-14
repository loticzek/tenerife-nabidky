---
id: T02-15
nazev: Vzhled výpisu REMAX West (remax-vypis.css, nový)
soubory:
  - src/styles/remax-vypis.css
akceptace: npx vitest run tests/davka-02/remax-astro.test.mjs -t "remax-vypis.css"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Modrý panel filtrů, záložky řazení a karty se štítkem a bílým rámečkem přes fotku jako remax-west.cz.

Vytvoř nový soubor `src/styles/remax-vypis.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Varianta REMAX West: výpis nabídek jako remax-west.cz/reality/vse/ (hodnoty z jejich list.min.css): modrý panel
   filtrů, červené tlačítko, řazení záložkami, karty se štítkem a bílým rámečkem přes fotku, „Zobrazit další“. */
.rw-vypis {
  padding-bottom: 2rem;
}

/* Skrýt / zobrazit podrobný filtr */
.rw-filtr > summary {
  list-style: none;
}

.rw-filtr > summary::-webkit-details-marker {
  display: none;
}

.rw-filtr-prepnout {
  width: fit-content;
  margin: 0 auto 15px;
  color: var(--rw-primary);
  font-weight: 700;
  line-height: 29px;
  cursor: pointer;
}

.rw-filtr-prepnout .rw-ikona {
  position: relative;
  top: 2px;
  margin-right: 5px;
}

.rw-filtr-prepnout:hover {
  color: var(--rw-light-blue);
}

.rw-filtr:not([open]) .rw-filtr-skryt,
.rw-filtr[open] .rw-filtr-zobrazit {
  display: none;
}

/* Panel filtrů */
.rw-filtr-panel {
  padding: 40px 20px;
  background: var(--rw-primary);
  color: #ffffff;
}

.rw-filtr-mrizka {
  display: grid;
  gap: clamp(0.5rem, 5vw, 1.5rem);
}

.rw-pole {
  display: grid;
  gap: 0.5rem;
}

.rw-pole--cely {
  grid-column: 1 / -1;
}

.rw-popisek {
  padding: 0;
  color: #ffffff;
  font-weight: 700;
}

.rw-filtr-panel select,
.rw-filtr-panel input[type='number'] {
  width: 100%;
  height: 40px;
  margin: 0 0 0.25rem;
  padding: 0 0.5rem;
  border: 0;
  border-radius: 0;
  background: #ffffff;
  color: var(--rw-accent);
  font: inherit;
  font-size: 1rem;
}

.rw-dvojice {
  display: grid;
  gap: 1.5rem;
}

/* Lokality: zaškrtávátka s bílým čtverečkem */
.rw-lokality {
  display: grid;
}

.rw-check label {
  position: relative;
  display: block;
  padding: 5px 0 5px calc(1.563rem + 1rem);
  overflow: hidden;
  color: #ffffff;
  font-size: 1rem;
  line-height: 1.563rem;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.rw-check input {
  position: absolute;
  top: 5px;
  left: 0;
  width: 1.563rem;
  height: 1.563rem;
  margin: 0;
  opacity: 0;
}

.rw-check-ctverec {
  position: absolute;
  top: 5px;
  left: 0;
  width: 1.563rem;
  height: 1.563rem;
  background: #ffffff;
}

.rw-check input:checked + .rw-check-ctverec {
  background: var(--rw-accent);
  box-shadow: inset 0 0 0 2px #ffffff;
}

.rw-check input:checked + .rw-check-ctverec::before {
  content: '';
  position: absolute;
  top: 45%;
  left: 50%;
  width: 6px;
  height: 10px;
  border-right: 2px solid #ffffff;
  border-bottom: 2px solid #ffffff;
  transform: translate(-50%, -50%) rotate(45deg);
}

.rw-check input:focus-visible + .rw-check-ctverec {
  outline: 3px solid #ffffff;
  outline-offset: 2px;
}

/* Další parametry */
.rw-dalsi > summary {
  width: fit-content;
  margin: 0 auto;
  color: #ffffff;
  font-weight: 700;
  list-style: none;
  cursor: pointer;
}

.rw-dalsi > summary::-webkit-details-marker {
  display: none;
}

.rw-dalsi[open] > summary .rw-ikona {
  transform: rotate(180deg);
}

.rw-dalsi-mrizka {
  display: grid;
  gap: clamp(0.5rem, 5vw, 1.5rem);
  margin-top: 1.5rem;
}

/* Tlačítko Hledat a zrušení filtru */
.rw-tlacitka {
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.rw-zrusit {
  color: #ffffff;
}

@media (min-width: 30rem) {
  .rw-dvojice,
  .rw-lokality {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 48rem) {
  .rw-filtr-mrizka,
  .rw-dalsi-mrizka {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 62rem) {
  .rw-filtr-panel {
    padding: 50px 70px;
  }

  .rw-pole {
    grid-template-columns: 10rem auto;
    align-items: center;
    gap: 1.5rem;
  }

  .rw-pole .rw-popisek {
    padding: 5px 0;
    text-align: right;
  }

  .rw-pole--cely[role='group'] {
    align-items: start;
  }

  .rw-lokality {
    grid-template-columns: repeat(3, 1fr);
  }

  .rw-tlacitka {
    flex-flow: row;
  }
}

@media (min-width: 75rem) {
  .rw-lokality {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 48rem) {
  .rw-check label {
    white-space: normal;
  }
}

/* Řazení: záložky na počítači, výběr s tlačítkem na mobilu */
.rw-razeni {
  margin-top: 50px;
}

.rw-razeni-vyber {
  display: none;
}

.rw-razeni-zalozky {
  position: relative;
  z-index: 5;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: center;
}

.rw-razeni-zalozky li {
  display: inline-block;
  margin-right: -5px;
}

.rw-razeni-zalozky a {
  display: block;
  padding: 20px 30px;
  background: #ffffff;
  box-shadow: 0 0 72px rgba(26, 54, 71, 0.07);
  color: var(--rw-primary);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  text-transform: uppercase;
}

.rw-razeni-zalozky a:hover {
  background: #efefef;
}

.rw-razeni-zalozky .rw-aktivni a {
  background: var(--rw-primary);
  color: #ffffff;
  font-weight: 700;
}

@media (max-width: 767px) {
  .rw-razeni {
    margin: 30px 0;
  }

  .rw-razeni-vyber {
    display: block;
  }

  .rw-razeni-vyber select {
    width: 100%;
    height: 40px;
    margin-bottom: 15px;
    padding: 0 0.5rem;
    border: 0;
    border-bottom: 1px solid var(--rw-obrys);
    background: #ffffff;
    color: var(--rw-primary);
    font: inherit;
  }

  .rw-razeni-zalozky {
    display: none;
  }
}

/* Karty */
.rw-karty {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 100px 24px;
  padding: 100px 0 45px;
}

.rw-karta {
  position: relative;
  background: #ffffff;
}

.rw-stitky {
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 1;
  padding: 10px;
  background: var(--rw-primary);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
}

.rw-karta-foto {
  margin: 0;
  border: 1px solid var(--rw-accent);
  text-align: center;
}

.rw-karta-foto a {
  position: relative;
  display: block;
  aspect-ratio: 415 / 405;
  overflow: hidden;
  background: #f1f1f1;
}

.rw-karta-foto img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.rw-karta-foto a::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--rw-primary);
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
}

.rw-karta-foto a::after {
  content: 'detail nemovitosti';
  position: absolute;
  bottom: 0;
  left: 50%;
  z-index: 3;
  width: 80%;
  max-width: 366px;
  padding: 20px;
  background: #ffffff;
  color: var(--rw-primary);
  font-weight: 800;
  text-transform: uppercase;
  transform: translateX(-50%);
  transition: all 0.3s ease-in-out;
}

.rw-karta:hover .rw-karta-foto a::before {
  opacity: 0.8;
}

.rw-karta:hover .rw-karta-foto a::after {
  bottom: 50%;
}

.rw-karta-text {
  position: absolute;
  bottom: -45px;
  left: 50%;
  z-index: 5;
  width: 100%;
  max-width: 366px;
  padding: 30px;
  background: #ffffff;
  box-shadow: 0 0 72px rgba(0, 0, 0, 0.07);
  transform: translateX(-50%);
}

.rw-karta-titulek {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.rw-karta-titulek a {
  color: var(--rw-accent);
  text-decoration: none;
}

.rw-karta-titulek a:hover {
  text-decoration: underline;
}

.rw-karta-misto {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin: 0.25rem 0 15px;
  color: var(--rw-misto);
  font-size: 0.9rem;
}

.rw-pin {
  flex: none;
  margin-left: -4px;
  fill: var(--rw-secondary);
}

.rw-karta-cena {
  display: block;
  color: var(--rw-primary);
  font-size: 1.7rem;
  font-weight: 800;
  line-height: 1.2;
}

.rw-karta-cena .rw-mena,
.rw-karta-cena--dotaz {
  font-size: 1rem;
}

.rw-karta--prodano .rw-karta-foto img {
  filter: grayscale(0.6);
}

@media (max-width: 1240px) {
  .rw-karty {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 16px;
  }

  .rw-karta-text {
    max-width: 80%;
  }
}

@media (max-width: 800px) {
  .rw-karty {
    grid-template-columns: 1fr;
    gap: 3rem;
    padding-top: 0;
  }

  .rw-karta-foto a::before,
  .rw-karta-foto a::after {
    display: none;
  }

  .rw-karta-text {
    position: relative;
    bottom: auto;
    left: auto;
    max-width: 100%;
    transform: none;
  }
}

@media (max-width: 420px) {
  .rw-karta-cena {
    font-size: 1.2rem;
  }
}

/* Zobrazit další a zprávy */
.rw-dalsi-strana {
  padding: 20px 0;
  text-align: center;
}

.rw-zprava {
  margin: 3rem 0;
  text-align: center;
}
```

## Výsledek runneru

- čas: 2026-12-14 22:24:25
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.0
- větev: task/T02-15
- základ: main
- commit: 0f0d273be72d98c6ac31827a4419b842e02b508f
- změněné soubory: src/styles/remax-vypis.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
