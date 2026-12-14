---
id: T01-19
nazev: Šablona úvodní stránky s výpisem (sablony/vypis.astro, nový)
soubory:
  - src/pages/sablony/vypis.astro
akceptace: npx vitest run tests/davka-01/stranky.test.mjs -t "sablony/vypis" && npm run check
edit_format: whole
max_pokusu: 2
zavisi_na: T01-18
planovac: claude
---
**Co uvidíš:** Po sloučení dávky: úvod „Nemovitosti na Tenerife“ s krátkým textem nad výpisem nabídek.

Vytvoř nový soubor `src/pages/sablony/vypis.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Šablona úvodní stránky (výpis nabídek). Místo %%TN_VYPIS%% vyplní public/index.php; samotná se neindexuje (robots.txt).
import BaseLayout from '../../layouts/BaseLayout.astro';
---

<BaseLayout
  title="Nemovitosti na Tenerife | REMAX West"
  description="Apartmány, domy a vily na prodej na Tenerife. Nabídky ve spolupráci s CanarexReal, aktualizované každý týden."
>
  <section class="uvod" aria-labelledby="uvod-nadpis">
    <div class="wrap">
      <p class="uvod-nadtitulek">Tenerife · Kanárské ostrovy</p>
      <h1 id="uvod-nadpis">Nemovitosti na Tenerife</h1>
      <p class="uvod-perex">
        Apartmány, domy a vily na prodej, hlavně na slunném jihu ostrova. Nabídky aktualizujeme každý týden.
      </p>
    </div>
  </section>
  <div class="wrap vypis">%%TN_VYPIS%%</div>
</BaseLayout>
```

## Výsledek runneru

- čas: 2026-12-14 20:52:17
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T01-19
- základ: task/T01-18
- commit: f2880256303d7f65fa1c31170b0fe970c5016ea0
- změněné soubory: src/pages/sablony/vypis.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
