---
id: T03-03
nazev: Ochrany formuláře proti robotům (poptavka-ochrana.php, nový)
soubory:
  - public/lib/poptavka-ochrana.php
akceptace: npx vitest run tests/davka-03/poptavka-ochrana.test.mjs
zavisi_na: T03-02
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Past na roboty, časová pojistka, kontrola původu a nejvýš 5 poptávek za hodinu z jednoho místa.

Vytvoř nový soubor `public/lib/poptavka-ochrana.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Ochrany poptávkového formuláře (převzato z RSH lead-guard.php a upraveno pro formulář bez JavaScriptu):
// past na roboty, časová pojistka, kontrola původu a omezení počtu pokusů. Bez rozšíření ctype.
declare(strict_types=1);

/** Past na roboty: skryté pole „web“ musí zůstat prázdné. */
function tn_ochrana_past(array $vstup): bool
{
    $hodnota = $vstup['web'] ?? '';
    return is_string($hodnota) && $hodnota === '';
}

/** Časová pojistka: pole „t“ (čas zobrazení formuláře, Unix sekundy) musí být 3 s až 24 h před odesláním. */
function tn_ochrana_cas(array $vstup, int $ted): bool
{
    $zobrazeno = $vstup['t'] ?? null;
    if (!is_string($zobrazeno) || preg_match('/^\d{1,12}$/', $zobrazeno) !== 1) {
        return false;
    }
    $uplynulo = $ted - (int) $zobrazeno;
    return $uplynulo >= 3 && $uplynulo <= 86400;
}

/** Původ požadavku: hostitel z hlavičky Origin, jinak Referer, musí být stejný jako hostitel webu. */
function tn_ochrana_puvod(?string $origin, ?string $referer, string $host): bool
{
    $zdroj = ($origin !== null && $origin !== '' && $origin !== 'null') ? $origin : $referer;
    if ($zdroj === null || $zdroj === '' || $host === '') {
        return false;
    }
    $hostZdroje = parse_url($zdroj, PHP_URL_HOST);
    return is_string($hostZdroje) && strtolower($hostZdroje) === strtolower($host);
}

/**
 * Omezení počtu pokusů na klienta. IP se neukládá: soubor se jmenuje podle hashe IP se solí a po uplynutí okna se smaže.
 * Vrací true, když je pokus povolen (a zaznamená ho), a false, když je limit vyčerpán. Když složku nelze vytvořit,
 * vyhodí RuntimeException.
 */
function tn_ochrana_limit(string $dir, string $ip, int $ted, int $max = 5, int $okno = 3600): bool
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        throw new RuntimeException('limit_dir');
    }
    tn_ochrana_limit_uklid($dir, $ted, $okno);
    $solSoubor = $dir . DIRECTORY_SEPARATOR . 'sul.key';
    if (!is_file($solSoubor)) {
        file_put_contents($solSoubor, bin2hex(random_bytes(16)), LOCK_EX);
    }
    $sul = (string) file_get_contents($solSoubor);
    $soubor = $dir . DIRECTORY_SEPARATOR . hash('sha256', $sul . '|' . $ip) . '.rate';

    $casy = [];
    foreach (tn_ochrana_casy($soubor) as $cas) {
        if ($cas > $ted - $okno) {
            $casy[] = $cas;
        }
    }
    if (count($casy) >= $max) {
        return false;
    }
    $casy[] = $ted;
    file_put_contents($soubor, implode("\n", $casy), LOCK_EX);
    return true;
}

/** Smaže soubory limitu, ve kterých už není žádný pokus z posledního okna (hash IP se nedrží déle, než je potřeba). */
function tn_ochrana_limit_uklid(string $dir, int $ted, int $okno = 3600): void
{
    foreach (glob($dir . DIRECTORY_SEPARATOR . '*.rate') ?: [] as $soubor) {
        $casy = tn_ochrana_casy($soubor);
        if ($casy === [] || max($casy) <= $ted - $okno) {
            @unlink($soubor);
        }
    }
}

/** Časy pokusů ze souboru limitu (jedno číslo na řádek); chybějící soubor = žádné. */
function tn_ochrana_casy(string $soubor): array
{
    $casy = [];
    $obsah = is_file($soubor) ? (string) @file_get_contents($soubor) : '';
    foreach (explode("\n", $obsah) as $radek) {
        if (preg_match('/^\d{1,12}$/', $radek) === 1) {
            $casy[] = (int) $radek;
        }
    }
    return $casy;
}
```

## Výsledek runneru

- čas: 2026-12-15 20:01:23
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T03-03
- základ: task/T03-02
- commit: f8c3b3c81d644b9bace2e63cbfe538f06f128af6
- změněné soubory: public/lib/poptavka-ochrana.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
