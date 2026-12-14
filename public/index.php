<?php
// Výpis nabídek (úvodní stránka). Šablonu vzhledu dělá Astro (sablony/vypis/index.html), data a HTML výpisu PHP.
declare(strict_types=1);

require_once __DIR__ . '/lib/canarex-data.php';
require_once __DIR__ . '/lib/nabidky-model.php';
require_once __DIR__ . '/lib/nabidky-filtr.php';
require_once __DIR__ . '/lib/render-vypis.php';
require_once __DIR__ . '/lib/sablona.php';
require_once __DIR__ . '/lib/render-remax-vypis.php';
require_once __DIR__ . '/lib/varianta.php';

header('Content-Type: text/html; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$surove = tn_nabidky_surove();
$polozky = $surove === null ? null : array_values(array_filter(array_map('tn_polozka', $surove)));
if ($polozky === null) {
    http_response_code(503);
    header('Retry-After: 600');
}
// Varianta vzhledu (Claude, nebo REMAX West) z adresy nebo cookie; přepínač nad hlavičkou zachová filtry.
$varianta = tn_varianta_z_pozadavku();
$p = tn_parametry($_GET);
$remax = $varianta === 'remax';
echo tn_sablona(__DIR__ . ($remax ? '/sablony/vypis-remax/index.html' : '/sablony/vypis/index.html'), [], [
    'VYPIS' => $remax ? tn_remax_vypis_html($polozky, $p) : tn_vypis_html($polozky, $p),
    'PREPINAC' => tn_prepinac_html($varianta, './' . tn_dotaz($p)),
]);
