---
id: T02-19
nazev: Šablona výpisu REMAX West (sablony/vypis-remax.astro, nový)
soubory:
  - src/pages/sablony/vypis-remax.astro
akceptace: npx vitest run tests/davka-02/remax-astro.test.mjs -t "vypis-remax.astro" && npm run check
zavisi_na: T02-18
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Stránka „Nabídka nemovitostí“ pro výpis ve variantě REMAX West.

Vytvoř nový soubor `src/pages/sablony/vypis-remax.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Šablona výpisu ve variantě REMAX West (věrná kopie remax-west.cz/reality/vse/). Místo %%TN_VYPIS%% vyplní
// public/index.php (tn_remax_vypis_html); samotná se neindexuje (robots.txt).
import RemaxLayout from '../../layouts/RemaxLayout.astro';
---

<RemaxLayout
  title="Nemovitosti na Tenerife | REMAX West"
  description="Apartmány, domy a vily na prodej na Tenerife. Nabídky ve spolupráci s CanarexReal, aktualizované každý týden."
  drobecek="Tenerife"
>
  <div class="rw-obal rw-vypis">
    <h1 class="rw-nadpis"><span>Nabídka</span> nemovitostí</h1>
    %%TN_VYPIS%%
  </div>
</RemaxLayout>
```

## Výsledek runneru

- čas: 2026-12-14 22:26:34
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T02-19
- základ: task/T02-18
- commit: 55447f179ccf043882c9d75fc00dded2b8e134fd
- změněné soubory: src/pages/sablony/vypis-remax.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
