---
id: T01-10
nazev: Doplnění obsahu do šablon z Astra (sablona.php, nový)
soubory:
  - public/lib/sablona.php
akceptace: npx vitest run tests/davka-01/sablona.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí vložit výpis nebo detail do stránky postavené Astrem (stejná hlavička, patička a styly).

Vytvoř nový soubor `public/lib/sablona.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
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
```
