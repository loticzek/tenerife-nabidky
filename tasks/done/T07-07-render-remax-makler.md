---
id: T07-07
nazev: Makléř a formulář jako remax-west.cz (render-remax-makler.php)
soubory:
  - public/lib/render-remax-makler.php
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "render-remax-makler.php"
zavisi_na: T07-01
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Zatím nic; připravený sloupec s Robertem a formulářem podle předlohy.

Vytvoř nový soubor `public/lib/render-remax-makler.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Pravý sloupec detailu REMAX West: makléř a formulář podle remax-west.cz (stejné texty, pořadí polí a hvězdičky).
// Formulář posílá poptavka.php stejně jako ve variantě Claude; bez JavaScriptu funguje také.
declare(strict_types=1);

require_once __DIR__ . '/format.php';
require_once __DIR__ . '/render-poptavka.php';

const TN_MAKLER_JMENO = 'Robert Benoni';
const TN_MAKLER_TELEFON = '+420 777 990 303';
const TN_MAKLER_EMAIL = 'robert.benoni@re-max.cz';
const TN_MAKLER_PROFIL = 'https://www.remax-west.cz/makleri/';
const TN_MAKLER_DOTAZ = 'Dobrý den, zaujala mne tato nemovitost. Mohli bychom se domluvit na prohlídce?';
const TN_MAKLER_SIPKA = '<svg viewBox="0 0 256 512" width="6" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="50" d="M20 45l211 211L20 467"/></svg>';

/** $ted = čas zobrazení formuláře (časová pojistka); $vysledek = výsledek odeslání z adresy (tn_poptavka_vysledek). */
function tn_remax_makler_html(int $id, int $ted, string $vysledek = ''): string
{
    $html = '<div class="rd-vpravo"><section class="rd-makler"><h2>Kontaktujte makléře nemovitosti</h2>'
        . '<div class="rd-makler-foto" role="img" aria-label="' . TN_MAKLER_JMENO . '"></div>'
        . '<p class="rd-makler-jmeno">' . TN_MAKLER_JMENO . '</p>'
        . '<p><a href="tel:' . str_replace(' ', '', TN_MAKLER_TELEFON) . '">' . TN_MAKLER_TELEFON . '</a></p>'
        . '<p><a class="rd-makler-email" href="mailto:' . TN_MAKLER_EMAIL . '?subject=' . rawurlencode('Zájem o nabídku ' . $id) . '">' . TN_MAKLER_EMAIL . '</a></p>'
        . '<p class="rd-makler-profil"><a href="' . TN_MAKLER_PROFIL . '" rel="noopener">Detail makléře ' . TN_MAKLER_SIPKA . '</a></p></section>';
    $html .= '<section class="rd-zajem" id="zajem" aria-labelledby="zajem-nadpis"><h2 id="zajem-nadpis">Potřebujete poradit/máte zájem o prohlídku?</h2>';
    if (isset(TN_POPTAVKA_ZPRAVY[$vysledek])) {
        [$text, $chyba] = TN_POPTAVKA_ZPRAVY[$vysledek];
        $html .= '<p class="poptavka-zprava poptavka-zprava--' . ($chyba ? 'chyba' : 'ok') . '" role="' . ($chyba ? 'alert' : 'status') . '">' . tn_e($text) . '</p>';
        if (!$chyba) {
            return $html . '</section></div>';
        }
    }
    return $html . tn_remax_formular_html($id, $ted) . '</section></div>';
}

function tn_remax_formular_html(int $id, int $ted): string
{
    $povinne = ' <span class="rd-povinne" aria-hidden="true">*</span>';
    $pole = fn (string $nazev, string $popisek, string $prvek): string => '<p class="poptavka-pole"><label for="poptavka-' . $nazev . '">' . $popisek . '</label>' . $prvek . '</p>';
    return '<form class="poptavka" method="post" action="poptavka.php">'
        . '<input type="hidden" name="nabidka" value="' . $id . '"><input type="hidden" name="t" value="' . $ted . '">'
        . '<div class="poptavka-past" aria-hidden="true"><label for="poptavka-web">Tohle pole nevyplňujte</label>'
        . '<input id="poptavka-web" name="web" type="text" tabindex="-1" autocomplete="off"></div>'
        . $pole('jmeno', 'Jméno a příjmení' . $povinne, '<input id="poptavka-jmeno" name="jmeno" type="text" required minlength="2" maxlength="80" autocomplete="name">')
        . $pole('telefon', 'Telefon', '<input id="poptavka-telefon" name="telefon" type="tel" maxlength="25" autocomplete="tel" inputmode="tel">')
        . $pole('email', 'E-mail' . $povinne, '<input id="poptavka-email" name="email" type="email" required maxlength="120" autocomplete="email">')
        . $pole('zprava', 'Dotaz' . $povinne, '<textarea id="poptavka-zprava" name="zprava" rows="4" required maxlength="2000">' . tn_e(TN_MAKLER_DOTAZ) . '</textarea>')
        . '<p class="rd-souhlas">Beru na vědomí <a href="ochrana-osobnich-udaju/">zpracování osobních údajů</a></p>'
        . '<p class="rd-odeslat"><button class="rw-tlacitko" type="submit">Odeslat</button></p></form>';
}
```

## Výsledek runneru

- čas: 2026-12-16 14:57:54
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T07-07
- základ: task/T07-01
- commit: 14dd9464e65b64b9d44b290f7ac3b98c282a2535
- změněné soubory: public/lib/render-remax-makler.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
