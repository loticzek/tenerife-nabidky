---
id: T03-07
nazev: Zpracování poptávky (lib/poptavka.php, nový)
soubory:
  - public/lib/poptavka.php
akceptace: npx vitest run tests/davka-03/poptavka-zpracovani.test.mjs
zavisi_na: T03-06
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Poptávka se ověří, uloží a pošle Robertovi; na stagingu jen se štítkem [STAGING], jinde jen po zapnutí.

Vytvoř nový soubor `public/lib/poptavka.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Zpracování poptávky z formuláře u nabídky (převzato z RSH lead-handler.php a upraveno pro formulář bez JavaScriptu).
// Nic nevypisuje a neloguje osobní údaje; vrací výsledek, podle kterého poptavka.php přesměruje zpět na detail.
declare(strict_types=1);

require_once __DIR__ . '/poptavka-validace.php';
require_once __DIR__ . '/poptavka-ochrana.php';
require_once __DIR__ . '/poptavka-uloziste.php';
require_once __DIR__ . '/poptavka-upozorneni.php';

/**
 * Prostředí, ve kterém se poptávky ukládají. Na hostiteli „staging.*“ je to „staging“; jinde jen když konfigurace
 * výslovně uvede platné prostředí. Jinak null = formulář je vypnutý.
 *
 * @param array<string, mixed> $config
 */
function tn_poptavka_prostredi(array $config, string $host): ?string
{
    $nastavene = $config['environment'] ?? null;
    if (is_string($nastavene) && in_array($nastavene, TN_PROSTREDI, true)) {
        return $nastavene;
    }
    return str_starts_with(strtolower($host), 'staging.') ? 'staging' : null;
}

/**
 * @param array<string, mixed> $server obdoba $_SERVER (REQUEST_METHOD, HTTP_HOST, HTTP_ORIGIN, HTTP_REFERER, REMOTE_ADDR)
 * @param array<string, mixed> $post obdoba $_POST
 * @param array<string, mixed> $config dir (složka úložiště), environment, notify_to, notify_from (vše kromě dir volitelné)
 * @param callable(int): ?string $titulek titulek nabídky ze seznamu, nebo null, když nabídka v seznamu není
 * @param string $zaklad adresa webu se lomítkem na konci (pro odkaz na nabídku v e-mailu)
 * @return array{stav: int, vysledek: string, nabidka: int} HTTP stav (303 = přesměrovat zpět, 405 = jen POST),
 *         výsledek pro zprávu u formuláře (odeslano, chyba, limit, vypnuto, server, nenalezeno, metoda) a číslo nabídky
 */
function tn_poptavka_zpracuj(array $server, array $post, array $config, int $ted, callable $titulek, string $zaklad): array
{
    if (($server['REQUEST_METHOD'] ?? '') !== 'POST') {
        return ['stav' => 405, 'vysledek' => 'metoda', 'nabidka' => 0];
    }
    $id = $post['nabidka'] ?? null;
    $nabidka = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) === 1 ? (int) $id : 0;
    $nazev = $nabidka > 0 ? $titulek($nabidka) : null;
    if ($nazev === null) {
        return ['stav' => 303, 'vysledek' => 'nenalezeno', 'nabidka' => 0];
    }
    $vysledek = fn (string $text): array => ['stav' => 303, 'vysledek' => $text, 'nabidka' => $nabidka];

    $host = is_string($server['HTTP_HOST'] ?? null) ? (string) preg_replace('/:\d+$/', '', $server['HTTP_HOST']) : '';
    $prostredi = tn_poptavka_prostredi($config, $host);
    if ($prostredi === null) {
        return $vysledek('vypnuto');
    }
    $origin = is_string($server['HTTP_ORIGIN'] ?? null) ? $server['HTTP_ORIGIN'] : null;
    $referer = is_string($server['HTTP_REFERER'] ?? null) ? $server['HTTP_REFERER'] : null;
    if (!tn_ochrana_puvod($origin, $referer, $host)) {
        return $vysledek('chyba');
    }
    // Roboti dostanou stejnou odpověď jako lidé, ale nic se neuloží ani neodešle.
    if (!tn_ochrana_past($post) || !tn_ochrana_cas($post, $ted)) {
        return $vysledek('odeslano');
    }
    $dir = (string) ($config['dir'] ?? '');
    if ($dir === '') {
        return $vysledek('server');
    }

    $ip = is_string($server['REMOTE_ADDR'] ?? null) ? $server['REMOTE_ADDR'] : 'neznama';
    try {
        if (!tn_ochrana_limit($dir . DIRECTORY_SEPARATOR . 'limit', $ip, $ted)) {
            return $vysledek('limit');
        }
        $overeni = tn_poptavka_over($post);
        if (!$overeni['ok']) {
            return $vysledek('chyba');
        }
        $pdo = tn_uloziste_otevri($dir);
        tn_uloziste_procisti($pdo, $ted);
        tn_uloziste_vloz($pdo, $overeni['cista'], $nabidka, $nazev, $prostredi, $ted);
    } catch (Throwable $vyjimka) {
        error_log('tn_poptavka_ulozeni_selhalo');
        return $vysledek('server');
    }
    // E-mail je jen upozornění: když se nepovede, poptávka zůstává uložená a odpověď se nemění.
    try {
        $odkaz = $zaklad . 'nabidka.php?id=' . $nabidka;
        if (tn_upozorni($config, $overeni['cista'], $nabidka, $nazev, $odkaz, $prostredi, $ted) === 'failed') {
            error_log('tn_poptavka_upozorneni_selhalo');
        }
    } catch (Throwable $vyjimka) {
        error_log('tn_poptavka_upozorneni_selhalo');
    }
    return $vysledek('odeslano');
}
```

## Výsledek runneru

- čas: 2026-12-15 20:04:34
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T03-07
- základ: task/T03-06
- commit: efa39b9cb806c3e0186c763f8645666206a447d7
- změněné soubory: public/lib/poptavka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
