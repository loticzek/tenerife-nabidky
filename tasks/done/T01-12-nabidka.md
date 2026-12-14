---
id: T01-12
nazev: Stránka detailu nabídky (nabidka.php, nový)
soubory:
  - public/nabidka.php
akceptace: npx vitest run tests/davka-01/nabidka-php.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Po sloučení dávky: klik na kartu otevře detail nabídky (nabidka.php?id=…); neznámé číslo ukáže „Nabídka nenalezena“ se stavem 404.

Vytvoř nový soubor `public/nabidka.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Detail nabídky: nabidka.php?id=<číslo nabídky Canarex>. Neznámé nebo chybné číslo = stránka 404.
declare(strict_types=1);

require_once __DIR__ . '/lib/canarex-data.php';
require_once __DIR__ . '/lib/nabidky-model.php';
require_once __DIR__ . '/lib/render-detail.php';
require_once __DIR__ . '/lib/sablona.php';

header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$id = $_GET['id'] ?? '';
$surova = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) ? tn_nabidka_surova((int) $id) : null;
$detail = $surova === null ? null : tn_detail($surova);
$sablona = __DIR__ . '/sablony/detail/index.html';

if ($detail === null) {
    http_response_code(404);
    echo tn_sablona($sablona, ['TITULEK' => 'Nabídka nenalezena', 'POPIS' => '', 'OBRAZEK' => ''], ['DETAIL' => tn_nenalezeno_html()]);
    return;
}

$titulek = $detail['titulek'] !== '' ? $detail['titulek'] : 'Nabídka ' . $detail['id'];
$popis = implode(' · ', array_filter([tn_cena($detail['cena']), tn_misto_text($detail), tn_parametry_text($detail)]));
echo tn_sablona($sablona, ['TITULEK' => $titulek, 'POPIS' => $popis, 'OBRAZEK' => $detail['foto']], ['DETAIL' => tn_detail_html($detail)]);
```

## Výsledek runneru

- čas: 2026-12-14 20:48:44
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.3
- větev: task/T01-12
- základ: main
- commit: 6118a7a280dfa24c95a2ea5c04d5a320269da085
- změněné soubory: public/nabidka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
