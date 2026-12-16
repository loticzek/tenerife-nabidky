---
id: T06-04
nazev: Správný odkaz na nabídku v e-mailu (poptavka.php)
soubory:
  - public/poptavka.php
akceptace: npx vitest run tests/davka-06/cesta-hostingu.test.mjs -t "poptavka.php" && npx vitest run tests/davka-03/poptavka-php.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Odkaz na nabídku v e-mailu s poptávkou otevře správnou stránku.

Uprav `public/poptavka.php`, počet změn níže: 1. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `$slozka = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');`)

```php
$slozka = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');
```

tímto:

```php
// Cesta z adresy, kterou otevřel prohlížeč: do SCRIPT_NAME přidává FORPSI složku navíc (/staging/…).
$cesta = (string) parse_url((string) ($_SERVER['REQUEST_URI'] ?? ''), PHP_URL_PATH);
if (preg_match('#^(?:/[A-Za-z0-9_.-]+)*/poptavka\.php$#', $cesta) !== 1) {
    $cesta = (string) ($_SERVER['SCRIPT_NAME'] ?? '/');
}
$slozka = rtrim(str_replace('\\', '/', dirname($cesta)), '/');
```

## Výsledek runneru

- čas: 2026-12-16 10:34:27
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T06-04
- základ: main
- commit: 72430cfcd29389f7d97256cc8f62b777b288477c
- změněné soubory: public/poptavka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
