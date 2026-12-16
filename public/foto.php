<?php
// Fotka nabídky z mezipaměti na našem serveru: foto.php?id=<číslo nabídky>&f=<soubor>, volitelně
// &v=karta|detail|velka pro zmenšenou fotku. Logika je v lib/foto.php.
declare(strict_types=1);

// Chyby PHP nikdy do odpovědi (poškodily by obrázek); zápis do logu hostingu zůstává.
ini_set('display_errors', '0');

require_once __DIR__ . '/lib/foto.php';

header('X-Content-Type-Options: nosniff');

$id = $_GET['id'] ?? '';
$soubor = $_GET['f'] ?? '';
$velikost = $_GET['v'] ?? '';
$foto = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) === 1 && is_string($soubor) && is_string($velikost)
    ? tn_foto_nacti((int) $id, $soubor, time(), $velikost)
    : null;
if ($foto === null) {
    http_response_code(404);
    header('Cache-Control: no-store');
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Fotka není k dispozici.';
    return;
}

// Jméno souboru je u každé fotky jiné, obsah se proto nemění a prohlížeč ji může držet 30 dní.
$etag = '"' . $id . '-' . $soubor . ($velikost !== '' ? '-' . $velikost : '') . '"';
header('Cache-Control: public, max-age=2592000, immutable');
header('ETag: ' . $etag);
if (($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag) {
    http_response_code(304);
    return;
}
header('Content-Type: ' . $foto['typ']);
header('Content-Length: ' . filesize($foto['cesta']));
readfile($foto['cesta']);
