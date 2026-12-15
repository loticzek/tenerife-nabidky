<?php
// Převod položek z API Canarex na jednotný tvar pro web (výpis i detail). Jen čtení polí, žádná síť.
declare(strict_types=1);

require_once __DIR__ . '/bez-partnera.php';

const TN_STAVY = [1 => 'na-prodej', 2 => 'prodano', 3 => 'rezervovano'];
const TN_FOTO_PREFIX = 'https://media.canarexreal.com/';
const TN_FOTO_SOUBOR = '/^[A-Za-z0-9][A-Za-z0-9_-]{0,100}\.(?:jpe?g|png|webp)$/i';

// Sjednocení různých zápisů téže lokality (klíč = malá písmena bez diakritiky a interpunkce).
const TN_LOKALITY_ALIASES = [
    'playa de las americas' => 'Playa de las Américas',
    'playa de las america' => 'Playa de las Américas',
    'playa las americas' => 'Playa de las Américas',
    'play de las americas' => 'Playa de las Américas',
    'avenida las americas' => 'Playa de las Américas',
    'puerto santiago' => 'Puerto de Santiago',
    'puerto de santiago' => 'Puerto de Santiago',
    'palm mar' => 'Palm-Mar',
    'el palm mar' => 'Palm-Mar',
    'playa paraiso' => 'Playa Paraíso',
    'madronal' => 'El Madroñal',
    'el madronal' => 'El Madroñal',
    'torviscas alto adeje' => 'Torviscas Alto',
    'torviscas adeje' => 'Torviscas',
    'adeje galeon' => 'El Galeón',
    'el galeon' => 'El Galeón',
    'adeje casco' => 'Adeje',
];

/** Klíč pro porovnání názvů: malá písmena, bez diakritiky, jen písmena oddělená jednou mezerou. */
function tn_klic(string $text): string
{
    // Bez rozšíření mbstring (na PC ani na hostingu nemusí být zapnuté): diakritiku převede tabulka, pak strtolower (ASCII).
    $bez = strtr($text, [
        'á' => 'a', 'à' => 'a', 'â' => 'a', 'ä' => 'a', 'č' => 'c', 'ç' => 'c', 'ď' => 'd', 'é' => 'e', 'è' => 'e', 'ê' => 'e',
        'ě' => 'e', 'ë' => 'e', 'í' => 'i', 'ì' => 'i', 'î' => 'i', 'ï' => 'i', 'ň' => 'n', 'ñ' => 'n', 'ó' => 'o', 'ò' => 'o',
        'ô' => 'o', 'ö' => 'o', 'ř' => 'r', 'š' => 's', 'ť' => 't', 'ú' => 'u', 'ů' => 'u', 'ù' => 'u', 'û' => 'u', 'ü' => 'u',
        'ý' => 'y', 'ž' => 'z', 'Á' => 'a', 'Č' => 'c', 'Ď' => 'd', 'É' => 'e', 'Ě' => 'e', 'Í' => 'i', 'Ň' => 'n', 'Ñ' => 'n',
        'Ó' => 'o', 'Ř' => 'r', 'Š' => 's', 'Ť' => 't', 'Ú' => 'u', 'Ů' => 'u', 'Ü' => 'u', 'Ý' => 'y', 'Ž' => 'z',
    ]);
    return trim((string) preg_replace('/[^a-z]+/', ' ', strtolower($bez)));
}

/** Jednotný název lokality; neznámý zápis jen ořízne. */
function tn_lokalita(?string $lokace): string
{
    $text = trim((string) $lokace);
    return TN_LOKALITY_ALIASES[tn_klic($text)] ?? $text;
}

/**
 * Adresa fotky přes náš server (foto.php?id=<nabídka>&f=<soubor>); původní adresu web neukazuje. Fotka odjinud než
 * z úložiště API nebo s nečekaným jménem souboru = prázdný řetězec.
 */
function tn_foto(mixed $url, int $index): string
{
    if (!is_string($url) || !str_starts_with($url, TN_FOTO_PREFIX)) {
        return '';
    }
    $soubor = substr($url, (int) strrpos($url, '/') + 1);
    return preg_match(TN_FOTO_SOUBOR, $soubor) === 1 ? 'foto.php?id=' . $index . '&f=' . $soubor : '';
}

