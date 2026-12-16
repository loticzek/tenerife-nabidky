---
id: T07-09
nazev: Vzhled makléře a formuláře (remax-detail.css)
soubory:
  - src/styles/remax-detail.css
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "remax-detail.css" && npx vitest run tests/davka-04/vzhled.test.mjs -t "remax-detail.css" && npx vitest run tests/davka-05/makler.test.mjs -t "remax-detail.css"
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Robertova fotka v černé košili a formulář vypadají jako na remax-west.cz.

Uprav `src/styles/remax-detail.css`, počet změn níže: 7. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `  text-align: center;`)

```css
  text-align: center;
```

tímto:

```css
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
```

2) Nahraď blok (kotva: `.rd-makler h2 {`)

```css
.rd-makler h2 {
  margin: 0 0 0.5rem;
  color: var(--rw-accent);
  font-size: 1.375rem;
  line-height: 1.3;
}

/* Fotka z data/brand (z webu realitnisuperhrdina.cz), kulatá jako u makléřů na remax-west.cz */
```

tímto:

```css
/* Fotka z profilu makléře na remax-west.cz, jejich rozměr a ořez */
```

3) Nahraď blok (kotva: `  background: var(--line) url('../../data/brand/robert-benoni-300.webp') center / cover no-repeat;`)

```css
  background: var(--line) url('../../data/brand/robert-benoni-300.webp') center / cover no-repeat;
```

tímto:

```css
  background: var(--line) url('../../data/brand/robert-benoni-makler.webp') top center / cover no-repeat;
```

4) Nahraď blok (kotva: `.rd-makler a,`)

```css
.rd-makler a,
.rd-makler-jmeno {
  color: var(--rw-light-blue);
```

tímto:

```css
.rd-makler a,
.rd-makler-jmeno {
  color: var(--rw-light-blue);
  text-decoration: none;
}

.rd-makler a:hover,
.rd-makler .rd-makler-email {
  text-decoration: underline;
```

5) Nahraď blok (kotva: `/* Poptávkový formulář (společný s variantou Claude) v pravém sloupci bez rámečku */`)

```css
/* Poptávkový formulář (společný s variantou Claude) v pravém sloupci bez rámečku */
.rd .detail-zajem {
  max-width: none;
  margin: 30px 0 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: none;
}

.rd .detail-zajem h2 {
```

tímto:

```css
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
```

6) Nahraď blok (kotva: `.rd .detail-zajem .poptavka {`)

```css
  line-height: 1.3;
}

.rd .detail-zajem .poptavka {
  grid-template-columns: minmax(0, 1fr);
}

.rd .poptavka input,
.rd .poptavka textarea {
  border-color: var(--rw-obrys);
  border-radius: 0;
}

.rd .detail-zajem .poptavka-odeslat {
  text-align: right;
}

.rd .detail-zajem .tlacitko {
  padding: 1rem 2.5rem;
  border-radius: 2rem;
  font-size: 0.9rem;
  font-weight: 700;
```

tímto:

```css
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
```

7) Nahraď blok (kotva: `  .rd-hlavni {`)

```css
  .rd-hlavni {
    grid-template-columns: minmax(0, 1fr);
  }
}

```

tímto:

```css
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

```
