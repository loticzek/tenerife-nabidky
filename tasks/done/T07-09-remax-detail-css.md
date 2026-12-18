---
id: T07-09
nazev: Vzhled makléře a formuláře (remax-detail.css)
soubory:
  - src/styles/remax-detail.css
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "remax-detail.css" && npx vitest run tests/davka-04/vzhled.test.mjs -t "remax-detail.css" && npx vitest run tests/davka-05/makler.test.mjs -t "remax-detail.css"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Robertova fotka v černé košili a formulář vypadají jako na remax-west.cz.

Přepiš celý soubor `src/styles/remax-detail.css` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Varianta REMAX West: detail nabídky jako remax-west.cz (hodnoty z jejich detail.min.css): krémové pozadí, nadpis
   s adresou a cenou, tři fotky, bílé bloky popisu, parametrů a makléře, podrobné informace a mapa přes celou šířku. */
.rw-detail {
  padding: 0;
  background: var(--paper);
}

.rd-titulek {
  padding: 2.1875rem 0 1.5rem;
}

.rd-titulek h1 {
  margin: 0 0 0.5rem;
  color: var(--rw-primary);
  font-size: 1.875rem;
  font-weight: 800;
  line-height: 1.25;
}

.rd-adresa {
  margin: 0 0 0.5rem;
  font-size: 1.5rem;
  line-height: 1.3;
}

.rd-odkaz {
  display: inline-flex;
  align-items: center;
  margin-left: 0.25rem;
  color: var(--rw-light-blue);
  font-size: 1rem;
  text-decoration: none;
}

.rd-odkaz:hover {
  text-decoration: underline;
}

.rd-odkaz .rw-pin {
  margin-left: 2px;
}

.rd-cena {
  margin: 0;
  font-size: 1.875rem;
  font-weight: 800;
  line-height: 1.3;
}

.rd-stav {
  display: inline-block;
  margin: 0.75rem 0 0;
  padding: 10px;
  background: var(--rw-primary);
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  line-height: 1;
}

/* Fotky: jedna velká vlevo, dvě menší vpravo, ostatní skryté (otevře je prohlížení fotek) */
.rd-fotky {
  position: relative;
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-rows: 280px 280px;
  gap: 30px;
  scroll-margin-top: 1rem;
}

.rd-foto {
  display: block;
  overflow: hidden;
  background: var(--line);
}

.rd-foto img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.rd-foto:hover img {
  transform: scale(1.1);
}

.rd-foto:nth-of-type(1) {
  grid-row: 1 / 3;
}

.rd-foto:nth-of-type(n + 4) {
  display: none;
}

.rd-fotky--1 {
  grid-template-columns: 1fr;
}

.rd-fotky--2 .rd-foto:nth-of-type(2) {
  grid-row: 1 / 3;
}

.rd-fotky-vse {
  position: absolute;
  right: 15px;
  bottom: 15px;
  padding: 15px 1.5rem;
}

/* Bez JavaScriptu: tlačítko skočí na #fotky a ukážou se všechny fotky */
.rd-fotky:target {
  grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
  grid-template-rows: none;
  grid-auto-rows: 14rem;
  gap: 15px;
}

.rd-fotky:target .rd-foto {
  display: block;
  grid-row: auto;
}

.rd-fotky:target .rd-fotky-vse {
  display: none;
}

/* Popis a parametry vlevo, makléř a formulář vpravo */
.rd-hlavni {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  gap: 30px;
  margin: 30px 0;
}

.rd-popis {
  margin: 0 0 30px;
  padding: 27px 30px;
  background: #ffffff;
  color: #555555;
  line-height: 1.5;
}

.rd-popis h2 {
  margin: 0 0 1rem;
  color: #343a40;
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
}

.rd-popis p {
  margin: 0 0 1rem;
}

.rd-popis > :last-child {
  margin-bottom: 0;
}

.rd-parametry,
.rd-informace dl {
  margin: 0;
}

.rd-parametry {
  padding: 12px 15px 8px;
  background: #ffffff;
}

.rd-radek {
  display: flex;
  padding: 10px 15px;
  border-bottom: 1px solid #e5e7e9;
}

.rd-radek dd {
  margin: 0;
}

.rd-parametry .rd-radek:last-child {
  border-bottom: 0;
}

.rd-parametry dt {
  flex: none;
  width: 43%;
  font-weight: 700;
}

.rd-parametry .rd-radek:first-child dd {
  font-size: 1.125rem;
  font-weight: 700;
}

.rd-vpravo {
  align-self: start;
  padding: 24px 30px;
  background: #ffffff;
}

.rd-makler {
  font-variant-numeric: tabular-nums;
  line-height: 2;
  text-align: center;
}

.rd-makler h2 {
  margin: 0;
  padding-bottom: 1rem;
  color: var(--rw-accent);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 2;
}

/* Fotka z profilu makléře na remax-west.cz, jejich rozměr a ořez */
.rd-makler-foto {
  width: 150px;
  height: 150px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: var(--line) url('../../data/brand/robert-benoni-makler.webp') top center / cover no-repeat;
}

.rd-makler p {
  margin: 0;
}

.rd-makler a,
.rd-makler-jmeno {
  color: var(--rw-light-blue);
  text-decoration: none;
}

.rd-makler a:hover,
.rd-makler .rd-makler-email {
  text-decoration: underline;
}

.rd-makler-jmeno {
  font-weight: 700;
}

.rd-makler .rd-makler-profil {
  margin-top: 10px;
}

.rd-makler-profil svg {
  display: inline-block;
  vertical-align: middle;
}

