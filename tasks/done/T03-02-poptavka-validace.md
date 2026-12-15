---
id: T03-02
nazev: Ověření údajů z poptávky (poptavka-validace.php, nový)
soubory:
  - public/lib/poptavka-validace.php
akceptace: npx vitest run tests/davka-03/poptavka-validace.test.mjs
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu zatím nic. Kontrola formuláře: jméno a e-mail povinné, telefon a zpráva nepovinné.

Vytvoř nový soubor `public/lib/poptavka-validace.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Ověření a vyčištění údajů z poptávkového formuláře u nabídky (převzato z RSH lead-validate.php a upraveno):
// jméno a e-mail jsou povinné, telefon a zpráva nepovinné. Bez rozšíření mbstring a ctype.
declare(strict_types=1);

const TN_POPTAVKA_ZPRAVA_MAX = 2000;

/**
 * @param array<string, mixed> $vstup pole z formuláře ($_POST)
 * @return array{ok: bool, chyby: list<string>, cista: array<string, string>}
 */
function tn_poptavka_over(array $vstup): array
{
    $chyby = [];
    $cista = [];

    $jmeno = tn_poptavka_text($vstup['jmeno'] ?? null);
    $delka = $jmeno === null ? 0 : tn_poptavka_delka($jmeno);
    if ($jmeno === null || $delka < 2 || $delka > 80) {
        $chyby[] = 'jmeno';
    } else {
        $cista['jmeno'] = $jmeno;
    }

    $email = tn_poptavka_text($vstup['email'] ?? null);
    if ($email === null || strlen($email) > 120 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
        $chyby[] = 'email';
    } else {
        $cista['email'] = $email;
    }

    $telefon = tn_poptavka_text($vstup['telefon'] ?? '');
    $cislice = $telefon === null ? '' : (string) preg_replace('/\D/', '', $telefon);
    if ($telefon === '') {
        $cista['telefon'] = '';
    } elseif ($telefon === null || preg_match('/^\+?[0-9 ()-]+$/', $telefon) !== 1 || strlen($cislice) < 9 || strlen($cislice) > 15) {
        $chyby[] = 'telefon';
    } else {
        $cista['telefon'] = $telefon;
    }

    $zprava = $vstup['zprava'] ?? '';
    $zprava = is_string($zprava) ? trim(str_replace(["\r\n", "\r"], "\n", $zprava)) : null;
    if ($zprava === null || preg_match('//u', $zprava) !== 1 || preg_match('/[\x00-\x08\x0B-\x1F\x7F]/', $zprava) === 1
        || tn_poptavka_delka($zprava) > TN_POPTAVKA_ZPRAVA_MAX) {
        $chyby[] = 'zprava';
    } else {
        $cista['zprava'] = $zprava;
    }

    return ['ok' => $chyby === [], 'chyby' => $chyby, 'cista' => $chyby === [] ? $cista : []];
}

/** Oříznutý řetězec v platném UTF-8 bez řídicích znaků, nebo null (jiný typ, neplatné UTF-8, řídicí znak). */
function tn_poptavka_text(mixed $hodnota): ?string
{
    if (!is_string($hodnota) || preg_match('//u', $hodnota) !== 1) {
        return null;
    }
    $hodnota = trim($hodnota);
    return preg_match('/[\x00-\x1F\x7F]/', $hodnota) === 1 ? null : $hodnota;
}

/** Počet znaků textu v UTF-8 (bez mbstring). */
function tn_poptavka_delka(string $text): int
{
    return (int) preg_match_all('/./us', $text);
}
```

## Výsledek runneru

- čas: 2026-12-15 20:00:51
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T03-02
- základ: main
- commit: 801dc747fe3b6a9d2df7408eee994426d0f42aba
- změněné soubory: public/lib/poptavka-validace.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
