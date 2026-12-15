---
id: T04-17
nazev: Popis úvodní stránky Claude bez CanarexReal (vypis.astro)
soubory:
  - src/pages/sablony/vypis.astro
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "sablony/vypis.astro" && npx vitest run tests/davka-01/stranky.test.mjs -t "vypis.astro" && npx vitest run tests/davka-02/claude-robert.test.mjs -t "vypis.astro"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Popis stránky pro vyhledávače (varianta Claude) nezmiňuje CanarexReal.

Přepiš celý soubor `src/pages/sablony/vypis.astro` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Šablona úvodní stránky (výpis nabídek). Místo %%TN_VYPIS%% vyplní public/index.php; samotná se neindexuje (robots.txt).
import BaseLayout from '../../layouts/BaseLayout.astro';
---

<BaseLayout
  title="Nemovitosti na Tenerife | Robert Benoni"
  description="Apartmány, domy a vily na prodej na Tenerife. Nabídky aktualizujeme každý týden."
  prepinac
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

- čas: 2026-12-15 22:42:19
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-17
- základ: main
- commit: 17fa374e68ee7920f067a065699bde123c2912ab
- změněné soubory: src/pages/sablony/vypis.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
