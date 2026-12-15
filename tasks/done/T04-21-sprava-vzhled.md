---
id: T04-21
nazev: Stránky správy poptávek (sprava-vzhled.php, nový)
soubory:
  - public/lib/sprava-vzhled.php
akceptace: npx vitest run tests/davka-04/sprava-vzhled.test.mjs
zavisi_na: T04-20
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Seznam poptávek, detail se stavem a historií, výmaz a export do Excelu.

Vytvoř nový soubor `public/lib/sprava-vzhled.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// HTML stránek správy poptávek (převzato z RSH admin-view.php a upraveno). Každý údaj jde ven jen přes tn_e: v databázi
// je přesně to, co zájemce napsal do formuláře.
declare(strict_types=1);

require_once __DIR__ . '/format.php';

const TN_SPRAVA_STAVY = [
    'NEW' => 'Nová',
    'CONTACTED' => 'Ozval jsem se',
    'VIEWING' => 'Prohlídka domluvena',
    'SOLD' => 'Koupeno',
    'NO_INTEREST' => 'Nemá zájem',
    'NO_RESPONSE' => 'Bez odezvy',
];

/** Datum a čas v pražském čase. */
function tn_sprava_datum(int $cas, string $tvar = 'j. n. Y H:i'): string
{
    return (new DateTimeImmutable('@' . $cas))->setTimezone(new DateTimeZone('Europe/Prague'))->format($tvar);
}

/** Skryté pole s CSRF tokenem. */
function tn_sprava_csrf_pole(string $csrf): string
{
    return '<input type="hidden" name="csrf" value="' . tn_e($csrf) . '">';
}

/** Celá stránka. $kdo = přihlášený uživatel (null = nepřihlášen), $zprava = hláška nad obsahem. */
function tn_sprava_stranka(string $titulek, string $obsah, ?string $kdo = null, string $csrf = '', string $zprava = ''): string
{
    $menu = '<a href="../">Zpět na web</a>';
    if ($kdo !== null) {
        $menu = '<a href="?a=seznam">Poptávky</a> <a href="?a=heslo">Změnit heslo</a> ' . $menu
            . ' <form method="post" action="?a=odhlasit">' . tn_sprava_csrf_pole($csrf)
            . '<span>' . tn_e($kdo) . '</span> <button type="submit">Odhlásit</button></form>';
    }
    return '<!doctype html><html lang="cs"><head><meta charset="utf-8">'
        . '<meta name="viewport" content="width=device-width, initial-scale=1">'
        . '<meta name="robots" content="noindex,nofollow">'
        . '<title>' . tn_e($titulek) . ' | Správa poptávek</title>'
        . '<style>*{box-sizing:border-box}body{font-family:Arial,sans-serif;line-height:1.5;color:#0c2749;background:#f7f5ee;margin:0 auto;max-width:1000px;padding:16px}'
        . 'nav{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-bottom:16px}nav form{margin-left:auto}'
        . '.tabulka{overflow-x:auto}table{border-collapse:collapse;width:100%;background:#fff}th,td{border:1px solid #d5d9e0;padding:8px;text-align:left;vertical-align:top}'
        . 'input,select{font:inherit;max-width:100%;padding:8px}button{font:inherit;background:#0043ff;color:#fff;border:0;padding:10px 16px;cursor:pointer}'
        . '.smazat{background:#b3261e}.nova{font-weight:bold}.text{white-space:pre-line}.zprava{background:#fff;border-left:4px solid #0043ff;padding:8px 12px}</style>'
        . '</head><body><nav>' . $menu . '</nav><main><h1>' . tn_e($titulek) . '</h1>'
        . ($zprava !== '' ? '<p class="zprava" role="status">' . tn_e($zprava) . '</p>' : '')
        . $obsah . '</main></body></html>';
}

function tn_sprava_html_prihlaseni(string $zprava = ''): string
{
    return tn_sprava_stranka('Přihlášení', '<form method="post" action="?a=prihlasit">'
        . '<p><label>Jméno<br><input name="jmeno" autocomplete="username" autocapitalize="none" required></label></p>'
        . '<p><label>Heslo<br><input name="heslo" type="password" autocomplete="current-password" required></label></p>'
        . '<p><button type="submit">Přihlásit</button></p></form>', null, '', $zprava);
}

/** Změna vlastního hesla: současné heslo a nové dvakrát. */
function tn_sprava_html_heslo(string $kdo, string $csrf, string $zprava = ''): string
{
    return tn_sprava_stranka('Změnit heslo', '<form method="post" action="?a=heslo">' . tn_sprava_csrf_pole($csrf)
        . '<input name="jmeno" value="' . tn_e($kdo) . '" autocomplete="username" hidden>'
        . '<p><label>Současné heslo<br><input name="heslo" type="password" autocomplete="current-password" required></label></p>'
        . '<p><label>Nové heslo (12 až 72 znaků)<br><input name="nove" type="password" autocomplete="new-password" minlength="12" maxlength="72" required></label></p>'
        . '<p><label>Nové heslo znovu<br><input name="nove2" type="password" autocomplete="new-password" minlength="12" maxlength="72" required></label></p>'
        . '<p><button type="submit">Změnit heslo</button></p></form>'
        . '<p>Po změně se odhlásí všechna ostatní přihlášení tohoto účtu. Když heslo zapomeneš, nové nastaví správce webu.</p>', $kdo, $csrf, $zprava);
}

/**
 * Seznam poptávek, nejnovější nahoře, a export CSV.
 *
 * @param list<array<string, mixed>> $poptavky
 */
function tn_sprava_html_seznam(array $poptavky, string $kdo, string $csrf, string $zprava = ''): string
{
    if ($poptavky === []) {
        return tn_sprava_stranka('Poptávky', '<p>Zatím žádné poptávky.</p>', $kdo, $csrf, $zprava);
    }
    $obsah = '<p>Celkem: ' . count($poptavky) . '</p><div class="tabulka"><table><thead><tr><th>Přišla</th><th>Jméno</th><th>Nabídka</th><th>Stav</th></tr></thead><tbody>';
    foreach ($poptavky as $p) {
        $obsah .= '<tr' . ($p['status'] === 'NEW' ? ' class="nova"' : '') . '><td>' . tn_e(tn_sprava_datum((int) $p['created_at'])) . '</td>'
            . '<td><a href="?a=detail&amp;id=' . (int) $p['id'] . '">' . tn_e((string) $p['jmeno']) . '</a></td>'
            . '<td>' . (int) $p['nabidka'] . ' – ' . tn_e((string) $p['nabidka_titulek']) . '</td>'
            . '<td>' . tn_e(TN_SPRAVA_STAVY[$p['status']] ?? (string) $p['status']) . '</td></tr>';
    }
    $obsah .= '</tbody></table></div><form method="post" action="?a=export">' . tn_sprava_csrf_pole($csrf)
        . '<p><button type="submit">Stáhnout CSV</button> Soubor obsahuje osobní údaje: po použití ho smaž a nikam ho neposílej.</p></form>';
    return tn_sprava_stranka('Poptávky', $obsah, $kdo, $csrf, $zprava);
}

/**
 * Detail poptávky, změna stavu, historie a odkaz na výmaz.
 *
 * @param array<string, mixed> $p
 * @param list<array<string, mixed>> $historie
 */
function tn_sprava_html_detail(array $p, array $historie, string $kdo, string $csrf, string $zprava = ''): string
{
    $id = (int) $p['id'];
    $telefon = (string) $p['telefon'];
    $email = tn_e((string) $p['email']);
    $obsah = '<table><tbody>'
        . '<tr><th>Jméno</th><td>' . tn_e((string) $p['jmeno']) . '</td></tr>'
        . '<tr><th>E-mail</th><td><a href="mailto:' . $email . '">' . $email . '</a></td></tr>'
        . '<tr><th>Telefon</th><td>' . ($telefon === '' ? 'neuvedl' : '<a href="tel:' . tn_e((string) preg_replace('/[^0-9+]/', '', $telefon)) . '">' . tn_e($telefon) . '</a>') . '</td></tr>'
        . '<tr><th>Nabídka</th><td><a href="../nabidka.php?id=' . (int) $p['nabidka'] . '">' . (int) $p['nabidka'] . ' – ' . tn_e((string) $p['nabidka_titulek']) . '</a></td></tr>'
        . '<tr><th>Zpráva</th><td class="text">' . ((string) $p['zprava'] === '' ? '–' : tn_e((string) $p['zprava'])) . '</td></tr>'
        . '<tr><th>Přišla</th><td>' . tn_e(tn_sprava_datum((int) $p['created_at'])) . '</td></tr>'
        . '</tbody></table>';
    $obsah .= '<h2>Stav</h2><form method="post" action="?a=stav&amp;id=' . $id . '">' . tn_sprava_csrf_pole($csrf) . '<select name="stav" aria-label="Stav poptávky">';
    foreach (TN_SPRAVA_STAVY as $stav => $nazev) {
        $obsah .= '<option value="' . $stav . '"' . ($stav === $p['status'] ? ' selected' : '') . '>' . $nazev . '</option>';
    }
    $obsah .= '</select> <button type="submit">Uložit stav</button></form>';
    if ($historie !== []) {
        $obsah .= '<h2>Historie</h2><table><thead><tr><th>Kdy</th><th>Stav</th><th>Kdo</th></tr></thead><tbody>';
        foreach ($historie as $zmena) {
            $obsah .= '<tr><td>' . tn_e(tn_sprava_datum((int) $zmena['changed_at'])) . '</td><td>'
                . tn_e(TN_SPRAVA_STAVY[$zmena['status']] ?? (string) $zmena['status']) . '</td><td>' . tn_e((string) $zmena['kdo']) . '</td></tr>';
        }
        $obsah .= '</tbody></table>';
    }
    $obsah .= '<h2>Výmaz na žádost</h2><p><a href="?a=smazat&amp;id=' . $id . '">Smazat poptávku i s historií</a></p>';
    return tn_sprava_stranka('Poptávka č. ' . $id, $obsah, $kdo, $csrf, $zprava);
}

/** Potvrzení výmazu. */
function tn_sprava_html_smazat(int $id, string $kdo, string $csrf): string
{
    return tn_sprava_stranka('Smazat poptávku č. ' . $id, '<p>Opravdu smazat poptávku č. ' . $id . ' i s historií? Nejde to vrátit.</p>'
        . '<form method="post" action="?a=smazat&amp;id=' . $id . '">' . tn_sprava_csrf_pole($csrf)
        . '<button type="submit" class="smazat">Ano, smazat</button> <a href="?a=detail&amp;id=' . $id . '">Zpět</a></form>', $kdo, $csrf);
}

/**
 * Export do CSV pro Excel (UTF-8 s BOM, středník). Buňky, které by Excel spustil jako vzorec, dostanou apostrof.
 *
 * @param list<array<string, mixed>> $poptavky
 */
function tn_sprava_csv(array $poptavky): string
{
    $radky = [['id', 'prisla', 'jmeno', 'email', 'telefon', 'nabidka', 'titulek', 'zprava', 'stav']];
    foreach ($poptavky as $p) {
        $radky[] = [$p['id'], tn_sprava_datum((int) $p['created_at'], 'Y-m-d H:i'), $p['jmeno'], $p['email'], $p['telefon'],
            $p['nabidka'], $p['nabidka_titulek'], $p['zprava'], TN_SPRAVA_STAVY[$p['status']] ?? $p['status']];
    }
    $csv = "\u{FEFF}";
    foreach ($radky as $radek) {
        $bunky = [];
        foreach ($radek as $bunka) {
            $bunka = (string) $bunka;
            if (preg_match('/^\s*[=+\-@]/', $bunka) === 1 && preg_match('/^\+?[0-9 ()-]+$/', $bunka) !== 1) {
                $bunka = "'" . $bunka;
            }
            $bunky[] = '"' . str_replace('"', '""', $bunka) . '"';
        }
        $csv .= implode(';', $bunky) . "\r\n";
    }
    return $csv;
}
```

## Výsledek runneru

- čas: 2026-12-15 22:45:32
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.1
- větev: task/T04-21
- základ: task/T04-20
- commit: 79a38b160631b60f7434c467b5cfbce463423730
- změněné soubory: public/lib/sprava-vzhled.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
