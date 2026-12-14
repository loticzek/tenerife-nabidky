---
id: T02-05
nazev: Volba varianty vzhledu a lišta s přepínačem (varianta.php, nový)
soubory:
  - public/lib/varianta.php
akceptace: npx vitest run tests/davka-02/varianta.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Lišta „Varianta vzhledu: Claude | REMAX West“; volba se pamatuje v cookie půl roku.

Vytvoř nový soubor `public/lib/varianta.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Varianty vzhledu webu, ze kterých si Robert vybere: „claude“ (výpis z dávky 1, Robert osobně) a „remax“ (věrná kopie
// výpisu remax-west.cz). Volba: parametr varianta v adrese (uloží se do cookie), jinak cookie, jinak výchozí varianta.
declare(strict_types=1);

require_once __DIR__ . '/format.php';

const TN_VARIANTY = ['claude' => 'Claude', 'remax' => 'REMAX West'];
const TN_VARIANTA_VYCHOZI = 'claude';
const TN_VARIANTA_COOKIE = 'tn_varianta';

/** Zvolená varianta: ['varianta' => klíč z TN_VARIANTY, 'ulozit' => true, když adresa mění uloženou volbu]. */
function tn_varianta(array $get, array $cookie): array
{
    $ulozena = $cookie[TN_VARIANTA_COOKIE] ?? null;
    $ulozena = is_string($ulozena) && isset(TN_VARIANTY[$ulozena]) ? $ulozena : null;
    $zAdresy = $get['varianta'] ?? null;
    if (is_string($zAdresy) && isset(TN_VARIANTY[$zAdresy])) {
        return ['varianta' => $zAdresy, 'ulozit' => $zAdresy !== $ulozena];
    }
    return ['varianta' => $ulozena ?? TN_VARIANTA_VYCHOZI, 'ulozit' => false];
}

/** Varianta pro tuto stránku; novou volbu z adresy uloží do cookie na 180 dní (jen tato složka webu). */
function tn_varianta_z_pozadavku(): string
{
    $volba = tn_varianta($_GET, $_COOKIE);
    header('Vary: Cookie');
    if ($volba['ulozit']) {
        setcookie(TN_VARIANTA_COOKIE, $volba['varianta'], [
            'expires' => time() + 180 * 86400,
            'secure' => !in_array($_SERVER['HTTPS'] ?? '', ['', 'off'], true),
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
    }
    return $volba['varianta'];
}

/** Lišta nad hlavičkou s odkazy na obě varianty. $odkaz = adresa této stránky bez varianty (např. „./?typ=Vila“). */
function tn_prepinac_html(string $aktivni, string $odkaz): string
{
    $html = '<nav class="prepinac" aria-label="Varianta vzhledu"><div class="prepinac-obal">'
        . '<span class="prepinac-popis">Varianta vzhledu:</span>';
    foreach (TN_VARIANTY as $klic => $nazev) {
        $adresa = $odkaz . (str_contains($odkaz, '?') ? '&' : '?') . 'varianta=' . $klic;
        $html .= $klic === $aktivni
            ? '<a class="prepinac-volba prepinac-volba--aktivni" href="' . tn_e($adresa) . '" aria-current="true">' . $nazev . '</a>'
            : '<a class="prepinac-volba" href="' . tn_e($adresa) . '">' . $nazev . '</a>';
    }
    return $html . '</div></nav>';
}
```

## Výsledek runneru

- čas: 2026-12-14 22:18:20
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T02-05
- základ: main
- commit: beb79adfec221adbc10df08eeadbf993b4d94ea7
- změněné soubory: public/lib/varianta.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
