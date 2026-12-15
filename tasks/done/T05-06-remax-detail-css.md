---
id: T05-06
nazev: Kulatá fotka makléře (remax-detail.css)
soubory:
  - src/styles/remax-detail.css
akceptace: npx vitest run tests/davka-05/makler.test.mjs -t "remax-detail.css" && npx vitest run tests/davka-04/vzhled.test.mjs -t "remax-detail.css"
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Robertova fotka je kulatá jako u makléřů na remax-west.cz.

Uprav `src/styles/remax-detail.css`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `.rd-makler h2 {`)

```css
.rd-makler h2 {
  margin: 0 0 0.5rem;
  color: var(--rw-accent);
  font-size: 1.375rem;
  line-height: 1.3;
```

tímto:

```css
.rd-makler h2 {
  margin: 0 0 0.5rem;
  color: var(--rw-accent);
  font-size: 1.375rem;
  line-height: 1.3;
}

/* Fotka z data/brand (z webu realitnisuperhrdina.cz), kulatá jako u makléřů na remax-west.cz */
.rd-makler-foto {
  width: 150px;
  height: 150px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: var(--line) url('../../data/brand/robert-benoni-300.webp') center / cover no-repeat;
```

## Výsledek runneru

- čas: 2026-12-15 23:31:56
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.1
- větev: task/T05-06
- základ: main
- commit: 13afdc9a45f36cf2dfe88d0068d71d6fcdbe9d2f
- změněné soubory: src/styles/remax-detail.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
