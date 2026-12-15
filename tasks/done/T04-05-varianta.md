---
id: T04-05
nazev: REMAX West jako výchozí varianta (varianta.php)
soubory:
  - public/lib/varianta.php
akceptace: npx vitest run tests/davka-04/vzhled.test.mjs -t "varianta.php" && npx vitest run tests/davka-02/varianta.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Web se otevře ve vzhledu REMAX West; přepínač na variantu Claude zůstává.

Uprav `public/lib/varianta.php`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `const TN_VARIANTA_VYCHOZI = 'claude';`)

```php
const TN_VARIANTA_VYCHOZI = 'claude';
```

tímto:

```php
const TN_VARIANTA_VYCHOZI = 'remax';
```

## Výsledek runneru

- čas: 2026-12-15 22:35:37
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-05
- základ: main
- commit: 853d24c306c2717d27adb82fbb21f39063e81195
- změněné soubory: public/lib/varianta.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
