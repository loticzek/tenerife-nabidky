---
id: T04-18
nazev: Popis úvodní stránky REMAX West bez CanarexReal (vypis-remax.astro)
soubory:
  - src/pages/sablony/vypis-remax.astro
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "vypis-remax.astro" && npx vitest run tests/davka-02/remax-astro.test.mjs -t "vypis-remax.astro"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Popis stránky pro vyhledávače (varianta REMAX West) nezmiňuje CanarexReal.

Přepiš celý soubor `src/pages/sablony/vypis-remax.astro` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Šablona výpisu ve variantě REMAX West (věrná kopie remax-west.cz/reality/vse/). Místo %%TN_VYPIS%% vyplní
// public/index.php (tn_remax_vypis_html); samotná se neindexuje (robots.txt).
import RemaxLayout from '../../layouts/RemaxLayout.astro';
---

<RemaxLayout
  title="Nemovitosti na Tenerife | REMAX West"
  description="Apartmány, domy a vily na prodej na Tenerife. Nabídky aktualizujeme každý týden."
  drobecek="Tenerife"
>
  <div class="rw-obal rw-vypis">
    <h1 class="rw-nadpis"><span>Nabídka</span> nemovitostí</h1>
    %%TN_VYPIS%%
  </div>
</RemaxLayout>
```

## Výsledek runneru

- čas: 2026-12-15 22:42:41
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-18
- základ: main
- commit: 13446db7ef3c54d537cca579a0a9b8aab1a96a7b
- změněné soubory: src/pages/sablony/vypis-remax.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
