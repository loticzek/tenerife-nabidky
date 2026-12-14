---
id: T01-16
nazev: Hlavička webu (SiteHeader.astro, převzato z RSH)
soubory:
  - src/components/SiteHeader.astro
akceptace: npx vitest run tests/davka-01/komponenty.test.mjs -t "SiteHeader" && npm run check
edit_format: whole
max_pokusu: 2
zavisi_na: T01-15
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Hlavička: „Nemovitosti na Tenerife“ (pracovní název), logo REMAX West, odkazy Nabídky a Kontakt.

Vytvoř nový soubor `src/components/SiteHeader.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Převzato z realitnisuperhrdina a upraveno: pracovní název webu, logo REMAX West z data/brand, navigace webu nabídek.
import logo from '../../data/brand/remax-west-logo-240.png';

const home = import.meta.env.BASE_URL;
---

<header class="site-header">
  <div class="wrap">
    <div class="header-id">
      <a class="brand" href={home}>Nemovitosti na Tenerife</a>
      <img class="header-logo" src={logo.src} alt="REMAX West" width="240" height="106" decoding="async" />
    </div>
    <nav class="site-nav" aria-label="Hlavní navigace">
      <ul>
        <li><a href={home}>Nabídky</a></li>
        <li><a href="#kontakt">Kontakt</a></li>
      </ul>
    </nav>
  </div>
</header>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 20;
    border-bottom: 1px solid var(--line);
    background: var(--paper);
  }

  .site-header .wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 4rem;
  }

  .header-id {
    display: flex;
    align-items: center;
    gap: 1rem;
    min-width: 0;
  }

  .brand {
    color: var(--ink);
    font-weight: 700;
    text-decoration: none;
  }

  .header-logo {
    display: block;
    width: auto;
    height: 1.75rem;
    padding-left: 1rem;
    border-left: 2px solid var(--line);
  }

  .site-nav ul {
    display: flex;
    gap: 1.25rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .site-nav a {
    color: var(--ink);
    font-size: 0.9375rem;
    font-weight: 600;
    text-decoration: none;
  }

  .site-nav a:hover {
    text-decoration: underline;
  }

  @media (max-width: 30rem) {
    .header-id {
      gap: 0.5rem;
    }

    .brand {
      font-size: 0.9375rem;
      line-height: 1.2;
    }

    .header-logo {
      height: 1.25rem;
      padding-left: 0.5rem;
    }

    .site-nav ul {
      gap: 0.75rem;
    }
  }
</style>
```

## Výsledek runneru

- čas: 2026-12-14 20:50:49
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T01-16
- základ: task/T01-15
- commit: 90e4c203883482c7ee454747974106af86dd6e2a
- změněné soubory: src/components/SiteHeader.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
