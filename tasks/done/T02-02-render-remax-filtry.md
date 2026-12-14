---
id: T02-02
nazev: Panel filtrů a řazení ve variantě REMAX West (render-remax-filtry.php, nový)
soubory:
  - public/lib/render-remax-filtry.php
akceptace: npx vitest run tests/davka-02/remax-filtry.test.mjs
zavisi_na: T02-01
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Modrý panel filtrů jako remax-west.cz (Typ nabídky, Typ nemovitosti, Lokalita zaškrtávátky s počty, Další parametry, červené „Hledat nabídky (N)“) a záložky řazení.

Vytvoř nový soubor `public/lib/render-remax-filtry.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Varianta REMAX West: modrý panel filtrů a řazení záložkami jako na remax-west.cz/reality/vse/. Bez JavaScriptu
// (formulář GET, skrývání přes details); lokality jako zaškrtávátka lokalita[] s počty, abecedně.
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/nabidky-model.php';
require_once __DIR__ . '/nabidky-filtr.php';

const TN_REMAX_RAZENI = [
    'nejnovejsi' => 'od nejnovější',
    'nejstarsi' => 'od nejstarší',
    'cena-vzestupne' => 'od nejlevnější',
    'cena-sestupne' => 'od nejdražší',
];
const TN_REMAX_IKONA_FILTR = '<svg class="rw-ikona" viewBox="0 0 21 19" width="15" height="15" aria-hidden="true" focusable="false">'
    . '<path fill="currentColor" d="M0 15.9v1.8h4.8v-1.8zm0-7.1v1.8h11.8V8.8zm0-7.1v1.8h3.1V1.7zm10.9 14.2v1.8H21v-1.8zm7-7.1v1.8H21V8.8zM9.2 1.7v1.8H21V1.7zM6.1 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm8.8 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM8 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"/></svg>';
const TN_REMAX_IKONA_SIPKA = '<svg class="rw-ikona" viewBox="0 0 320 512" width="15" height="14" aria-hidden="true" focusable="false">'
    . '<path fill="currentColor" d="M151.5 347.8 3.5 201a12 12 0 0 1 0-17l19.8-19.8a12 12 0 0 1 17 0L160 282.7l119.7-118.5a12 12 0 0 1 17 0l19.8 19.8a12 12 0 0 1 0 17l-148 146.8a12 12 0 0 1-17 0z"/></svg>';
const TN_REMAX_IKONA_ZRUSIT = '<svg viewBox="0 0 329 329" width="16" height="16" aria-hidden="true" focusable="false">'
    . '<path fill="currentColor" d="M194.8 164.8 323 36.6a21.3 21.3 0 1 0-30.2-30.2L164.6 134.6 36.4 6.4A21.3 21.3 0 1 0 6.3 36.6l128.2 128.2L6.3 293a21.3 21.3 0 1 0 30.1 30l128.2-128 128.2 128.2a21.3 21.3 0 0 0 30.2 0 21.3 21.3 0 0 0 0-30.1z"/></svg>';

/** Panel filtrů. $p = tn_parametry(), $moznosti = tn_moznosti(), $pocet = počet výsledků, $nabizene/$vsechny = počty pro „Typ nabídky“. */
function tn_remax_filtry_html(array $p, array $moznosti, int $pocet, int $nabizene, int $vsechny): string
{
    $html = '<details class="rw-filtr" open>';
    $html .= '<summary class="rw-filtr-prepnout">' . TN_REMAX_IKONA_FILTR
        . '<span class="rw-filtr-skryt">Skrýt</span><span class="rw-filtr-zobrazit">Zobrazit</span> podrobný filtr</summary>';
    $html .= '<form class="rw-filtr-panel" id="rw-filtr" method="get" action="" role="search" aria-label="Filtr nabídek">';
    $html .= '<div class="rw-filtr-mrizka">';

    $html .= '<div class="rw-pole"><label class="rw-popisek" for="rw-typ-nabidky">Typ nabídky</label>'
        . '<select id="rw-typ-nabidky" name="prodane">'
        . '<option value="">Prodej (' . $nabizene . ')</option>'
        . '<option value="1"' . ($p['prodane'] ? ' selected' : '') . '>Prodej i prodané (' . $vsechny . ')</option>'
        . '</select></div>';

    $typy = $moznosti['typy'] ?? [];
    if ($p['typ'] !== '' && !isset($typy[$p['typ']])) {
        $typy[$p['typ']] = 0;
    }
    $html .= '<div class="rw-pole"><label class="rw-popisek" for="rw-typ">Typ nemovitosti</label><select id="rw-typ" name="typ">'
        . '<option value="">Typ nemovitosti</option>';
    foreach ($typy as $typ => $n) {
        $typ = (string) $typ;
        $html .= '<option value="' . tn_e($typ) . '"' . ($typ === $p['typ'] ? ' selected' : '') . '>'
            . tn_e($typ) . ($n > 0 ? ' (' . (int) $n . ')' : '') . '</option>';
    }
    $html .= '</select></div>';

    $vybrane = $p['lokality'] !== [] ? $p['lokality'] : ($p['lokalita'] !== '' ? [$p['lokalita']] : []);
    $lokality = $moznosti['lokality'] ?? [];
    foreach ($vybrane as $lokalita) {
        $lokality[$lokalita] ??= 0;
    }
    uksort($lokality, fn ($a, $b): int => [tn_klic((string) $a), (string) $a] <=> [tn_klic((string) $b), (string) $b]);
    $html .= '<div class="rw-pole rw-pole--cely" role="group" aria-labelledby="rw-lokalita-popisek">'
        . '<div class="rw-popisek" id="rw-lokalita-popisek">Lokalita</div><div class="rw-lokality">';
    foreach ($lokality as $lokalita => $n) {
        $lokalita = (string) $lokalita;
        $html .= '<div class="rw-check"><label><input type="checkbox" name="lokalita[]" value="' . tn_e($lokalita) . '"'
            . (in_array($lokalita, $vybrane, true) ? ' checked' : '') . '><span class="rw-check-ctverec" aria-hidden="true"></span>'
            . '<span class="rw-check-text">' . tn_e($lokalita) . ($n > 0 ? ' <span class="rw-check-pocet">(' . (int) $n . ')</span>' : '')
            . '</span></label></div>';
    }
    $html .= '</div></div>';

    $cislo = fn (int $hodnota): string => $hodnota > 0 ? (string) $hodnota : '';
    $html .= '<details class="rw-dalsi rw-pole--cely"' . ($p['cena_od'] > 0 || $p['cena_do'] > 0 || $p['loznice'] > 0 ? ' open' : '') . '>'
        . '<summary class="rw-dalsi-prepnout">' . TN_REMAX_IKONA_SIPKA . ' Další parametry</summary><div class="rw-dalsi-mrizka">';
    $html .= '<div class="rw-pole"><div class="rw-popisek">Cena</div><div class="rw-dvojice">'
        . '<input name="cena_od" type="number" inputmode="numeric" min="0" step="1000" placeholder="Cena od (€)" aria-label="Cena od (€)" value="' . tn_e($cislo($p['cena_od'])) . '">'
        . '<input name="cena_do" type="number" inputmode="numeric" min="0" step="1000" placeholder="Cena do (€)" aria-label="Cena do (€)" value="' . tn_e($cislo($p['cena_do'])) . '">'
        . '</div></div>';
    $html .= '<div class="rw-pole"><label class="rw-popisek" for="rw-loznice">Ložnice</label><select id="rw-loznice" name="loznice">';
    foreach ([0 => 'Libovolně', 1 => '1 a více', 2 => '2 a více', 3 => '3 a více', 4 => '4 a více'] as $hodnota => $popis) {
        $html .= '<option value="' . ($hodnota === 0 ? '' : $hodnota) . '"' . ($p['loznice'] === $hodnota ? ' selected' : '') . '>' . $popis . '</option>';
    }
    $html .= '</select></div></div></details>';

    $vychozi = tn_parametry([]);
    if ($p['razeni'] !== $vychozi['razeni']) {
        $html .= '<input type="hidden" name="razeni" value="' . tn_e($p['razeni']) . '">';
    }
    $filtr = tn_dotaz($p, ['razeni' => $vychozi['razeni'], 'strana' => 1]) !== '';
    $html .= '<div class="rw-tlacitka rw-pole--cely' . ($filtr ? ' rw-tlacitka--vyber' : '') . '">'
        . '<button type="submit" class="rw-tlacitko rw-tlacitko--cervene">Hledat nabídky (' . $pocet . ')</button>';
    if ($filtr) {
        $html .= '<a class="rw-zrusit" href="./" title="Kliknutím zrušíte filtr" aria-label="Zrušit filtr">' . TN_REMAX_IKONA_ZRUSIT . '</a>';
    }
    return $html . '</div></div></form></details>';
}

/** Řazení: na počítači záložky (odkazy), na mobilu výběr s tlačítkem Seřadit; filtry zůstanou zachované. */
function tn_remax_razeni_html(array $p): string
{
    $skryta = '';
    foreach (['typ', 'lokalita', 'cena_od', 'cena_do', 'loznice'] as $klic) {
        if ($p[$klic] !== '' && $p[$klic] !== 0) {
            $skryta .= '<input type="hidden" name="' . $klic . '" value="' . tn_e((string) $p[$klic]) . '">';
        }
    }
    foreach ($p['lokality'] as $lokalita) {
        $skryta .= '<input type="hidden" name="lokalita[]" value="' . tn_e($lokalita) . '">';
    }
    if ($p['prodane']) {
        $skryta .= '<input type="hidden" name="prodane" value="1">';
    }
    $html = '<nav class="rw-razeni" aria-label="Řazení nabídek">';
    $html .= '<form class="rw-razeni-vyber" method="get" action="">' . $skryta
        . '<label class="rw-skryte" for="rw-razeni">Řazení</label><select id="rw-razeni" name="razeni">';
    foreach (TN_REMAX_RAZENI as $hodnota => $popis) {
        $html .= '<option value="' . $hodnota . '"' . ($p['razeni'] === $hodnota ? ' selected' : '') . '>' . $popis . '</option>';
    }
    $html .= '</select><button type="submit" class="rw-tlacitko">Seřadit</button></form>';
    $html .= '<ul class="rw-razeni-zalozky">';
    foreach (TN_REMAX_RAZENI as $hodnota => $popis) {
        $odkaz = tn_e('./' . tn_dotaz($p, ['razeni' => $hodnota, 'strana' => 1]));
        $html .= $p['razeni'] === $hodnota
            ? '<li class="rw-aktivni"><a href="' . $odkaz . '" aria-current="true">' . $popis . '</a></li>'
            : '<li><a href="' . $odkaz . '">' . $popis . '</a></li>';
    }
    return $html . '</ul></nav>';
}
```

## Výsledek runneru

- čas: 2026-12-14 22:16:52
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.0
- větev: task/T02-02
- základ: task/T02-01
- commit: e2b4b6a5a45a223378e854efceadc12d9bb92aa9
- změněné soubory: public/lib/render-remax-filtry.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
