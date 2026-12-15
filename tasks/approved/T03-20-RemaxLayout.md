---
id: T03-20
nazev: Styly a skript mapy ve variantě REMAX West (RemaxLayout.astro)
soubory:
  - src/layouts/RemaxLayout.astro
akceptace: npx vitest run tests/davka-03/layouty.test.mjs -t "RemaxLayout" && npx vitest run tests/davka-02/remax-astro.test.mjs -t "RemaxLayout" && npm run check && npm run build:staging
zavisi_na: T03-19
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve variantě REMAX West se zobrazí mapa (výpis i detail) a formulář má jejich červené tlačítko.

Uprav `src/layouts/RemaxLayout.astro` dvěma změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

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
