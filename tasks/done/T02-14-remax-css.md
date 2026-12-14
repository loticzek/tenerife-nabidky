---
id: T02-14
nazev: Vzhled REMAX West: hlavička, patička, tlačítko (remax.css, nový)
soubory:
  - src/styles/remax.css
akceptace: npx vitest run tests/davka-02/remax-astro.test.mjs -t "remax.css"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Barvy, písmo, hlavička s menu, modrý pruh s drobečky a černá patička jako remax-west.cz.

Vytvoř nový soubor `src/styles/remax.css` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```css
/* Varianta REMAX West: věrná kopie vzhledu remax-west.cz (hodnoty převzaty z jejich core.min.css: barvy, písmo,
   šířka obsahu, hlavička, drobečková navigace, patička, tlačítko). Platí jen na stránkách s body.rw. */
body.rw {
  --rw-primary: #0c284b; /* hsl(213 72% 17%), jejich colorPrimary */
  --rw-secondary: #ff1100; /* hsl(4 100% 50%), červené tlačítko */
  --rw-secondary-hover: #660000;
  --rw-accent: #000e33; /* nadpisy karet, text */
  --rw-light-blue: #174c8c;
  --rw-misto: #6582a1;
  --rw-obrys: #c3bdae;
  background: #ffffff;
  color: var(--rw-accent);
  font-family: Montserrat, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.5;
}

.rw main {
  min-height: 0;
}

.rw-obal {
  position: relative;
  display: block;
  max-width: 1400px;
  margin: 0 auto;
}

.rw-skryte {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* Tlačítko (jejich ButtonBase): velká písmena, zaoblené, modré, při najetí červené */
.rw-tlacitko {
  display: inline-block;
  padding: 1.125rem 2.5rem;
  border: 0;
  border-radius: 2rem;
  background: var(--rw-primary);
  color: #ffffff;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.12;
  text-align: center;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.3s;
}

.rw-tlacitko:hover,
.rw-tlacitko:focus-visible {
  background: var(--rw-secondary);
}

.rw-tlacitko--cervene {
  background: var(--rw-secondary);
}

.rw-tlacitko--cervene:hover,
.rw-tlacitko--cervene:focus-visible {
  background: var(--rw-secondary-hover);
}

/* Hlavička */
.rw-hlavicka {
  position: relative;
  z-index: 20;
  padding: 0.75rem 0 0;
  background: #ffffff;
}

.rw-hlavicka-obal {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2em;
}

.rw-logo {
  display: flex;
  flex-direction: column;
  align-self: center;
  padding-bottom: 1rem;
  color: #000000;
  text-decoration: none;
}

.rw-logo img {
  display: block;
  width: clamp(8.75rem, 8.2112rem + 2.299vw, 10.625rem);
  height: auto;
}

.rw-logo-pobocka {
  margin: 2px 0 0 1.35rem;
  color: #000000;
  font-size: clamp(1rem, 0.9641rem + 0.153vw, 1.125rem);
  font-weight: 700;
  line-height: 1;
}

.rw-menu ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  margin: 0;
  padding: 0;
  list-style: none;
}

.rw-menu a {
  display: block;
  padding: 14px 16px;
  color: var(--rw-accent);
  font-size: 14px;
  text-decoration: none;
  transition: 0.2s;
}

.rw-menu a:hover,
.rw-menu .rw-aktivni a {
  background: var(--rw-primary);
  color: #ffffff;
}

.rw-menu-prepinac,
.rw-hamburger {
  display: none;
}

@media (min-width: 1025px) and (max-width: 1200px) {
  .rw-menu a {
    font-size: 13px;
  }
}

@media (max-width: 1400px) {
  .rw-obal {
    padding: 0 2rem;
  }

  .rw-hlavicka-obal {
    padding: 0 32px 0 24px;
  }
}

@media (max-width: 1024px) {
  .rw-hlavicka-obal {
    flex-wrap: wrap;
    align-items: center;
  }

  .rw-hamburger {
    display: block;
    position: relative;
    width: 40px;
    height: 24px;
    margin: 0 0 0.75rem;
    cursor: pointer;
  }

  .rw-hamburger-cara,
  .rw-hamburger-cara::before,
  .rw-hamburger-cara::after {
    position: absolute;
    left: 0;
    width: 40px;
    height: 4px;
    border-radius: 4px;
    background: #000000;
  }

  .rw-hamburger-cara {
    top: 10px;
  }

  .rw-hamburger-cara::before,
  .rw-hamburger-cara::after {
    content: '';
  }

  .rw-hamburger-cara::before {
    top: -10px;
  }

  .rw-hamburger-cara::after {
    top: 10px;
  }

  .rw-menu-prepinac:focus-visible + .rw-hamburger {
    outline: 3px solid var(--rw-light-blue);
    outline-offset: 4px;
  }

  .rw-menu {
    display: none;
    flex-basis: 100%;
    margin: 0 -24px;
    padding: 1rem 0;
    background: var(--rw-primary);
  }

  .rw-menu-prepinac:checked ~ .rw-menu {
    display: block;
  }

  .rw-menu ul {
    flex-direction: column;
    align-items: center;
  }

  .rw-menu a {
    padding: 10px 15px;
    color: #ffffff;
    font-size: 18px;
    line-height: 25px;
  }
}

@media (max-width: 768px) {
  .rw-obal {
    padding: 0 15px;
  }

  .rw-hlavicka-obal {
    padding: 0 16px 0 20px;
  }
}

/* Drobečková navigace: modrý pruh pod hlavičkou */
.rw-drobecky {
  overflow: hidden;
  padding: 0.75em 0;
  background: var(--rw-primary);
  color: #ffffff;
  font-size: 14px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.rw-drobecky a {
  color: #ffffff;
}

.rw-drobecky a:hover {
  text-decoration: none;
}

.rw-oddelovac {
  margin: 0 0.75em;
}

@media (max-width: 980px) {
  .rw-drobecky {
    display: none;
  }
}

/* Nadpis výpisu */
.rw-nadpis {
  display: block;
  position: relative;
  z-index: 5;
  margin: 0 0 15px;
  padding: 80px 0 0;
  color: var(--rw-accent);
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.2;
  text-align: center;
}

@media (max-width: 767px) {
  .rw-nadpis {
    margin-bottom: 0;
    padding-top: 15px;
    color: var(--rw-primary);
    font-size: 2.5rem;
  }
}

/* Patička */
.rw-paticka {
  line-height: 24px;
}

.rw-paticka .rw-obal {
  max-width: 980px;
}

.rw-paticka-obsah {
  padding: 50px 0;
  background: #000000;
  color: #ffffff;
}

.rw-paticka-sloupce {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1.5rem;
}

.rw-paticka-menu span,
.rw-paticka-odkazy span {
  display: block;
}

.rw-paticka-mezera {
  margin-top: 0.5rem;
}

.rw-paticka-obsah a {
  color: #ffffff;
  font-weight: 500;
  text-decoration: none;
}

.rw-paticka-obsah a:hover {
  text-decoration: underline;
}

.rw-paticka-adresa {
  font-style: normal;
}

.rw-paticka-adresa p {
  margin: 0;
}

.rw-paticka-kontakt {
  margin-top: 1.5rem !important;
}

.rw-paticka-remax {
  padding: 20px 0 32px;
}

.rw-paticka-remax-obal {
  display: flex;
  align-items: center;
  gap: 1.25em 4.8em;
}

.rw-logo--paticka {
  flex: none;
  padding-bottom: 0;
}

.rw-paticka-text p {
  margin: 0;
  font-size: 13px;
}

.rw-copyright {
  padding: 0 0 30px;
  color: #000000;
  font-size: 13px;
  font-weight: 700;
  line-height: 25px;
  text-align: center;
}

@media (max-width: 767px) {
  .rw-paticka-obsah {
    font-size: 0.9rem;
  }
}

@media (max-width: 650px) {
  .rw-paticka-sloupce {
    flex-direction: column;
    text-align: center;
  }

  .rw-paticka-remax-obal {
    flex-direction: column;
    text-align: center;
  }
}

/* Detail nabídky ve variantě REMAX West: obsah z varianty Claude na bílém pozadí */
.rw-detail {
  padding-top: 2rem;
  padding-bottom: 3rem;
}
```

## Výsledek runneru

- čas: 2026-12-14 22:23:26
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.8
- větev: task/T02-14
- základ: main
- commit: 106c416b7fbb4b711cbf2e0f1319da4723c0589c
- změněné soubory: src/styles/remax.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
