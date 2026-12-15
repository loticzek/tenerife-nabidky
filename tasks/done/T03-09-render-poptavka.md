---
id: T03-09
nazev: Poptávkový formulář (render-poptavka.php, nový)
soubory:
  - public/lib/render-poptavka.php
akceptace: npx vitest run tests/davka-03/render-poptavka.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. HTML formuláře „Máte o tuto nemovitost zájem?“ a zprávy po odeslání.

Vytvoř nový soubor `public/lib/render-poptavka.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Poptávkový formulář u nabídky (HTML pro detail) a zpráva po odeslání. Formulář posílá poptavka.php (POST), které
// přesměruje zpět na detail s parametrem poptavka=<výsledek>. Funguje bez JavaScriptu.
declare(strict_types=1);

require_once __DIR__ . '/format.php';

const TN_KONTAKT_EMAIL = 'west@re-max.cz';
// Zprávy po odeslání podle výsledku z tn_poptavka_zpracuj; [text, je to chyba].
const TN_POPTAVKA_ZPRAVY = [
    'odeslano' => ['Děkujeme, poptávka je odeslaná. Robert se vám brzy ozve.', false],
    'chyba' => ['Poptávku se nepodařilo odeslat. Zkontrolujte prosím jméno, e-mail a telefon a zkuste to znovu.', true],
    'limit' => ['Odeslali jste několik poptávek za sebou. Zkuste to prosím za hodinu, nebo napište e-mail.', true],
    'vypnuto' => ['Formulář teď nefunguje. Napište prosím Robertovi e-mail.', true],
    'server' => ['Poptávku se teď nepodařilo uložit. Zkuste to prosím později, nebo napište Robertovi e-mail.', true],
];

/** Výsledek odeslání z adresy (?poptavka=…), jen známé hodnoty; jinak prázdný řetězec. */
function tn_poptavka_vysledek(mixed $hodnota): string
{
    return is_string($hodnota) && isset(TN_POPTAVKA_ZPRAVY[$hodnota]) ? $hodnota : '';
}

/** Blok „Máte o tuto nemovitost zájem?“ s formulářem. $ted = čas zobrazení (časová pojistka), $vysledek z adresy. */
function tn_poptavka_html(int $id, int $ted, string $vysledek = ''): string
{
    $predmet = rawurlencode('Zájem o nabídku ' . $id);
    $email = '<a href="mailto:' . TN_KONTAKT_EMAIL . '?subject=' . tn_e($predmet) . '">' . TN_KONTAKT_EMAIL . '</a>';
    $html = '<aside class="detail-zajem" id="zajem" aria-labelledby="zajem-nadpis">';
    $html .= '<h2 id="zajem-nadpis">Máte o tuto nemovitost zájem?</h2>';
    if (isset(TN_POPTAVKA_ZPRAVY[$vysledek])) {
        [$text, $chyba] = TN_POPTAVKA_ZPRAVY[$vysledek];
        $html .= '<p class="poptavka-zprava poptavka-zprava--' . ($chyba ? 'chyba' : 'ok') . '" role="' . ($chyba ? 'alert' : 'status') . '">'
            . tn_e($text) . '</p>';
        if (!$chyba) {
            return $html . '<p>Kdybyste chtěli něco doplnit, napište na ' . $email . ' a uveďte číslo nabídky ' . $id . '.</p></aside>';
        }
    }
    $html .= '<p>Napište Robertovi, rád vám řekne víc a domluví prohlídku.</p>';
    $html .= '<form class="poptavka" method="post" action="poptavka.php">';
    $html .= '<input type="hidden" name="nabidka" value="' . $id . '">';
    $html .= '<input type="hidden" name="t" value="' . $ted . '">';
    $html .= '<div class="poptavka-past" aria-hidden="true"><label for="poptavka-web">Tohle pole nevyplňujte</label>'
        . '<input id="poptavka-web" name="web" type="text" tabindex="-1" autocomplete="off"></div>';
    $html .= '<p class="poptavka-pole"><label for="poptavka-jmeno">Jméno a příjmení</label>'
        . '<input id="poptavka-jmeno" name="jmeno" type="text" required minlength="2" maxlength="80" autocomplete="name"></p>';
    $html .= '<p class="poptavka-pole"><label for="poptavka-email">E-mail</label>'
        . '<input id="poptavka-email" name="email" type="email" required maxlength="120" autocomplete="email"></p>';
    $html .= '<p class="poptavka-pole"><label for="poptavka-telefon">Telefon <span class="poptavka-nepovinne">(nepovinné)</span></label>'
        . '<input id="poptavka-telefon" name="telefon" type="tel" maxlength="25" autocomplete="tel" inputmode="tel"></p>';
    $html .= '<p class="poptavka-pole poptavka-pole--zprava"><label for="poptavka-zprava">Zpráva <span class="poptavka-nepovinne">(nepovinné)</span></label>'
        . '<textarea id="poptavka-zprava" name="zprava" rows="4" maxlength="2000"'
        . ' placeholder="Např. kdy byste chtěli prohlídku nebo na co se chcete zeptat"></textarea></p>';
    $html .= '<p class="poptavka-souhlas">Údaje použijeme jen k odpovědi na vaši poptávku. '
        . '<a href="ochrana-osobnich-udaju/">Jak s nimi zacházíme</a></p>';
    $html .= '<p class="poptavka-odeslat"><button class="tlacitko" type="submit">Odeslat poptávku</button></p>';
    $html .= '</form>';
    $html .= '<p class="poptavka-alternativa">Raději e-mailem? Napište na ' . $email . ' a uveďte číslo nabídky ' . $id . '.</p>';
    return $html . '</aside>';
}
```

## Výsledek runneru

- čas: 2026-12-15 20:05:44
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T03-09
- základ: main
- commit: 5f6574dc8adc0ffaf0d5882094545070fecb7aeb
- změněné soubory: public/lib/render-poptavka.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
