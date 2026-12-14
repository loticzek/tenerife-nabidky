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
