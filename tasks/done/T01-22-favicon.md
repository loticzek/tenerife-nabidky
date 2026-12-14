---
id: T01-22
nazev: Ikona webu (favicon.svg, převzato z RSH)
soubory:
  - public/favicon.svg
akceptace: npx vitest run tests/davka-01/staging-skripty.test.mjs -t "favicon"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ikona v záložce prohlížeče stejná jako na RSH (modrý domek s hvězdou).

Vytvoř nový soubor `public/favicon.svg` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0043ff"/><path d="M14 32 32 16l18 16v18H14z" fill="none" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/><path d="M32 27l2.6 5.3 5.9.9-4.3 4.1 1 5.8L32 40.3l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" fill="#ffffff"/></svg>
```

## Výsledek runneru

- čas: 2026-12-14 20:53:23
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.2
- větev: task/T01-22
- základ: main
- commit: afae91eedb8dad366abcf40e30c257773eab96b4
- změněné soubory: public/favicon.svg
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
