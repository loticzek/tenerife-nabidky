---
id: T04-12
nazev: Šablona detailu REMAX West (detail-remax.astro)
soubory:
  - src/pages/sablony/detail-remax.astro
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "detail-remax.astro" && npx vitest run tests/davka-02/remax-astro.test.mjs -t "detail-remax.astro"
zavisi_na: T04-11
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** V drobečkové navigaci je název nabídky a detail je přes celou šířku.

Přepiš celý soubor `src/pages/sablony/detail-remax.astro` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Šablona detailu nabídky ve variantě REMAX West (věrná kopie detailu remax-west.cz, HTML v lib/render-remax-detail.php).
// Místa %%TN_TITULEK%%, %%TN_POPIS%%, %%TN_OBRAZEK%% a %%TN_DETAIL%% vyplní public/nabidka.php.
import RemaxLayout from '../../layouts/RemaxLayout.astro';
---

<RemaxLayout title="%%TN_TITULEK%% | REMAX West" description="%%TN_POPIS%%" image="%%TN_OBRAZEK%%" drobecek="%%TN_TITULEK%%">
  <div class="rw-detail">%%TN_DETAIL%%</div>
</RemaxLayout>
```

## Výsledek runneru

- čas: 2026-12-15 22:39:42
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-12
- základ: task/T04-11
- commit: 66dcbd94c537a6a792e00b575717c7e4073864e9
- změněné soubory: src/pages/sablony/detail-remax.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
