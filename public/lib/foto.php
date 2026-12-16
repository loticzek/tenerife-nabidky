<?php
// Fotky nabídek přes náš server: foto.php stáhne fotku z úložiště API jednou, uloží ji do mezipaměti (složka „fotky“
// ve složce dat) a dál ji posílá odtud. Stáhnout jde jen fotka nabídky, která je v seznamu (žádné cizí adresy).
declare(strict_types=1);

require_once __DIR__ . '/canarex-data.php';
require_once __DIR__ . '/foto-velikost.php';
require_once __DIR__ . '/nabidky-model.php';

const TN_FOTO_TYPY = [IMAGETYPE_JPEG => 'image/jpeg', IMAGETYPE_PNG => 'image/png', IMAGETYPE_WEBP => 'image/webp'];
const TN_FOTO_MAX = 15728640;               // jedna fotka nejvýš 15 MB
const TN_FOTO_MEZIPAMET_MAX = 419430400;    // celá mezipaměť nejvýš 400 MB, pak se mažou nejstarší
const TN_FOTO_CHYBA_S = 600;                // po neúspěchu nový pokus nejdřív za 10 minut
const TN_FOTO_UKLID_S = 86400;

/** Původní adresa fotky $soubor nabídky $id, nebo '', když nabídka není v seznamu nebo fotku nemá. */
function tn_foto_zdroj(int $id, string $soubor, int $ted): string
{
    $hledana = 'foto.php?id=' . $id . '&f=' . $soubor;
    $najdi = function (array $nabidka) use ($hledana, $id): string {
        foreach (is_array($nabidka['obrazky'] ?? null) ? $nabidka['obrazky'] : [] as $obrazek) {
            $url = is_array($obrazek) ? ($obrazek['url'] ?? null) : null;
            if (tn_foto($url, $id) === $hledana) {
                return $url;
            }
        }
        return '';
    };
    foreach (tn_nabidky_surove($ted) ?? [] as $nabidka) {
        if (is_array($nabidka) && ($nabidka['index'] ?? null) === $id) {
            // Seznam má jen první fotku; ostatní jsou v detailu (z mezipaměti, obnovuje se jednou týdně).
            $url = $najdi($nabidka);
            return $url !== '' ? $url : $najdi(tn_nabidka_surova($id, $ted) ?? []);
        }
    }
    return '';
}

/** Obsah fotky z úložiště API, nebo false. S proměnnou TN_CANAREX_FIXTURE vrátí soubor foto.jpg ze složky testů. */
function tn_foto_stahni(string $url): string|false
{
    $fixture = getenv('TN_CANAREX_FIXTURE');
    if (is_string($fixture) && $fixture !== '') {
        return @file_get_contents(rtrim($fixture, '/\\') . '/foto.jpg');
    }
    if (!function_exists('curl_init')) {
        $kontext = stream_context_create(['http' => ['timeout' => 15, 'follow_location' => 0]]);
        return @file_get_contents($url, false, $kontext, 0, TN_FOTO_MAX + 1);
    }
    $data = '';
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_TIMEOUT => 15,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_WRITEFUNCTION => function ($ch, string $cast) use (&$data): int {
            $data .= $cast;
            return strlen($data) > TN_FOTO_MAX ? 0 : strlen($cast);
        },
    ]);
    $ok = curl_exec($ch);
    return $ok !== false && (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE) === 200 ? $data : false;
}

/**
 * Fotka k odeslání: ['cesta' => soubor v mezipaměti, 'typ' => MIME typ], nebo null (neznámá fotka, nebo se ji teď
 * nepodařilo stáhnout). Ukládá se jen skutečný obrázek JPEG, PNG nebo WebP. S $velikost (klíč TN_FOTO_VELIKOSTI) vrátí
 * zmenšenou fotku uloženou vedle původní; když zmenšit nejde, původní.
 *
 * @return array{cesta: string, typ: string}|null
 */
