---
id: T01-04
nazev: Formulář filtrů nad výpisem (render-filtry.php, nový)
soubory:
  - public/lib/render-filtry.php
akceptace: npx vitest run tests/davka-01/filtry-formular.test.mjs
edit_format: whole
max_pokusu: 2
zavisi_na: T01-03
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Server umí vykreslit formulář filtrů (typ, lokalita, cena od–do, ložnice, řazení, „Zobrazit i prodané“), funguje i bez JavaScriptu.

Vytvoř nový soubor `public/lib/render-filtry.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Formulář filtrů nad výpisem (HTML, metoda GET, funguje bez JavaScriptu).
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/nabidky-filtr.php';

/** $p = tn_parametry(), $moznosti = tn_moznosti(). Hodnota z adresy, která v možnostech není, zůstane vybraná. */
function tn_filtry_html(array $p, array $moznosti): string
{
    $volby = function (string $nazev, string $prazdna, array $pocty, string $vybrano): string {
        if ($vybrano !== '' && !isset($pocty[$vybrano])) {
            $pocty[$vybrano] = 0;
        }
        $html = '<option value="">' . tn_e($prazdna) . '</option>';
        foreach ($pocty as $hodnota => $pocet) {
            $hodnota = (string) $hodnota;
            $html .= '<option value="' . tn_e($hodnota) . '"' . ($hodnota === $vybrano ? ' selected' : '') . '>'
                . tn_e($hodnota) . ($pocet > 0 ? ' (' . (int) $pocet . ')' : '') . '</option>';
        }
        return '<select id="filtr-' . $nazev . '" name="' . $nazev . '">' . $html . '</select>';
    };
    $cislo = fn (int $hodnota): string => $hodnota > 0 ? (string) $hodnota : '';

    $html = '<form class="filtry" id="filtry" method="get" action="" role="search" aria-label="Filtr nabídek">';
    $html .= '<div class="filtry-pole"><label for="filtr-typ">Typ nemovitosti</label>'
        . $volby('typ', 'Všechny typy', $moznosti['typy'] ?? [], $p['typ']) . '</div>';
    $html .= '<div class="filtry-pole"><label for="filtr-lokalita">Lokalita</label>'
        . $volby('lokalita', 'Všechny lokality', $moznosti['lokality'] ?? [], $p['lokalita']) . '</div>';
    $html .= '<div class="filtry-pole"><label for="filtr-cena_od">Cena od (€)</label>'
        . '<input id="filtr-cena_od" name="cena_od" type="number" inputmode="numeric" min="0" step="1000" value="' . tn_e($cislo($p['cena_od'])) . '"></div>';
    $html .= '<div class="filtry-pole"><label for="filtr-cena_do">Cena do (€)</label>'
        . '<input id="filtr-cena_do" name="cena_do" type="number" inputmode="numeric" min="0" step="1000" value="' . tn_e($cislo($p['cena_do'])) . '"></div>';
    $html .= '<div class="filtry-pole"><label for="filtr-loznice">Ložnice</label><select id="filtr-loznice" name="loznice">';
    foreach ([0 => 'Libovolně', 1 => '1 a více', 2 => '2 a více', 3 => '3 a více', 4 => '4 a více'] as $hodnota => $popis) {
        $html .= '<option value="' . ($hodnota === 0 ? '' : $hodnota) . '"' . ($p['loznice'] === $hodnota ? ' selected' : '') . '>' . $popis . '</option>';
    }
    $html .= '</select></div>';
    $html .= '<div class="filtry-pole"><label for="filtr-razeni">Řazení</label><select id="filtr-razeni" name="razeni">';
    foreach (TN_RAZENI as $hodnota => $popis) {
        $html .= '<option value="' . $hodnota . '"' . ($p['razeni'] === $hodnota ? ' selected' : '') . '>' . $popis . '</option>';
    }
    $html .= '</select></div>';
    $html .= '<div class="filtry-pole filtry-zaskrtavaci"><input id="filtr-prodane" name="prodane" type="checkbox" value="1"'
        . ($p['prodane'] ? ' checked' : '') . '><label for="filtr-prodane">Zobrazit i prodané</label></div>';
    $html .= '<div class="filtry-akce"><button type="submit" class="tlacitko">Zobrazit nabídky</button>'
        . '<a class="filtry-zrusit" href="./">Zrušit filtry</a></div>';
    $html .= '</form>';
    return $html;
}
```

## Výsledek runneru

- čas: 2026-12-14 20:44:53
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T01-04
- základ: task/T01-03
- commit: 6f9ed709c59e93c5d90e8f7f651583e8718fddfa
- změněné soubory: public/lib/render-filtry.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
