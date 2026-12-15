---
id: T04-07
nazev: Detail nabídky jako na remax-west.cz (render-remax-detail.php, nový)
soubory:
  - public/lib/render-remax-detail.php
akceptace: npx vitest run tests/davka-04/render-remax-detail.test.mjs
zavisi_na: T04-06
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Obsah detailu REMAX West: cena a adresa nahoře, tři fotky, popis, makléř s formulářem, informace, mapa.

Vytvoř nový soubor `public/lib/render-remax-detail.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Detail nabídky ve variantě REMAX West: věrná kopie rozložení detailu z remax-west.cz (nadpis s adresou a cenou,
// tři fotky, popis a parametry vlevo, makléř s formulářem vpravo, podrobné informace, mapa přes celou šířku).
// Texty z API se escapují přes tn_e. Fotky prohlíží src/scripts/galerie.js, bez JavaScriptu fungují jako odkazy.
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/prosemirror.php';
require_once __DIR__ . '/render-mapa.php';
require_once __DIR__ . '/render-poptavka.php';
require_once __DIR__ . '/render-remax-karta.php';

/** $d = tn_detail(); $ted = čas zobrazení formuláře; $poptavka = výsledek odeslání z adresy (tn_poptavka_vysledek). */
function tn_remax_detail_html(array $d, int $ted, string $poptavka = ''): string
{
    $id = (int) $d['id'];
    $titulek = $d['titulek'] !== '' ? $d['titulek'] : 'Nabídka ' . $id;
    $mapa = tn_mapa_body([$d]);
    $adresa = implode(', ', array_unique(array_filter([$d['lokalita'], $d['obec']], fn (string $s): bool => $s !== '')));

    $html = '<article class="rd"><div class="rw-obal"><header class="rd-titulek">';
    $html .= '<h1>' . tn_e($titulek) . '</h1>';
    $html .= '<p class="rd-adresa">' . tn_e($adresa !== '' ? $adresa : 'Tenerife');
    if ($mapa !== []) {
        $html .= ' <a class="rd-odkaz" href="#mapa">mapa' . TN_REMAX_PIN . '</a>';
    }
    $html .= '</p><p class="rd-cena">' . tn_e(tn_cena($d['cena'])) . '</p>';
    if ($d['stav'] !== 'na-prodej' && isset(TN_REMAX_STAVY[$d['stav']])) {
        $html .= '<p class="rd-stav">' . TN_REMAX_STAVY[$d['stav']] . '</p>';
    }
    $html .= '</header>' . tn_remax_galerie_html($d['fotky'], $titulek);

    $html .= '<div class="rd-hlavni"><div class="rd-vlevo">';
    $popis = tn_popis_html($d['popis']);
    if ($popis !== '') {
        $html .= '<section class="rd-popis"><h2>' . tn_e($titulek) . '</h2>' . $popis . '</section>';
    }
    $html .= '<dl class="rd-parametry">' . tn_remax_radky_html([
        'Cena' => tn_cena($d['cena']),
        'Číslo nabídky' => (string) $id,
        'Lokalita' => $d['lokalita'],
        'Obec' => $d['obec'],
    ]) . '</dl></div>';

    $html .= '<div class="rd-vpravo"><section class="rd-makler"><h2>Kontaktujte makléře nemovitosti</h2>'
        . '<p class="rd-makler-jmeno">Robert Benoni</p>'
        . '<p><a href="mailto:' . TN_KONTAKT_EMAIL . '">' . TN_KONTAKT_EMAIL . '</a></p></section>'
        . tn_poptavka_html($id, $ted, $poptavka, 'Potřebujete poradit / máte zájem o prohlídku?') . '</div>';
    $html .= '</div></div>';

    $radky = [
        'Kategorie' => $d['typ'],
        'Stav nabídky' => TN_REMAX_STAVY[$d['stav']] ?? '',
        'Plocha' => $d['plocha'] > 0 ? tn_cislo((int) $d['plocha']) . "\u{00A0}m²" : '',
        'Ložnice' => $d['loznice'] > 0 ? (string) $d['loznice'] : '',
        'Koupelny' => $d['koupelny'] > 0 ? (string) $d['koupelny'] : '',
    ];
    foreach ($d['vybaveni'] as $polozka) {
        $radky[ucfirst($polozka)] = 'Ano';
    }
    $html .= '<section class="rd-informace"><div class="rw-obal"><h2>Podrobné informace</h2><dl>'
        . tn_remax_radky_html($radky) . '</dl></div></section>';

    if ($mapa !== []) {
        $bod = sprintf('%.5F', $mapa[0]['lat']) . '/' . sprintf('%.5F', $mapa[0]['lng']);
        $odkaz = 'https://www.openstreetmap.org/?mlat=' . str_replace('/', '&mlon=', $bod) . '#map=15/' . $bod;
        $html .= '<section class="rd-mapa" id="mapa" aria-label="Poloha nemovitosti">'
            . '<a class="rd-mapa-odkaz" href="' . tn_e($odkaz) . '" rel="noopener">Otevřít větší mapu</a>'
            . '<div class="mapa rd-mapa-plocha" data-mapa="' . tn_mapa_data($mapa) . '" data-priblizeni="14" role="region" aria-label="Mapa s přibližnou polohou nabídky"></div>'
            . '</section>';
    }
    return $html . '</article>';
}

/** Řádky „název: hodnota“ do seznamu dl; prázdné hodnoty se vynechají. */
function tn_remax_radky_html(array $radky): string
{
    $html = '';
    foreach ($radky as $nazev => $hodnota) {
        if ($hodnota !== '') {
            $html .= '<div class="rd-radek"><dt>' . tn_e((string) $nazev) . '</dt><dd>' . tn_e($hodnota) . '</dd></div>';
        }
    }
    return $html;
}

/**
 * Fotky: jedna velká a dvě menší, ostatní skryté (CSS). Tlačítko otevře prohlížení fotek; bez JavaScriptu skočí na
 * #fotky a CSS (:target) ukáže všechny.
 */
function tn_remax_galerie_html(array $fotky, string $titulek): string
{
    $fotky = array_values($fotky);
    $celkem = count($fotky);
    if ($celkem === 0) {
        return '';
    }
    $html = '<div class="rd-fotky rd-fotky--' . min(3, $celkem) . '" id="fotky" data-galerie>';
    foreach ($fotky as $i => $foto) {
        $alt = $i === 0 ? $titulek : 'Fotka ' . ($i + 1) . ' z ' . $celkem;
        $html .= '<a class="rd-foto" href="' . tn_e($foto) . '"><img src="' . tn_e($foto) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'
            . ($i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') . ' decoding="async"></a>';
    }
    if ($celkem > 1) {
        $html .= '<a class="rw-tlacitko rd-fotky-vse" href="#fotky" data-galerie-vse>Zobrazit fotografie (' . $celkem . ')</a>';
    }
    return $html . '</div>';
}
```

## Výsledek runneru

- čas: 2026-12-15 22:36:51
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.8
- větev: task/T04-07
- základ: task/T04-06
- commit: b054a991ea42f091917cd5a695b35854b58f983e
- změněné soubory: public/lib/render-remax-detail.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
