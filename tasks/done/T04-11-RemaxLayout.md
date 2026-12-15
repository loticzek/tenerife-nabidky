---
id: T04-11
nazev: Kostra REMAX West s novým detailem (RemaxLayout.astro)
soubory:
  - src/layouts/RemaxLayout.astro
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "RemaxLayout" && npx vitest run tests/davka-02/remax-astro.test.mjs -t "RemaxLayout" && npx vitest run tests/davka-03/layouty.test.mjs
zavisi_na: T04-10
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Detail REMAX West dostane svůj vzhled a prohlížení fotek.

Přepiš celý soubor `src/layouts/RemaxLayout.astro` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Kostra varianty REMAX West (věrná kopie remax-west.cz): bílá stránka, hlavička s menu, modrý pruh s drobečkovou
// navigací a černá patička. Obsah (výpis, detail) a lištu „Varianta vzhledu“ vyplní PHP (místa %%TN_…%%).
import RemaxHeader from '../components/RemaxHeader.astro';
import RemaxFooter from '../components/RemaxFooter.astro';
import '../styles/brand.css';
import '../styles/zaklad.css';
import '../styles/nabidky.css';
import '../styles/prepinac.css';
import '../styles/mapa.css';
import '../styles/poptavka.css';
import '../styles/remax.css';
import '../styles/remax-vypis.css';
import '../styles/remax-detail.css';

interface Props {
  title: string;
  description?: string;
  image?: string;
  /** Poslední položka drobečkové navigace (Úvod > Nemovitosti > …). */
  drobecek: string;
  noindex?: boolean;
  /** Šablona pro PHP: místo %%TN_PREPINAC%% pro lištu „Varianta vzhledu“ (404 a ochrana údajů ji nemají). */
  prepinac?: boolean;
}

const { title, description = '', image = '', drobecek, noindex = false, prepinac = true } = Astro.props;
const isStaging = import.meta.env.TN_ENV === 'staging';
const robots = isStaging ? 'noindex,nofollow' : noindex ? 'noindex,follow' : 'index,follow';
const home = import.meta.env.BASE_URL;
---

<!doctype html>
<html lang="cs">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content={robots} />
    <title>{title}</title>
    {description && <meta name="description" content={description} />}
    <link rel="icon" href={`${home}favicon.svg`} type="image/svg+xml" />
    <meta name="theme-color" content="#ffffff" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="cs_CZ" />
    <meta property="og:title" content={title} />
    {description && <meta property="og:description" content={description} />}
    {image && <meta property="og:image" content={image} />}
    <script>
      import '../scripts/mapa.js';
      import '../scripts/galerie.js';
    </script>
  </head>
  <body class="rw">
    <a class="skip-link" href="#obsah">Přeskočit na obsah</a>
    {prepinac && '%%TN_PREPINAC%%'}
    <RemaxHeader drobecek={drobecek} />
    <main id="obsah">
      <slot />
    </main>
    <RemaxFooter />
  </body>
</html>
```

## Výsledek runneru

- čas: 2026-12-15 22:39:20
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T04-11
- základ: task/T04-10
- commit: f38151a6a3a9e845b39d8f00fb9b23efce84b914
- změněné soubory: src/layouts/RemaxLayout.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
