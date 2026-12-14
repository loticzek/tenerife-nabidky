---
id: T01-18
nazev: Společná kostra stránek (BaseLayout.astro, nový)
soubory:
  - src/layouts/BaseLayout.astro
akceptace: npx vitest run tests/davka-01/komponenty.test.mjs -t "BaseLayout" && npm run check
edit_format: whole
max_pokusu: 2
zavisi_na: T01-17
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Všechny stránky mají stejnou hlavičku, patičku, styly a na stagingu „noindex“.

Vytvoř nový soubor `src/layouts/BaseLayout.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Společná kostra stránek: hlavička HTML, brand, hlavička a patička webu. Výpis a detail plní PHP (místa %%TN_…%%).
import SiteHeader from '../components/SiteHeader.astro';
import SiteFooter from '../components/SiteFooter.astro';
import '../styles/brand.css';
import '../styles/zaklad.css';
import '../styles/nabidky.css';

interface Props {
  title: string;
  description?: string;
  image?: string;
  noindex?: boolean;
}

const { title, description = '', image = '', noindex = false } = Astro.props;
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
    <meta name="theme-color" content="#f7f5ee" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="cs_CZ" />
    <meta property="og:title" content={title} />
    {description && <meta property="og:description" content={description} />}
    {image && <meta property="og:image" content={image} />}
  </head>
  <body>
    <a class="skip-link" href="#obsah">Přeskočit na obsah</a>
    <SiteHeader />
    <main id="obsah">
      <slot />
    </main>
    <SiteFooter />
  </body>
</html>
```

## Výsledek runneru

- čas: 2026-12-14 20:51:50
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T01-18
- základ: task/T01-17
- commit: 633e6df5550104a818e53e566faeed6071fd09b5
- změněné soubory: src/layouts/BaseLayout.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
