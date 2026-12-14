<?php
// Šablony stránek z buildu Astro (dist/sablony/…/index.html) s místy %%TN_NAZEV%%, která doplní PHP.
declare(strict_types=1);

/**
 * Načte šablonu a doplní místa: $text se escapuje (titulek, popis, adresa obrázku), $html se vloží beze změny
 * (hotové HTML z funkcí tn_*_html). Místa, která nikdo nedoplnil, zmizí.
 */
function tn_sablona(string $soubor, array $text, array $html): string
{
    $obsah = is_file($soubor) ? file_get_contents($soubor) : false;
    if ($obsah === false) {
        throw new RuntimeException('Chybí šablona ' . basename(dirname($soubor)));
    }
    $nahrady = [];
    foreach ($text as $nazev => $hodnota) {
        $nahrady['%%TN_' . $nazev . '%%'] = htmlspecialchars((string) $hodnota, ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML5, 'UTF-8');
    }
    foreach ($html as $nazev => $hodnota) {
        $nahrady['%%TN_' . $nazev . '%%'] = (string) $hodnota;
    }
    // Zbylá místa se hledají jen v šabloně; strtr nahrazuje v jednom průchodu, vložený obsah se znovu neprochází.
    $zbyle = [];
    if (preg_match_all('/%%TN_[A-Z_]+%%/', $obsah, $nalezy)) {
        foreach ($nalezy[0] as $misto) {
            if (!isset($nahrady[$misto])) {
                $zbyle[$misto] = '';
            }
        }
    }
    return strtr($obsah, $nahrady + $zbyle);
}
