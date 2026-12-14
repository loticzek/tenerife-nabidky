---
id: T01-17
nazev: Patička webu (SiteFooter.astro, převzato z RSH)
soubory:
  - src/components/SiteFooter.astro
akceptace: npx vitest run tests/davka-01/komponenty.test.mjs -t "SiteFooter" && npm run check
edit_format: whole
max_pokusu: 2
zavisi_na: T01-16
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Patička jako na RSH (logo, adresa a e-mail kanceláře REMAX West, provozovatel) a věta „Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.“

Vytvoř nový soubor `src/components/SiteFooter.astro` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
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
  </div>
</footer>

<style>
  .site-footer {
    padding: clamp(2rem, 5vw, 3.5rem) 0;
    border-top: 3px solid var(--accent-red);
    background: var(--paper);
    color: var(--ink);
    font-size: 0.9375rem;
  }

  .footer-inner {
    display: grid;
    grid-template-columns: minmax(0, 18rem) 1fr;
    gap: 1.5rem 2.5rem;
    align-items: start;
  }

  .footer-logo {
    width: 100%;
    max-width: 18rem;
    height: auto;
  }

  .footer-office {
    display: grid;
    gap: 0.125rem;
    font-style: normal;
  }

  .footer-name {
    font-weight: 700;
  }

  .footer-office a {
    width: fit-content;
    color: var(--ink);
  }

  .footer-partner {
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
</style>
```

## Výsledek runneru

- čas: 2026-12-14 20:51:21
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T01-17
- základ: task/T01-16
- commit: 8224ec1bed7f007ff33831a28026dd5d4ef89a52
- změněné soubory: src/components/SiteFooter.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
