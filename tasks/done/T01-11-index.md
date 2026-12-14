---
id: T01-11
nazev: Úvodní stránka s výpisem nabídek (index.php, nový)
soubory:
  - public/index.php
akceptace: npx vitest run tests/davka-01/index-php.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Po sloučení dávky: úvodní stránka webu ukazuje nabídky z Canarex s filtry a stránkováním; když data nejsou, napíše „Nabídky se teď nepodařilo načíst“.

Vytvoř nový soubor `public/index.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Výpis nabídek (úvodní stránka). Šablonu vzhledu dělá Astro (sablony/vypis/index.html), data a HTML výpisu PHP.
declare(strict_types=1);

require_once __DIR__ . '/lib/canarex-data.php';
require_once __DIR__ . '/lib/nabidky-model.php';
require_once __DIR__ . '/lib/nabidky-filtr.php';
require_once __DIR__ . '/lib/render-vypis.php';
require_once __DIR__ . '/lib/sablona.php';

header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$surove = tn_nabidky_surove();
$polozky = $surove === null ? null : array_values(array_filter(array_map('tn_polozka', $surove)));
if ($polozky === null) {
    http_response_code(503);
    header('Retry-After: 600');
}
echo tn_sablona(__DIR__ . '/sablony/vypis/index.html', [], ['VYPIS' => tn_vypis_html($polozky, tn_parametry($_GET))]);
```

## Výsledek runneru

- čas: 2026-12-14 20:48:27
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.3
- větev: task/T01-11
- základ: main
- commit: 4300d001f63801cc502c125327808c94a910a65d
- změněné soubory: public/index.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