function tn_prvni_nazev(mixed $obal, string $klic): string
{
    $preklady = is_array($obal) ? ($obal[$klic] ?? null) : null;
    return is_array($preklady) && isset($preklady[0]['nazev']) && is_string($preklady[0]['nazev']) ? trim($preklady[0]['nazev']) : '';
}

function tn_cele(mixed $hodnota): int
{
    return is_int($hodnota) || (is_string($hodnota) && preg_match('/^\d+$/', $hodnota)) ? max(0, (int) $hodnota) : 0;
}

function tn_souradnice(mixed $hodnota): ?float
{
    return is_numeric($hodnota) ? (float) $hodnota : null;
}

/** Položka výpisu (i základ detailu) z API; bez čísla nabídky null. */
function tn_polozka(array $t): ?array
{
    $index = tn_cele($t['index'] ?? null);
    if ($index === 0) {
        return null;
    }
    $adresa = is_array($t['adresy'] ?? null) ? $t['adresy'] : [];
    $obrazky = is_array($t['obrazky'] ?? null) ? $t['obrazky'] : [];
    $titulek = $t['inzeraty_preklady'][0]['titulek'] ?? '';
    $cena = tn_cele($t['cena_v_eur'] ?? null);
    return [
        'id' => $index,
        'titulek' => is_string($titulek) ? tn_bez_partnera(trim($titulek)) : '',
        'cena' => $cena > 0 ? $cena : null,
        'loznice' => tn_cele($t['loznice'] ?? null),
        'koupelny' => tn_cele($t['koupelny'] ?? null),
        'plocha' => tn_cele($t['velikost'] ?? null),
        'typ' => tn_prvni_nazev($t['typy_nemovitosti'] ?? null, 'typy_nemovitosti_preklady'),
        'stav' => TN_STAVY[tn_cele($t['statusy_id'] ?? null)] ?? 'jiny',
        'lokalita' => tn_lokalita(is_string($adresa['lokace'] ?? null) ? $adresa['lokace'] : ''),
        'obec' => is_string($adresa['mesto'] ?? null) ? trim($adresa['mesto']) : '',
        'lat' => tn_souradnice($adresa['lat'] ?? null),
        'lng' => tn_souradnice($adresa['lng'] ?? null),
        'foto' => tn_foto($obrazky[0]['url'] ?? null, $index),
        'poradi' => tn_cele($t['poradi'] ?? null),
    ];
}

/** Detail nabídky: položka + všechny fotky, popis (ProseMirror JSON), vybavení. */
function tn_detail(array $l): ?array
{
    $zaklad = tn_polozka($l);
    if ($zaklad === null) {
        return null;
    }
    $obrazky = is_array($l['obrazky'] ?? null) ? array_values(array_filter($l['obrazky'], 'is_array')) : [];
    usort($obrazky, fn (array $a, array $b): int => tn_cele($a['poradi'] ?? null) <=> tn_cele($b['poradi'] ?? null));
    $fotky = array_values(array_filter(array_map(fn (array $o): string => tn_foto($o['url'] ?? null, $zaklad['id']), $obrazky)));
    $vybaveni = [];
    foreach ((is_array($l['inzeraty_piktogramy'] ?? null) ? $l['inzeraty_piktogramy'] : []) as $piktogram) {
        $nazev = is_array($piktogram) && is_string($piktogram['name'] ?? null) ? tn_bez_partnera(trim($piktogram['name'])) : '';
        if ($nazev !== '' && !in_array($nazev, ['ložnice', 'koupelny', 'velikost'], true) && !in_array($nazev, $vybaveni, true)) {
            $vybaveni[] = $nazev;
        }
    }
    $popis = $l['inzeraty_preklady'][0]['popis'] ?? null;
    $zaklad['foto'] = $fotky[0] ?? $zaklad['foto'];
    return $zaklad + [
        'fotky' => $fotky,
        'popis' => is_array($popis) ? tn_popis_bez_partnera($popis) : null,
        'vybaveni' => $vybaveni,
    ];
}
