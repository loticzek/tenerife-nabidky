<?php
// Vstup do správy poptávek (jen pro přihlášené, převzato z RSH). Logika je v lib/sprava.php.
declare(strict_types=1);

// Chyby PHP nikdy do odpovědi (cesty na serveru); zápis do logu hostingu zůstává.
ini_set('display_errors', '0');

require_once dirname(__DIR__) . '/lib/canarex-data.php';
require_once dirname(__DIR__) . '/lib/sprava.php';

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");

// Nastavení poptávek, hashe hesel a klíč propojení se správou RSH jsou jen na serveru (nahrává nasazovací sada), nikdy v gitu.
// Proměnná TN_SPRAVA_CONFIG jen pro testy (jeden soubor s celým nastavením).
$config = [];
$testy = getenv('TN_SPRAVA_CONFIG');
$soubory = is_string($testy) && $testy !== ''
    ? [$testy]
    : [dirname(__DIR__) . '/lib/poptavka-config.php', dirname(__DIR__) . '/lib/sprava-config.php', dirname(__DIR__) . '/lib/propojeni-config.php'];
foreach ($soubory as $soubor) {
    $nactene = is_file($soubor) ? require $soubor : null;
    if (is_array($nactene)) {
        $config = array_merge($config, $nactene);
    }
}
if (!isset($config['dir'])) {
    $config['dir'] = tn_data_dir() . '/poptavky';
}

[$stav, $hlavicky, $telo] = tn_sprava_zpracuj($_SERVER, $_GET, $_POST, $_COOKIE, $config, time());
http_response_code($stav);
foreach ($hlavicky as $hlavicka) {
    header($hlavicka);
}
echo $telo;
