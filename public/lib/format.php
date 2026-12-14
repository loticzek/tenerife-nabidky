<?php
// Formátování pro výpis a detail nabídek: escapování, ceny, počty se správným tvarem slova.
declare(strict_types=1);

/** Text bezpečný pro HTML (obsah i hodnotu atributu). */
function tn_e(string $text): string
{
    return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML5, 'UTF-8');
}

/** Celé číslo s mezerami mezi tisíci (nezlomitelná mezera), např. 1 590 000. */
function tn_cislo(int $cislo): string
{
    return number_format($cislo, 0, ',', "\u{00A0}");
}

/** Cena v eurech, např. „265 000 €“; bez ceny „Cena na dotaz“. */
function tn_cena(?int $eur): string
{
    if ($eur === null || $eur <= 0) {
        return 'Cena na dotaz';
    }
    return tn_cislo($eur) . "\u{00A0}€";
}

/** Počet se správným tvarem slova: 1 ložnice, 2 ložnice, 5 ložnic. */
function tn_pocet(int $pocet, string $jeden, string $dva, string $pet): string
{
    $tvar = $pocet === 1 ? $jeden : (($pocet >= 2 && $pocet <= 4) ? $dva : $pet);
    return tn_cislo($pocet) . "\u{00A0}" . $tvar;
}

/** Krátký přehled parametrů: „76 m² · 2 ložnice · 2 koupelny“; nulové hodnoty vynechá. */
function tn_parametry_text(array $nabidka): string
{
    $casti = [];
    if (($nabidka['plocha'] ?? 0) > 0) {
        $casti[] = tn_cislo((int) $nabidka['plocha']) . "\u{00A0}m²";
    }
    if (($nabidka['loznice'] ?? 0) > 0) {
        $casti[] = tn_pocet((int) $nabidka['loznice'], 'ložnice', 'ložnice', 'ložnic');
    }
    if (($nabidka['koupelny'] ?? 0) > 0) {
        $casti[] = tn_pocet((int) $nabidka['koupelny'], 'koupelna', 'koupelny', 'koupelen');
    }
    return implode(' · ', $casti);
}

/** Typ a místo: „Apartmán · Los Cristianos“. */
function tn_misto_text(array $nabidka): string
{
    $casti = array_filter([(string) ($nabidka['typ'] ?? ''), (string) ($nabidka['lokalita'] ?? '')], fn (string $s): bool => $s !== '');
    return implode(' · ', $casti);
}
