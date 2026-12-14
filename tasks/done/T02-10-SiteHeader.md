---
id: T02-10
nazev: Hlavička za Roberta osobně (SiteHeader.astro)
soubory:
  - src/components/SiteHeader.astro
akceptace: npx vitest run tests/davka-02/claude-robert.test.mjs -t "SiteHeader Robert" && npx vitest run tests/davka-01/komponenty.test.mjs -t "SiteHeader" && npm run check
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve variantě Claude je v hlavičce „Robert Benoni / Nemovitosti na Tenerife“ místo loga REMAX West.

Uprav `src/components/SiteHeader.astro` čtyřmi změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (2 řádky) (kotva: `// Převzato z realitnisuperhrdina a upraveno: pracovní název webu, logo REMAX West z data/brand, navigace webu nabídek.`)

```astro
// Převzato z realitnisuperhrdina a upraveno: pracovní název webu, logo REMAX West z data/brand, navigace webu nabídek.
import logo from '../../data/brand/remax-west-logo-240.png';
```

tímto:

```astro
// Převzato z realitnisuperhrdina a upraveno: varianta Claude vystupuje za Roberta osobně (bez loga REMAX), navigace webu nabídek.
```

2) Nahraď blok (4 řádky) (kotva: `      <img class="header-logo" src={logo.src} alt="REMAX West" width="240" height="106" decoding="async" />`)

```astro
    <div class="header-id">
      <a class="brand" href={home}>Nemovitosti na Tenerife</a>
      <img class="header-logo" src={logo.src} alt="REMAX West" width="240" height="106" decoding="async" />
    </div>
```

tímto:

```astro
    <a class="brand" href={home}>
      <span class="brand-jmeno">Robert Benoni</span>
      <span class="brand-podtitul">Nemovitosti na Tenerife</span>
    </a>
```

3) Nahraď blok (19 řádků) (kotva: `    border-left: 2px solid var(--line);`)

```astro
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
```

tímto:

```astro
  .brand {
    display: grid;
    min-width: 0;
    color: var(--ink);
    line-height: 1.2;
    text-decoration: none;
  }

  .brand-jmeno {
    font-size: 1.0625rem;
    font-weight: 700;
  }

  .brand-podtitul {
    color: var(--muted);
    font-size: 0.8125rem;
    font-weight: 600;
```

4) Nahraď blok (12 řádků) (kotva: `      font-size: 0.9375rem;`)

```astro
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
```

tímto:

```astro
    .brand-jmeno {
      font-size: 0.9375rem;
```

## Výsledek runneru

- čas: 2026-12-14 22:20:40
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T02-10
- základ: main
- commit: 37a8b38cacaf4bb4f4eb1ab91a4e7d0d702ebde0
- změněné soubory: src/components/SiteHeader.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
