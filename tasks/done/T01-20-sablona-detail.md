---
id: T01-20
nazev: Šablona detailu nabídky (sablony/detail.astro, nový)
soubory:
  - src/pages/sablony/detail.astro
akceptace: npx vitest run tests/davka-01/stranky.test.mjs -t "sablony/detail" && npm run check
edit_format: whole
max_pokusu: 2
zavisi_na: T01-19
planovac: claude
---
**Co uvidíš:** Po sloučení dávky: detail nabídky má v záložce prohlížeče název nabídky a při sdílení na sítích její fotku a cenu.

Vytvoř nový soubor `src/pages/sablony/detail.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Šablona detailu nabídky. Místa %%TN_TITULEK%%, %%TN_POPIS%%, %%TN_OBRAZEK%% a %%TN_DETAIL%% vyplní public/nabidka.php.
import BaseLayout from '../../layouts/BaseLayout.astro';
---

<BaseLayout title="%%TN_TITULEK%% | Nemovitosti na Tenerife" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%">
  <div class="wrap detail-obal">%%TN_DETAIL%%</div>
</BaseLayout>
```

## Výsledek runneru

- čas: 2026-12-14 20:52:41
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T01-20
- základ: task/T01-19
- commit: f1db1cc69b03bce21d1920bb0f1cff6dc1dac89c
- změněné soubory: src/pages/sablony/detail.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