function tn_foto_nacti(int $id, string $soubor, int $ted, string $velikost = ''): ?array
{
    if ($velikost !== '') {
        $puvodni = isset(TN_FOTO_VELIKOSTI[$velikost]) ? tn_foto_nacti($id, $soubor, $ted) : null;
        if ($puvodni === null) {
            return null;
        }
        $mensi = $puvodni['cesta'] . '.' . $velikost . '.jpg';
        if (!is_file($mensi) && !tn_foto_zmensi($puvodni['cesta'], $mensi, TN_FOTO_VELIKOSTI[$velikost])) {
            return $puvodni;
        }
        $typ = TN_FOTO_TYPY[(int) (@getimagesize($mensi)[2] ?? 0)] ?? '';
        return $typ === '' ? $puvodni : ['cesta' => $mensi, 'typ' => $typ];
    }
    if ($id <= 0 || preg_match(TN_FOTO_SOUBOR, $soubor) !== 1) {
        return null;
    }
    $slozka = tn_data_dir() . '/fotky/' . $id;
    $cesta = $slozka . '/' . $soubor;
    if (is_file($cesta)) {
        $typ = TN_FOTO_TYPY[(int) (@getimagesize($cesta)[2] ?? 0)] ?? '';
        return $typ === '' ? null : ['cesta' => $cesta, 'typ' => $typ];
    }
    $chyba = $cesta . '.chyba';
    if (is_file($chyba) && $ted - (int) @filemtime($chyba) < TN_FOTO_CHYBA_S) {
        return null;
    }
    $url = tn_foto_zdroj($id, $soubor, $ted);
    if ($url === '' || (!is_dir($slozka) && !@mkdir($slozka, 0750, true) && !is_dir($slozka))) {
        return null;
    }
    $data = tn_foto_stahni($url);
    $typ = $data === false || strlen($data) > TN_FOTO_MAX ? '' : (TN_FOTO_TYPY[(int) (@getimagesizefromstring($data)[2] ?? 0)] ?? '');
    if ($typ === '') {
        @touch($chyba, $ted);
        return null;
    }
    $docasny = $cesta . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (@file_put_contents($docasny, $data) !== strlen($data) || !@rename($docasny, $cesta)) {
        @unlink($docasny);
        // Fotku mezitím mohl uložit souběžný požadavek.
        return is_file($cesta) ? ['cesta' => $cesta, 'typ' => $typ] : null;
    }
    @unlink($chyba);
    tn_foto_uklid_denne($ted);
    return ['cesta' => $cesta, 'typ' => $typ];
}

/** Úklid mezipaměti fotek nejvýš jednou denně (spouští ho uložení nové fotky). */
function tn_foto_uklid_denne(int $ted): void
{
    $slozka = tn_data_dir() . '/fotky';
    $znacka = $slozka . '/uklid.txt';
    if (is_file($znacka) && $ted - (int) @filemtime($znacka) < TN_FOTO_UKLID_S) {
        return;
    }
    @touch($znacka, $ted);
    $seznam = tn_nabidky_surove($ted);
    if ($seznam !== null) {
        tn_foto_uklid($slozka, array_map('intval', array_column($seznam, 'index')), TN_FOTO_MEZIPAMET_MAX);
    }
}

/**
 * Smaže fotky nabídek, které už nejsou v seznamu, a při překročení $max bajtů nejstarší fotky. Vrací počet smazaných.
 *
 * @param list<int> $zname čísla nabídek ze seznamu
 */
function tn_foto_uklid(string $slozka, array $zname, int $max): int
{
    $smazano = 0;
    $celkem = 0;
    $soubory = [];
    foreach (glob($slozka . '/*', GLOB_ONLYDIR) ?: [] as $slozkaNabidky) {
        $znama = in_array((int) basename($slozkaNabidky), $zname, true);
        foreach (glob($slozkaNabidky . '/*') ?: [] as $soubor) {
            if (!$znama) {
                $smazano += @unlink($soubor) ? 1 : 0;
                continue;
            }
            $velikost = (int) @filesize($soubor);
            $celkem += $velikost;
            $soubory[] = [(int) @filemtime($soubor), $soubor, $velikost];
        }
        if (!$znama) {
            @rmdir($slozkaNabidky);
        }
    }
    sort($soubory);
    foreach ($soubory as [, $soubor, $velikost]) {
        if ($celkem <= $max) {
            break;
        }
        if (@unlink($soubor)) {
            $celkem -= $velikost;
            $smazano++;
        }
    }
    return $smazano;
}
