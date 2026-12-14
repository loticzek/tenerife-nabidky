---
id: T01-08
nazev: Data z API Canarex s týdenní mezipamětí (canarex-data.php, nový)
soubory:
  - public/lib/canarex-data.php
akceptace: npx vitest run tests/davka-01/canarex-data.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí stáhnout všechny nabídky z Canarex, uložit je a obnovit jednou týdně (první návštěva po sobotě 3:00); při výpadku API ukazuje poslední kopii.

Vytvoř nový soubor `public/lib/canarex-data.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Data z API Canarex (api.canarexreal.com) s mezipamětí v souborech. Canarex mění nabídky v pátek, proto platí
// staženou kopii do další soboty 3:00 (Praha); první návštěva po této hranici stáhne data znovu (bez cronu).
// Když API neodpoví, web dál ukazuje poslední kopii a nový pokus zkusí nejdřív za hodinu.
declare(strict_types=1);

const TN_API = 'https://api.canarexreal.com/api';
const TN_API_LIMIT = 200;           // víc položek na stránku API odmítne („Invalid pagination“)
const TN_API_MAX_STRANEK = 10;
const TN_OPAKOVANI_S = 3600;

/** Složka mezipaměti: proměnná prostředí TN_DATA_DIR, jinak „tenerife-data“ o dvě úrovně nad lib/ (mimo web). */
function tn_data_dir(): string
{
    $env = getenv('TN_DATA_DIR');
    return is_string($env) && $env !== '' ? rtrim($env, '/\\') : dirname(__DIR__, 2) . '/tenerife-data';
}

/** Poslední sobota 3:00 (Europe/Prague), která už nastala; dřívější stažení je zastaralé. */
function tn_hranice_obnovy(int $ted): int
{
    $zona = new DateTimeZone('Europe/Prague');
    $cas = (new DateTimeImmutable('@' . $ted))->setTimezone($zona);
    $sobota = $cas->modify('saturday this week')->setTime(3, 0);
    if ($sobota > $cas) {
        $sobota = $sobota->modify('-7 days');
    }
    return $sobota->getTimestamp();
}

/**
 * GET na API; vrací ['status' => kód, 'body' => text]. S proměnnou TN_CANAREX_FIXTURE čte soubory ze složky
 * (listings-<strana>.json, listing-<číslo>.json), jinak volá živé API (curl, nebo file_get_contents).
 */
function tn_api_get(string $cesta): array
{
    $fixture = getenv('TN_CANAREX_FIXTURE');
    if (is_string($fixture) && $fixture !== '') {
        if (preg_match('#^/listings\?limit=\d+&page=(\d+)$#', $cesta, $m)) {
            $soubor = "listings-{$m[1]}.json";
        } elseif (preg_match('#^/listings/(\d+)$#', $cesta, $m)) {
            $soubor = "listing-{$m[1]}.json";
        } else {
            return ['status' => 404, 'body' => ''];
        }
        $text = @file_get_contents(rtrim($fixture, '/\\') . '/' . $soubor);
        return $text === false ? ['status' => 404, 'body' => ''] : ['status' => 200, 'body' => $text];
    }
    $url = TN_API . $cesta;
    $hlavicky = ['Accept: application/json', 'User-Agent: tenerife-nabidky (REMAX West)'];
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 20,
            CURLOPT_CONNECTTIMEOUT => 8,
            CURLOPT_HTTPHEADER => $hlavicky,
        ]);
        $text = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        return ['status' => $text === false ? 0 : $status, 'body' => is_string($text) ? $text : ''];
    }
    $kontext = stream_context_create(['http' => ['timeout' => 20, 'ignore_errors' => true, 'header' => implode("\r\n", $hlavicky)]]);
    $text = @file_get_contents($url, false, $kontext);
    $status = 0;
    foreach ($http_response_header ?? [] as $radek) {
        if (preg_match('#^HTTP/\S+\s+(\d{3})#', $radek, $m)) {
            $status = (int) $m[1];
        }
    }
    return ['status' => $text === false ? 0 : $status, 'body' => is_string($text) ? $text : ''];
}

/** Všechny nabídky ze seznamu (po stránkách); false při chybě nebo neúplných datech. */
function tn_stahni_seznam(): array|false
{
    $vse = [];
    for ($strana = 1; $strana <= TN_API_MAX_STRANEK; $strana++) {
        $odpoved = tn_api_get('/listings?limit=' . TN_API_LIMIT . '&page=' . $strana);
        $data = $odpoved['status'] === 200 ? json_decode($odpoved['body'], true) : null;
        if (!is_array($data) || !is_array($data['thumbnails'] ?? null) || !is_int($data['total'] ?? null)) {
            return false;
        }
        array_push($vse, ...array_values(array_filter($data['thumbnails'], 'is_array')));
        if ($data['thumbnails'] === [] || count($vse) >= $data['total']) {
            return count($vse) >= $data['total'] ? $vse : false;
        }
    }
    return false;
}

/** Detail jedné nabídky; null = API ji nezná (404), false = chyba. */
function tn_stahni_detail(int $index): array|false|null
{
    $odpoved = tn_api_get('/listings/' . $index);
    if ($odpoved['status'] === 404) {
        return null;
    }
    $data = $odpoved['status'] === 200 ? json_decode($odpoved['body'], true) : null;
    return is_array($data) && is_array($data['listing'] ?? null) ? $data['listing'] : false;
}

/**
 * Obecná mezipaměť: soubor <nazev>.json se záznamem {stazeno, pokus, data}. Čerstvá kopie se vrátí hned, zastaralou
 * obnoví jeden požadavek (zámek), ostatní mezitím dostanou starou kopii. $stahni vrací data, null (neexistuje) nebo false (chyba).
 */
function tn_mezipamet(string $nazev, int $ted, callable $stahni): ?array
{
    $slozka = tn_data_dir();
    if (!is_dir($slozka) && !@mkdir($slozka, 0750, true) && !is_dir($slozka)) {
        $cerstva = $stahni();
        return is_array($cerstva) ? $cerstva : null;
    }
    $soubor = $slozka . '/' . $nazev . '.json';
    $zaznam = tn_nacti_zaznam($soubor);
    if ($zaznam !== null && $zaznam['stazeno'] >= tn_hranice_obnovy($ted)) {
        return $zaznam['data'];
    }
    if ($zaznam !== null && $ted - $zaznam['pokus'] < TN_OPAKOVANI_S) {
        return $zaznam['data'];
    }
    $zamek = @fopen($soubor . '.lock', 'c');
    if ($zamek === false) {
        return $zaznam['data'] ?? null;
    }
    try {
        if (!flock($zamek, $zaznam === null ? LOCK_EX : LOCK_EX | LOCK_NB)) {
            return $zaznam['data'];
        }
        $znovu = tn_nacti_zaznam($soubor);
        if ($znovu !== null && $znovu['stazeno'] >= tn_hranice_obnovy($ted)) {
            return $znovu['data'];
        }
        $data = $stahni();
        if ($data === null) {
            @unlink($soubor);
            return null;
        }
        if ($data === false) {
            if ($znovu !== null) {
                tn_uloz_zaznam($soubor, ['stazeno' => $znovu['stazeno'], 'pokus' => $ted, 'data' => $znovu['data']]);
            }
            return $znovu['data'] ?? null;
        }
        tn_uloz_zaznam($soubor, ['stazeno' => $ted, 'pokus' => $ted, 'data' => $data]);
        return $data;
    } finally {
        flock($zamek, LOCK_UN);
        fclose($zamek);
    }
}

function tn_nacti_zaznam(string $soubor): ?array
{
    $text = is_file($soubor) ? @file_get_contents($soubor) : false;
    $zaznam = $text === false ? null : json_decode($text, true);
    return is_array($zaznam) && is_int($zaznam['stazeno'] ?? null) && is_int($zaznam['pokus'] ?? null) && is_array($zaznam['data'] ?? null)
        ? $zaznam : null;
}

function tn_uloz_zaznam(string $soubor, array $zaznam): void
{
    $docasny = $soubor . '.' . bin2hex(random_bytes(4)) . '.tmp';
    if (@file_put_contents($docasny, json_encode($zaznam, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)) !== false) {
        if (!@rename($docasny, $soubor)) {
            @unlink($docasny);
        }
    }
}

/** Seznam nabídek z API (surové položky), nebo null, když nejsou žádná data. */
function tn_nabidky_surove(?int $ted = null): ?array
{
    return tn_mezipamet('seznam', $ted ?? time(), 'tn_stahni_seznam');
}

/** Detail nabídky z API (surový), nebo null. Stahuje se jen nabídka, která je v seznamu (žádné dotazy na cizí čísla). */
function tn_nabidka_surova(int $index, ?int $ted = null): ?array
{
    $seznam = tn_nabidky_surove($ted);
    $znama = false;
    foreach ($seznam ?? [] as $polozka) {
        if (($polozka['index'] ?? null) === $index) {
            $znama = true;
            break;
        }
    }
    if (!$znama) {
        return null;
    }
    return tn_mezipamet('detail-' . $index, $ted ?? time(), fn () => tn_stahni_detail($index));
}
```

## Výsledek runneru

- čas: 2026-12-14 20:47:06
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.9
- větev: task/T01-08
- základ: main
- commit: 031c1b8d6bdb02d60668941b01890e185caf640d
- změněné soubory: public/lib/canarex-data.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
