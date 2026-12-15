---
id: T04-08
nazev: Vlastní detail varianty REMAX West (nabidka.php)
soubory:
  - public/nabidka.php
akceptace: npx vitest run tests/davka-04/nabidka-php.test.mjs && npx vitest run tests/davka-01/nabidka-php.test.mjs && npx vitest run tests/davka-02/stranky-php.test.mjs && npx vitest run tests/davka-03/nabidka-php.test.mjs
zavisi_na: T04-07
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Detail nabídky ve variantě REMAX West má rozložení jako remax-west.cz; náhled při sdílení ukáže fotku.

Přepiš celý soubor `public/nabidka.php` přesně tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Detail nabídky: nabidka.php?id=<číslo nabídky Canarex>. Neznámé nebo chybné číslo = stránka 404.
declare(strict_types=1);

require_once __DIR__ . '/lib/canarex-data.php';
require_once __DIR__ . '/lib/nabidky-model.php';
require_once __DIR__ . '/lib/render-detail.php';
require_once __DIR__ . '/lib/render-poptavka.php';
require_once __DIR__ . '/lib/render-remax-detail.php';
require_once __DIR__ . '/lib/sablona.php';
require_once __DIR__ . '/lib/varianta.php';

header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$id = $_GET['id'] ?? '';
$surova = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) ? tn_nabidka_surova((int) $id) : null;
$detail = $surova === null ? null : tn_detail($surova);
// Varianta vzhledu (Claude, nebo REMAX West) z adresy nebo cookie; REMAX West má vlastní rozložení detailu.
$varianta = tn_varianta_z_pozadavku();
$remax = $varianta === 'remax';
$sablona = __DIR__ . ($remax ? '/sablony/detail-remax/index.html' : '/sablony/detail/index.html');
$prepinac = tn_prepinac_html($varianta, $detail === null ? './' : 'nabidka.php?id=' . $detail['id']);

if ($detail === null) {
    http_response_code(404);
    echo tn_sablona($sablona, ['TITULEK' => 'Nabídka nenalezena', 'POPIS' => '', 'OBRAZEK' => ''], ['DETAIL' => $remax ? '<div class="rw-obal rd-nenalezeno">' . tn_nenalezeno_html() . '</div>' : tn_nenalezeno_html(), 'PREPINAC' => $prepinac]);
    return;
}

$titulek = $detail['titulek'] !== '' ? $detail['titulek'] : 'Nabídka ' . $detail['id'];
$popis = implode(' · ', array_filter([tn_cena($detail['cena']), tn_misto_text($detail), tn_parametry_text($detail)]));
// Náhled při sdílení potřebuje celou adresu fotky (foto.php na tomto webu).
$host = is_string($_SERVER['HTTP_HOST'] ?? null) ? $_SERVER['HTTP_HOST'] : '';
$https = !in_array($_SERVER['HTTPS'] ?? '', ['', 'off'], true);
$slozka = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');
$obrazek = $detail['foto'] !== '' && preg_match('/^[A-Za-z0-9.-]+(?::\d{1,5})?$/', $host) === 1
    ? ($https ? 'https' : 'http') . '://' . $host . $slozka . '/' . $detail['foto']
    : '';
$vysledek = tn_poptavka_vysledek($_GET['poptavka'] ?? null);
$html = $remax ? tn_remax_detail_html($detail, time(), $vysledek) : tn_detail_html($detail, time(), $vysledek);
echo tn_sablona($sablona, ['TITULEK' => $titulek, 'POPIS' => $popis, 'OBRAZEK' => $obrazek], ['DETAIL' => $html, 'PREPINAC' => $prepinac]);
```

## Výsledek runneru

- čas: 2026-12-15 22:37:27
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T04-08
- základ: task/T04-07
- commit: 572f6160edefac48db6513e9764e38d7c65b2743
- změněné soubory: public/nabidka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
