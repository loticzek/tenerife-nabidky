---
id: T06-01
nazev: Cookie správy bez cesty (sprava-prihlaseni.php)
soubory:
  - public/lib/sprava-prihlaseni.php
akceptace: npx vitest run tests/davka-06/cesta-hostingu.test.mjs -t "sprava-prihlaseni.php" && npx vitest run tests/davka-04/sprava-prihlaseni.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Po přechodu z realitnisuperhrdina.cz zůstane Robert ve správě poptávek přihlášený.

Uprav `public/lib/sprava-prihlaseni.php`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `/** Hlavička Set-Cookie pro relaci; prázdný token cookie smaže. */`)

```php
/** Hlavička Set-Cookie pro relaci; prázdný token cookie smaže. */
function tn_sprava_cookie(string $token, string $cesta): string
{
    return 'Set-Cookie: tn_sprava=' . $token . '; Path=' . $cesta . '; HttpOnly; Secure; SameSite=Strict'
```

tímto:

```php
/**
 * Hlavička Set-Cookie pro relaci; prázdný token cookie smaže. Bez Path: prohlížeč použije složku správy z adresy, kterou
 * sám otevřel. Cesta podle SCRIPT_NAME nejde, FORPSI do ní přidává složku navíc (/staging/…) a cookie by se neposílala.
 */
function tn_sprava_cookie(string $token): string
{
    return 'Set-Cookie: tn_sprava=' . $token . '; HttpOnly; Secure; SameSite=Strict'
```

## Výsledek runneru

- čas: 2026-12-16 10:32:55
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.3
- větev: task/T06-01
- základ: main
- commit: bf378530ddc0858c9ce447bb2bbacbc0a032e2ad
- změněné soubory: public/lib/sprava-prihlaseni.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
