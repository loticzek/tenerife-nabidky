---
id: T02-13
nazev: Místo pro lištu v detailu (sablony/detail.astro)
soubory:
  - src/pages/sablony/detail.astro
akceptace: npx vitest run tests/davka-02/claude-robert.test.mjs -t "detail.astro prepinac" && npx vitest run tests/davka-01/stranky.test.mjs -t "detail.astro" && npm run check
zavisi_na: T02-09
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Detail ve variantě Claude dostane místo pro lištu „Varianta vzhledu“.

Uprav `src/pages/sablony/detail.astro` jednou změnou níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `<BaseLayout title="%%TN_TITULEK%% | Nemovitosti na Tenerife" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%">`)

```astro
<BaseLayout title="%%TN_TITULEK%% | Nemovitosti na Tenerife" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%">
```

tímto:

```astro
<BaseLayout title="%%TN_TITULEK%% | Nemovitosti na Tenerife" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%" prepinac>
```

## Výsledek runneru

- čas: 2026-12-14 22:22:36
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T02-13
- základ: task/T02-09
- commit: ed067a5eb5a25587007af89fa58cd4d0d1de5a6c
- změněné soubory: src/pages/sablony/detail.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