/* Formulář jako na remax-west.cz: popisky nad poli, hranatá pole 40 px, tlačítko uprostřed */
.rd-zajem {
  margin-top: 30px;
}

.rd-zajem h2 {
  margin: 0 0 0.75rem;
  color: var(--rw-primary);
  font-size: 1.375rem;
  font-weight: 700;
  line-height: 1.5;
}

.rd-zajem .poptavka {
  grid-template-columns: minmax(0, 1fr);
  gap: 15px;
  margin: 0;
}

.rd-zajem .poptavka-pole {
  gap: 9px;
}

.rd-zajem .poptavka-pole label {
  font-size: 15px;
  font-weight: 700;
  line-height: 1.25;
}

.rd-povinne {
  color: #ff0000;
  font-weight: 400;
}

.rd-zajem .poptavka input,
.rd-zajem .poptavka textarea {
  min-height: 40px;
  padding: 0 0.5rem;
  border-color: var(--rw-obrys);
  border-radius: 0;
  color: var(--rw-accent);
}

.rd-zajem .poptavka textarea {
  min-height: 110px;
  padding: 0.5rem;
}

.rd-souhlas,
.rd-odeslat {
  margin: 0;
}

.rd-souhlas {
  margin-top: 4px;
}

.rd-souhlas a {
  color: var(--rw-light-blue);
}

.rd-odeslat {
  margin-top: 30px;
  text-align: center;
}

.rd-odeslat button {
  font-size: 1rem;
}

.rd-odeslat button:disabled {
  opacity: 0.7;
  cursor: progress;
}

/* Podrobné informace: dva sloupce řádků na bílém pruhu */
.rd-informace {
  padding: 3rem 0;
  background: #ffffff;
}

.rd-informace h2 {
  margin: 0 0 1.5rem;
  color: #343a40;
  font-size: 1.875rem;
  font-weight: 700;
  line-height: 1.3;
}

.rd-informace dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 8%;
}

.rd-informace .rd-radek {
  padding: 10px 0;
}

.rd-informace dt {
  flex: none;
  width: 54%;
  padding-right: 10px;
  font-weight: 500;
}

/* Mapa přes celou šířku */
.rd-mapa {
  position: relative;
}

.rd-mapa-plocha {
  height: 440px;
}

.rd-mapa-odkaz {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 1000;
  padding: 5px 10px;
  background: rgba(255, 255, 255, 0.9);
  color: var(--rw-accent);
}

.rd-nenalezeno {
  padding-top: 2rem;
  padding-bottom: 3rem;
}

/* Prohlížení fotek (dialog, který vytvoří src/scripts/galerie.js) */
.prohlizec {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: rgba(0, 0, 0, 0.92);
  color: #ffffff;
}

.prohlizec::backdrop {
  background: rgba(0, 0, 0, 0.8);
}

.prohlizec img {
  position: absolute;
  inset: 3.5rem 0.5rem 1rem;
  width: calc(100% - 1rem);
  height: calc(100% - 4.5rem);
  object-fit: contain;
}

.prohlizec-pocet {
  position: absolute;
  top: 0.875rem;
  left: 1rem;
  margin: 0;
}

.prohlizec button {
  position: absolute;
  z-index: 1;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: #ffffff;
  font: inherit;
  font-size: 1.75rem;
  line-height: 1;
  cursor: pointer;
}

.prohlizec button:hover {
  background: var(--rw-secondary);
}

.prohlizec button:focus-visible {
  outline: 3px solid #ffffff;
}

.prohlizec-zavrit {
  top: 0.25rem;
  right: 0.5rem;
}

.prohlizec-predchozi {
  top: calc(50% - 1.5rem);
  left: 0.5rem;
}

.prohlizec-dalsi {
  top: calc(50% - 1.5rem);
  right: 0.5rem;
}

@media (max-width: 1024px) {
  .rd-fotky {
    grid-template-rows: 220px 220px;
  }
}

@media (max-width: 991px) {
  .rd-titulek h1 {
    font-size: 1.625rem;
  }

  .rd-hlavni {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Tablet: makléř vlevo, formulář vpravo */
@media (min-width: 651px) and (max-width: 991px) {
  .rd-vpravo {
    display: flex;
  }

  .rd-makler {
    flex: none;
    width: 300px;
  }

  .rd-zajem {
    flex: 1;
    margin-top: 0;
    padding-left: 30px;
  }
}

@media (max-width: 767px) {
  .rd-titulek {
    padding-top: 1.25rem;
  }

  .rd-adresa {
    font-size: 1.125rem;
  }

  .rd-fotky {
    grid-template-columns: 1fr;
    grid-template-rows: 80vw;
  }

  .rd-fotky .rd-foto:nth-of-type(1) {
    grid-row: 1;
  }

  .rd-fotky:not(:target) .rd-foto:nth-of-type(n + 2) {
    display: none;
  }

  .rd-fotky-vse {
    right: 50%;
    transform: translateX(50%);
    white-space: nowrap;
  }

  .rd-popis,
  .rd-vpravo {
    padding: 20px 15px;
  }

  .rd-parametry {
    padding: 8px 0;
  }

  .rd-informace {
    padding: 2rem 0;
  }

  .rd-informace h2 {
    font-size: 1.5rem;
  }

  .rd-informace dl {
    grid-template-columns: minmax(0, 1fr);
  }
}
```

## Výsledek runneru

- čas: 2026-12-18 16:07:33
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 2.1
- větev: task/T07-09
- základ: main
- commit: c8dc79027a3b347db9c840ee906718226cc9dda7
- změněné soubory: src/styles/remax-detail.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
