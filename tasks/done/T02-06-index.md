---
id: T02-06
nazev: Úvodní stránka podle zvolené varianty (index.php)
soubory:
  - public/index.php
akceptace: npx vitest run tests/davka-02/stranky-php.test.mjs -t "index.php varianty" && npx vitest run tests/davka-01/index-php.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Po sloučení dávky: nahoře lišta „Varianta vzhledu“; po kliknutí na „REMAX West“ se výpis ukáže jako na remax-west.cz.

Uprav `public/index.php` dvěma změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `require_once __DIR__ . '/lib/sablona.php';`)

```php
require_once __DIR__ . '/lib/sablona.php';
```

tímto:

```php
require_once __DIR__ . '/lib/sablona.php';
require_once __DIR__ . '/lib/render-remax-vypis.php';
require_once __DIR__ . '/lib/varianta.php';
```

2) Nahraď řádek (kotva: `echo tn_sablona(__DIR__ . '/sablony/vypis/index.html', [], ['VYPIS' => tn_vypis_html($polozky, tn_parametry($_GET))]);`)

```php
echo tn_sablona(__DIR__ . '/sablony/vypis/index.html', [], ['VYPIS' => tn_vypis_html($polozky, tn_parametry($_GET))]);
```

tímto:

```php
// Varianta vzhledu (Claude, nebo REMAX West) z adresy nebo cookie; přepínač nad hlavičkou zachová filtry.
$varianta = tn_varianta_z_pozadavku();
$p = tn_parametry($_GET);
$remax = $varianta === 'remax';
echo tn_sablona(__DIR__ . ($remax ? '/sablony/vypis-remax/index.html' : '/sablony/vypis/index.html'), [], [
    'VYPIS' => $remax ? tn_remax_vypis_html($polozky, $p) : tn_vypis_html($polozky, $p),
    'PREPINAC' => tn_prepinac_html($varianta, './' . tn_dotaz($p)),
]);
```

## Výsledek runneru

- čas: 2026-12-14 22:18:44
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T02-06
- základ: main
- commit: e9c1d49d506c44060b39c9512469d1066bbd14a1
- změněné soubory: public/index.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
