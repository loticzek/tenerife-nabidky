---
id: T03-22
nazev: Provozovatel a ochrana údajů v patičce varianty Claude (SiteFooter.astro)
soubory:
  - src/components/SiteFooter.astro
akceptace: npx vitest run tests/davka-03/ochrana-paticky.test.mjs -t "SiteFooter" && npx vitest run tests/davka-01/komponenty.test.mjs -t "SiteFooter" && npx vitest run tests/davka-02/claude-robert.test.mjs -t "SiteFooter" && npm run check
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** V patičce varianty Claude řádek „Provozovatel webu: BeDeko s.r.o., IČ 28703456 · Ochrana osobních údajů“.

Uprav `src/components/SiteFooter.astro` třemi změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `// REMAX West), kontakt zatím e-mail kanceláře, věta o CanarexReal; bez lišty cookies (web zatím nesbírá osobní údaje).`)

```astro
// REMAX West), kontakt zatím e-mail kanceláře, věta o CanarexReal; bez lišty cookies (web zatím nesbírá osobní údaje).
```

tímto:

```astro
// REMAX West), kontakt zatím e-mail kanceláře, věta o CanarexReal, provozovatel webu a odkaz na ochranu osobních údajů.
// Bez lišty cookies: web používá jen nezbytnou cookie s volbou varianty vzhledu.
const home = import.meta.env.BASE_URL;
```

2) Nahraď řádek (kotva: `    <p class="footer-partner">Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.</p>`)

```astro
    <p class="footer-partner">Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.</p>
```

tímto:

```astro
    <p class="footer-partner">Nabídky nemovitostí na Tenerife ve spolupráci s CanarexReal.</p>
    <p class="footer-provozovatel">
      Provozovatel webu: BeDeko s.r.o., IČ 28703456 · <a href={`${home}ochrana-osobnich-udaju/`}>Ochrana osobních údajů</a>
    </p>
```

3) Nahraď blok (3 řádky) (kotva: `    margin: 1rem 0 0;`)

```astro
    margin: 1rem 0 0;
    font-weight: 600;
  }
```

tímto:

```astro
    margin: 1rem 0 0;
    font-weight: 600;
  }

  .footer-provozovatel {
    margin: 0;
    color: var(--muted);
    font-size: 0.875rem;
  }

  .footer-provozovatel a {
    color: var(--ink);
  }
```

## Výsledek runneru

- čas: 2026-12-15 20:12:39
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.7
- větev: task/T03-22
- základ: main
- commit: 09a1b37a89d992ca9a4edf120af3060ff8653bfb
- změněné soubory: src/components/SiteFooter.astro
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
