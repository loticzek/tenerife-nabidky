---
id: T05-02
nazev: Tlačítko „Přihlásit přes realitnisuperhrdina.cz“ (sprava-vzhled.php)
soubory:
  - public/lib/sprava-vzhled.php
akceptace: npx vitest run tests/davka-05/sprava-vstup.test.mjs -t "sprava-vzhled.php" && npx vitest run tests/davka-04/sprava-vzhled.test.mjs
zavisi_na: T05-01
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Přihlašovací stránka správy umí ukázat tlačítko společného přihlášení.

Uprav `public/lib/sprava-vzhled.php`, počet změn níže: 2. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `        . '.smazat{background:#b3261e}.nova{font-weight:bold}.text{white-space:pre-line}.zprava{background:#fff;border-left:4px solid #0043ff;padding:8px 12px}</style>'`)

```php
        . '.smazat{background:#b3261e}.nova{font-weight:bold}.text{white-space:pre-line}.zprava{background:#fff;border-left:4px solid #0043ff;padding:8px 12px}</style>'
```

tímto:

```php
        . '.tlacitko{display:inline-block;background:#0043ff;color:#fff;padding:10px 16px;text-decoration:none}.smazat{background:#b3261e}.nova{font-weight:bold}.text{white-space:pre-line}.zprava{background:#fff;border-left:4px solid #0043ff;padding:8px 12px}</style>'
```

2) Nahraď blok (kotva: `function tn_sprava_html_prihlaseni(string $zprava = ''): string`)

```php
function tn_sprava_html_prihlaseni(string $zprava = ''): string
{
    return tn_sprava_stranka('Přihlášení', '<form method="post" action="?a=prihlasit">'
```

tímto:

```php
/** $odkaz = adresa správy RSH pro společné přihlášení ('' = není), $heslo = zobrazit i vlastní jméno a heslo. */
function tn_sprava_html_prihlaseni(string $zprava = '', string $odkaz = '', bool $heslo = true): string
{
    $obsah = $odkaz === '' ? '' : '<p><a class="tlacitko" href="' . tn_e($odkaz) . '">Přihlásit přes realitnisuperhrdina.cz</a></p>';
    if (!$heslo) {
        return tn_sprava_stranka('Přihlášení', $obsah, null, '', $zprava);
    }
    return tn_sprava_stranka('Přihlášení', $obsah . '<form method="post" action="?a=prihlasit">'
```

## Výsledek runneru

- čas: 2026-12-15 23:27:46
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.5
- větev: task/T05-02
- základ: task/T05-01
- commit: 72be144c72d356719f2e584596936e76013e835c
- změněné soubory: public/lib/sprava-vzhled.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
