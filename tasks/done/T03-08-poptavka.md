---
id: T03-08
nazev: Příjem formuláře (poptavka.php, nový)
soubory:
  - public/poptavka.php
akceptace: npx vitest run tests/davka-03/poptavka-php.test.mjs
zavisi_na: T03-07
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic viditelného. Adresa poptavka.php přijme formulář a vrátí zájemce na detail se zprávou.

Vytvoř nový soubor `public/poptavka.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Příjem poptávky z formuláře u nabídky (POST z nabidka.php). Po zpracování přesměruje zpět na detail se zprávou
// (Post/Redirect/Get), takže formulář funguje i bez JavaScriptu. Logika je v lib/poptavka.php; nastavení upozornění
// (příjemce, odesílatel) je jen na serveru v lib/poptavka-config.php, které nahrává nasazovací sada.
declare(strict_types=1);

// Chyby PHP nikdy do odpovědi (cesty na serveru); zápis do logu hostingu zůstává.
ini_set('display_errors', '0');

require_once __DIR__ . '/lib/canarex-data.php';
require_once __DIR__ . '/lib/nabidky-model.php';
require_once __DIR__ . '/lib/poptavka.php';

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

$config = [];
// Proměnná TN_POPTAVKA_CONFIG jen pro testy (jiný soubor s nastavením).
$soubor = getenv('TN_POPTAVKA_CONFIG') ?: __DIR__ . '/lib/poptavka-config.php';
if (is_file($soubor)) {
    $nactene = require $soubor;
    if (is_array($nactene)) {
        $config = $nactene;
    }
}
if (!isset($config['dir'])) {
    $config['dir'] = tn_data_dir() . '/poptavky';
}

// Titulek nabídky jen ze seznamu nabídek (žádné dotazy na API kvůli libovolnému číslu z formuláře).
$titulek = function (int $id): ?string {
    foreach (tn_nabidky_surove() ?? [] as $surova) {
        $n = is_array($surova) ? tn_polozka($surova) : null;
        if ($n !== null && $n['id'] === $id) {
            return $n['titulek'] !== '' ? $n['titulek'] : 'Nabídka ' . $id;
        }
    }
    return null;
};

$https = !in_array($_SERVER['HTTPS'] ?? '', ['', 'off'], true);
$host = is_string($_SERVER['HTTP_HOST'] ?? null) ? $_SERVER['HTTP_HOST'] : 'localhost';
$slozka = rtrim(str_replace('\\', '/', dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/'))), '/');
$zaklad = is_string($config['web_url'] ?? null) ? $config['web_url'] : ($https ? 'https' : 'http') . '://' . $host . $slozka . '/';

$vysledek = tn_poptavka_zpracuj($_SERVER, $_POST, $config, time(), $titulek, $zaklad);
if ($vysledek['stav'] === 405) {
    http_response_code(405);
    header('Allow: POST');
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Poptávku lze odeslat jen formulářem u nabídky.';
    return;
}
$cil = $vysledek['nabidka'] > 0
    ? 'nabidka.php?id=' . $vysledek['nabidka'] . '&poptavka=' . $vysledek['vysledek'] . '#zajem'
    : './';
header('Location: ' . $cil, true, 303);
```

## Výsledek runneru

- čas: 2026-12-15 20:05:04
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T03-08
- základ: task/T03-07
- commit: b258790cd3e9726e74529bbff3e0ffe8cd97f1bf
- změněné soubory: public/poptavka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
