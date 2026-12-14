---
id: T02-20
nazev: Šablona detailu REMAX West (sablony/detail-remax.astro, nový)
soubory:
  - src/pages/sablony/detail-remax.astro
akceptace: npx vitest run tests/davka-02/remax-astro.test.mjs -t "detail-remax.astro" && npm run check
zavisi_na: T02-18
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Detail nabídky v hlavičce a patičce REMAX West.

Vytvoř nový soubor `src/pages/sablony/detail-remax.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Šablona detailu nabídky ve variantě REMAX West: hlavička a patička jako remax-west.cz, obsah detailu stejný jako ve
// variantě Claude. Místa %%TN_TITULEK%%, %%TN_POPIS%%, %%TN_OBRAZEK%% a %%TN_DETAIL%% vyplní public/nabidka.php.
import RemaxLayout from '../../layouts/RemaxLayout.astro';
---

<RemaxLayout title="%%TN_TITULEK%% | REMAX West" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%" drobecek="Detail nabídky">
  <div class="wrap detail-obal rw-detail">%%TN_DETAIL%%</div>
</RemaxLayout>
```

## Výsledek runneru

- čas: 2026-12-14 22:27:01
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T02-20
- základ: task/T02-18
- commit: 543fa195d0b776b343037fe0fe24c235ae40a07c
- změněné soubory: src/pages/sablony/detail-remax.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
