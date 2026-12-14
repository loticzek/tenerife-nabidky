---
id: T01-02
nazev: Filtry, řazení a stránkování nabídek (nabidky-filtr.php, nový)
soubory:
  - public/lib/nabidky-filtr.php
akceptace: npx vitest run tests/davka-01/filtr.test.mjs
edit_format: whole
max_pokusu: 2
zavisi_na: T01-01
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí z adresy přečíst filtry (typ, lokalita, cena, ložnice, prodané, řazení, stránka) a vybrat a seřadit nabídky.

Vytvoř nový soubor `public/lib/nabidky-filtr.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Filtry, řazení a stránkování výpisu nabídek (nad položkami z tn_polozka). Bez sítě a bez výstupu.
declare(strict_types=1);

const TN_NA_STRANU = 12;
const TN_RAZENI = [
    'nejnovejsi' => 'Nejnovější',
    'cena-vzestupne' => 'Od nejlevnější',
    'cena-sestupne' => 'Od nejdražší',
    'plocha-sestupne' => 'Od největší plochy',
];

/** Parametry z adresy (GET), ověřené a s výchozími hodnotami. Neplatné hodnoty se tiše zahodí. */
function tn_parametry(array $get): array
{
    $text = function (string $klic, int $max) use ($get): string {
        $hodnota = $get[$klic] ?? '';
        if (!is_string($hodnota)) {
            return '';
        }
        // Bez mbstring: délka ve znacích přes preg (/u); neplatné UTF-8 nebo příliš dlouhý text = prázdný.
        $hodnota = trim((string) preg_replace('/[\x00-\x1F\x7F]/u', '', $hodnota));
        return preg_match('/^.{0,' . $max . '}$/us', $hodnota) === 1 ? $hodnota : '';
    };
    $cislo = function (string $klic, int $max) use ($get): int {
        $hodnota = $get[$klic] ?? '';
        if (!is_string($hodnota)) {
            return 0;
        }
        $hodnota = str_replace([' ', "\u{00A0}"], '', $hodnota);
        return preg_match('/^\d{1,9}$/', $hodnota) ? min($max, (int) $hodnota) : 0;
    };
    $razeni = $text('razeni', 20);
    return [
        'typ' => $text('typ', 40),
        'lokalita' => $text('lokalita', 60),
        'cena_od' => $cislo('cena_od', 100000000),
        'cena_do' => $cislo('cena_do', 100000000),
        'loznice' => $cislo('loznice', 5),
        'prodane' => ($get['prodane'] ?? '') === '1',
        'razeni' => array_key_exists($razeni, TN_RAZENI) ? $razeni : 'nejnovejsi',
        'strana' => max(1, $cislo('strana', 1000)),
    ];
}

/** Položky, které odpovídají filtrům, seřazené podle parametru razeni. Prodané jen s prodane = true. */
function tn_filtruj(array $polozky, array $p): array
{
    $vysledek = array_values(array_filter($polozky, function (array $n) use ($p): bool {
        if ($n['stav'] === 'prodano' && !$p['prodane']) {
            return false;
        }
        if ($n['stav'] === 'jiny') {
            return false;
        }
        if ($p['typ'] !== '' && $n['typ'] !== $p['typ']) {
            return false;
        }
        if ($p['lokalita'] !== '' && $n['lokalita'] !== $p['lokalita']) {
            return false;
        }
        if ($p['cena_od'] > 0 && ($n['cena'] === null || $n['cena'] < $p['cena_od'])) {
            return false;
        }
        if ($p['cena_do'] > 0 && ($n['cena'] === null || $n['cena'] > $p['cena_do'])) {
            return false;
        }
        return $p['loznice'] === 0 || $n['loznice'] >= $p['loznice'];
    }));
    $cena = fn (array $n): int => $n['cena'] ?? PHP_INT_MAX;
    usort($vysledek, match ($p['razeni']) {
        'cena-vzestupne' => fn (array $a, array $b): int => [$cena($a), $b['poradi']] <=> [$cena($b), $a['poradi']],
        'cena-sestupne' => fn (array $a, array $b): int => [$b['cena'] ?? 0, $b['poradi']] <=> [$a['cena'] ?? 0, $a['poradi']],
        'plocha-sestupne' => fn (array $a, array $b): int => [$b['plocha'], $b['poradi']] <=> [$a['plocha'], $a['poradi']],
        default => fn (array $a, array $b): int => $b['poradi'] <=> $a['poradi'],
    });
    return $vysledek;
}

/** Jedna stránka výsledků; číslo stránky mimo rozsah se posune na nejbližší platné. */
function tn_strankuj(array $polozky, int $strana, int $naStranu = TN_NA_STRANU): array
{
    $celkem = count($polozky);
    $stran = max(1, (int) ceil($celkem / $naStranu));
    $strana = min(max(1, $strana), $stran);
    return [
        'polozky' => array_slice($polozky, ($strana - 1) * $naStranu, $naStranu),
        'strana' => $strana,
        'stran' => $stran,
        'celkem' => $celkem,
    ];
}

/** Možnosti do filtrů z nabídek, které nejsou prodané: typy a lokality s počtem, od nejčastější. */
function tn_moznosti(array $polozky): array
{
    $typy = [];
    $lokality = [];
    foreach ($polozky as $n) {
        if ($n['stav'] === 'prodano' || $n['stav'] === 'jiny') {
            continue;
        }
        if ($n['typ'] !== '') {
            $typy[$n['typ']] = ($typy[$n['typ']] ?? 0) + 1;
        }
        if ($n['lokalita'] !== '') {
            $lokality[$n['lokalita']] = ($lokality[$n['lokalita']] ?? 0) + 1;
        }
    }
    $serad = function (array $pocty): array {
        uksort($pocty, fn (string $a, string $b): int => [$pocty[$b], $a] <=> [$pocty[$a], $b]);
        return $pocty;
    };
    return ['typy' => $serad($typy), 'lokality' => $serad($lokality)];
}

/** Dotaz do adresy jen s hodnotami, které se liší od výchozích (pro odkazy stránkování). Začíná „?“, nebo je prázdný. */
function tn_dotaz(array $p, array $zmena = []): string
{
    $p = array_merge($p, $zmena);
    $vychozi = tn_parametry([]);
    $dotaz = [];
    foreach (['typ', 'lokalita', 'cena_od', 'cena_do', 'loznice', 'prodane', 'razeni', 'strana'] as $klic) {
        if (!array_key_exists($klic, $p) || $p[$klic] === $vychozi[$klic]) {
            continue;
        }
        $dotaz[$klic] = is_bool($p[$klic]) ? '1' : (string) $p[$klic];
    }
    return $dotaz === [] ? '' : '?' . http_build_query($dotaz, '', '&', PHP_QUERY_RFC3986);
}
```

## Výsledek runneru

- čas: 2026-12-14 20:44:07
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.7
- větev: task/T01-02
- základ: task/T01-01
- commit: b3677b8d7212d965dc48490c037d388ff1a2a33b
- změněné soubory: public/lib/nabidky-filtr.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
