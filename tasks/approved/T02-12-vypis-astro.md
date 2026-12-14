---
id: T02-12
nazev: Titulek výpisu za Roberta a místo pro lištu (sablony/vypis.astro)
soubory:
  - src/pages/sablony/vypis.astro
akceptace: npx vitest run tests/davka-02/claude-robert.test.mjs -t "vypis.astro Robert" && npx vitest run tests/davka-01/stranky.test.mjs -t "vypis.astro" && npm run check
zavisi_na: T02-09
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve variantě Claude má záložka prohlížeče titulek „Nemovitosti na Tenerife | Robert Benoni“.

Uprav `src/pages/sablony/vypis.astro` jednou změnou níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (2 řádky) (kotva: `  description="Apartmány, domy a vily na prodej na Tenerife. Nabídky ve spolupráci s CanarexReal, aktualizované každý týden."`)

```astro
  title="Nemovitosti na Tenerife | REMAX West"
  description="Apartmány, domy a vily na prodej na Tenerife. Nabídky ve spolupráci s CanarexReal, aktualizované každý týden."
```

tímto:

```astro
  title="Nemovitosti na Tenerife | Robert Benoni"
  description="Apartmány, domy a vily na prodej na Tenerife. Nabídky ve spolupráci s CanarexReal, aktualizované každý týden."
  prepinac
```
