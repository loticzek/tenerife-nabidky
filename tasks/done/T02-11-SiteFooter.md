---
id: T02-11
nazev: Patička za Roberta osobně (SiteFooter.astro)
soubory:
  - src/components/SiteFooter.astro
akceptace: npx vitest run tests/davka-02/claude-robert.test.mjs -t "SiteFooter Robert" && npx vitest run tests/davka-01/komponenty.test.mjs -t "SiteFooter" && npm run check
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve variantě Claude je v patičce Robert Benoni, e-mail a věta o CanarexReal; bez loga, adresy a provozovatele REMAX West.

Uprav `src/components/SiteFooter.astro` třemi změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (20 řádků) (kotva: `        Ochranná známka REMAX West je provozována společností BeDeko s.r.o., IČ 28703456, se sídlem Nejdek, náměstí Karla IV. 155, 362 21, zapsanou v obchodním rejstříku vedeném Krajským soudem v Plzni, oddíl C, vložka 31224; součást sítě realitních kanceláří REMAX v České republice.`)

```astro
// Převzato z realitnisuperhrdina a upraveno: kotva #kontakt, věta o spolupráci s CanarexReal, bez lišty cookies a odkazu
// na stránku o údajích (web zatím žádné osobní údaje nesbírá; doplní se s formulářem).
import logo from '../../data/brand/remax-west-logo-dynamic-720.png';
---

<footer class="site-footer" id="kontakt">
  <div class="wrap footer-inner">
    <img class="footer-logo" src={logo.src} alt="REMAX West" width="720" height="220" loading="lazy" decoding="async" />
    <div class="footer-text">
      <address class="footer-office">
        <span class="footer-name">REMAX West</span>
        <span>náměstí Karla IV. 157, 362 21 Nejdek</span>
        <a href="mailto:west@re-max.cz">west@re-max.cz</a>
      </address>
      <p class="footer-partner">Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.</p>
      <p class="footer-operator">
        Ochranná známka REMAX West je provozována společností BeDeko s.r.o., IČ 28703456, se sídlem Nejdek, náměstí Karla IV. 155, 362 21, zapsanou v obchodním rejstříku vedeném Krajským soudem v Plzni, oddíl C, vložka 31224; součást sítě realitních kanceláří REMAX v České republice.
      </p>
      <p class="footer-ownership">Každá kancelář je samostatně vlastněna a provozována.</p>
    </div>
```

tímto:

```astro
// Převzato z realitnisuperhrdina a upraveno: varianta Claude vystupuje za Roberta osobně (bez loga a údajů kanceláře
// REMAX West), kontakt zatím e-mail kanceláře, věta o CanarexReal; bez lišty cookies (web zatím nesbírá osobní údaje).
---

<footer class="site-footer" id="kontakt">
  <div class="wrap footer-inner">
    <address class="footer-office">
      <span class="footer-name">Robert Benoni</span>
      <span>Nemovitosti na Tenerife</span>
      <a href="mailto:west@re-max.cz">west@re-max.cz</a>
    </address>
    <p class="footer-partner">Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.</p>
```

2) Nahraď blok (9 řádků) (kotva: `    grid-template-columns: minmax(0, 18rem) 1fr;`)

```astro
    grid-template-columns: minmax(0, 18rem) 1fr;
    gap: 1.5rem 2.5rem;
    align-items: start;
  }

  .footer-logo {
    width: 100%;
    max-width: 18rem;
    height: auto;
```

tímto:

```astro
    gap: 1rem;
```

3) Nahraď blok (22 řádků) (kotva: `  @media (max-width: 40rem) {`)

```astro
    margin: 1rem 0 0;
    font-weight: 600;
  }

  .footer-operator {
    max-width: 60ch;
    margin: 0.75rem 0 0;
    color: var(--muted);
    font-size: 0.8125rem;
    line-height: 1.5;
  }

  .footer-ownership {
    margin: 0.75rem 0 0;
    font-weight: 600;
  }

  @media (max-width: 40rem) {
    .footer-inner {
      grid-template-columns: 1fr;
    }
  }
```

tímto:

```astro
    margin: 0;
    font-weight: 600;
  }
```

## Výsledek runneru

- čas: 2026-12-14 22:21:36
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.9
- větev: task/T02-11
- základ: main
- commit: 360fdf2268dca98eaa01425b28ed425437b5ae2f
- změněné soubory: src/components/SiteFooter.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
