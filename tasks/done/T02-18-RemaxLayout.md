---
id: T02-18
nazev: Kostra stránky REMAX West (RemaxLayout.astro, nový)
soubory:
  - src/layouts/RemaxLayout.astro
akceptace: npx vitest run tests/davka-02/remax-astro.test.mjs -t "RemaxLayout" && npm run check
zavisi_na: T02-17
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Společná kostra stránek varianty REMAX West (lišta, hlavička, obsah, patička).

Vytvoř nový soubor `src/layouts/RemaxLayout.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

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
import '../styles/remax.css';
import '../styles/remax-vypis.css';

interface Props {
  title: string;
  description?: string;
  image?: string;
  /** Poslední položka drobečkové navigace (Úvod > Nemovitosti > …). */
  drobecek: string;
}

const { title, description = '', image = '', drobecek } = Astro.props;
const isStaging = import.meta.env.TN_ENV === 'staging';
const robots = isStaging ? 'noindex,nofollow' : 'index,follow';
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
  </head>
  <body class="rw">
    <a class="skip-link" href="#obsah">Přeskočit na obsah</a>
    %%TN_PREPINAC%%
    <RemaxHeader drobecek={drobecek} />
    <main id="obsah">
      <slot />
    </main>
    <RemaxFooter />
  </body>
</html>
```

## Výsledek runneru

- čas: 2026-12-14 22:26:06
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T02-18
- základ: task/T02-17
- commit: 087e0a3ee2635cb26676310dbea59c63c8be3bec
- změněné soubory: src/layouts/RemaxLayout.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
