---
id: T04-15
nazev: Patička Claude bez CanarexReal (SiteFooter.astro)
soubory:
  - src/components/SiteFooter.astro
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "SiteFooter" && npx vitest run tests/davka-01/komponenty.test.mjs -t "SiteFooter" && npx vitest run tests/davka-02/claude-robert.test.mjs -t "SiteFooter" && npx vitest run tests/davka-03/ochrana-paticky.test.mjs -t "SiteFooter"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** V patičce varianty Claude už není věta o CanarexReal.

Přepiš celý soubor `src/components/SiteFooter.astro` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```astro
---
// Převzato z realitnisuperhrdina a upraveno: varianta Claude vystupuje za Roberta osobně (bez loga a údajů kanceláře
// REMAX West), kontakt zatím e-mail kanceláře, provozovatel webu a odkaz na ochranu osobních údajů.
// Bez lišty cookies: web používá jen nezbytnou cookie s volbou varianty vzhledu.
const home = import.meta.env.BASE_URL;
---

<footer class="site-footer" id="kontakt">
  <div class="wrap footer-inner">
    <address class="footer-office">
      <span class="footer-name">Robert Benoni</span>
      <span>Nemovitosti na Tenerife</span>
      <a href="mailto:west@re-max.cz">west@re-max.cz</a>
    </address>
    <p class="footer-provozovatel">
      Provozovatel webu: BeDeko s.r.o., IČ 28703456 · <a href={`${home}ochrana-osobnich-udaju/`}>Ochrana osobních údajů</a>
    </p>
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
    gap: 1rem;
    align-items: start;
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

  .footer-provozovatel {
    margin: 0;
    color: var(--muted);
    font-size: 0.875rem;
  }

  .footer-provozovatel a {
    color: var(--ink);
  }

</style>
```

## Výsledek runneru

- čas: 2026-12-15 22:41:17
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T04-15
- základ: main
- commit: b2b86ec7d01e0979e551d19c90b09187448959f3
- změněné soubory: src/components/SiteFooter.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
