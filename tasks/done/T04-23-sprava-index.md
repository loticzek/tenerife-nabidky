---
id: T04-23
nazev: Vstup do správy poptávek (sprava/index.php, nový)
soubory:
  - public/sprava/index.php
akceptace: npx vitest run tests/davka-04/sprava-index.test.mjs
zavisi_na: T04-22
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na adrese /sprava/ se Robert přihlásí a vidí poptávky (po nastavení hesla ikonou).

Vytvoř nový soubor `public/sprava/index.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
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

// Nastavení poptávek a hashe hesel jsou jen na serveru (nahrává nasazovací sada), nikdy v gitu.
// Proměnná TN_SPRAVA_CONFIG jen pro testy (jeden soubor s celým nastavením).
$config = [];
$testy = getenv('TN_SPRAVA_CONFIG');
$soubory = is_string($testy) && $testy !== ''
    ? [$testy]
    : [dirname(__DIR__) . '/lib/poptavka-config.php', dirname(__DIR__) . '/lib/sprava-config.php'];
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
```

## Výsledek runneru

- čas: 2026-12-15 22:46:53
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-23
- základ: task/T04-22
- commit: ee45aa60466276c850931ff901e5697af0b945b4
- změněné soubory: public/sprava/index.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
