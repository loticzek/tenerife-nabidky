---
id: T03-19
nazev: Styly a skript mapy ve variantě Claude (BaseLayout.astro)
soubory:
  - src/layouts/BaseLayout.astro
akceptace: npx vitest run tests/davka-03/layouty.test.mjs -t "BaseLayout" && npx vitest run tests/davka-01/komponenty.test.mjs && npm run check && npm run build:staging
zavisi_na: T03-18
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve variantě Claude se zobrazí mapa (výpis i detail) a formulář má svůj vzhled.

Uprav `src/layouts/BaseLayout.astro` dvěma změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `import '../styles/prepinac.css';`)

```astro
import '../styles/prepinac.css';
```

tímto:

```astro
import '../styles/prepinac.css';
import '../styles/mapa.css';
import '../styles/poptavka.css';
```

2) Nahraď řádek (kotva: `{image && <meta property="og:image" content={image} />}`)

```astro
    {image && <meta property="og:image" content={image} />}
```

tímto:

```astro
    {image && <meta property="og:image" content={image} />}
    <script>
      import '../scripts/mapa.js';
    </script>
```

## Výsledek runneru

- čas: 2026-12-15 20:37:15
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.7
- větev: task/T03-19
- základ: task/T03-18
- commit: c6a6c445f1e09c37df1834e292657cf1b0489c39
- změněné soubory: src/layouts/BaseLayout.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
