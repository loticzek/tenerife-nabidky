---
id: T03-24
nazev: Obrázek města v panelu filtrů REMAX West (remax-vypis.css)
soubory:
  - src/styles/remax-vypis.css
akceptace: npx vitest run tests/davka-03/styly.test.mjs -t "remax-vypis.css" && npx vitest run tests/davka-02/remax-astro.test.mjs -t "remax-vypis.css"
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Modrý panel filtrů ve variantě REMAX West má dole obrázek města jako na remax-west.cz.

Uprav `src/styles/remax-vypis.css` jednou změnou níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (2 řádky) (kotva: `  padding: 40px 20px;`)

```css
  padding: 40px 20px;
  background: var(--rw-primary);
```

tímto:

```css
  padding: 40px 20px;
  /* jako jejich list.min.css: modrá a obrázek města dole uprostřed (data/brand/bg-filter.webp od PO) */
  background: var(--rw-primary) url('../../data/brand/bg-filter.webp') no-repeat center bottom;
```

## Výsledek runneru

- čas: 2026-12-15 20:13:52
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T03-24
- základ: main
- commit: ac8ad5da572b80bdee993a121441c932ae12811a
- změněné soubory: src/styles/remax-vypis.css
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
