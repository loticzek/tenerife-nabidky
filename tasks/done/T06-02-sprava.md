---
id: T06-02
nazev: Správa bez cesty ze serveru (sprava.php)
soubory:
  - public/lib/sprava.php
akceptace: npx vitest run tests/davka-06/cesta-hostingu.test.mjs -t "sprava.php" && npx vitest run tests/davka-04/sprava.test.mjs && npx vitest run tests/davka-05/sprava-vstup.test.mjs
zavisi_na: T06-01
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Na webu nic navíc; úklid po opravě přihlášení.

Uprav `public/lib/sprava.php`, počet změn níže: 5. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: ` * @param array<string, mixed> $server údaje požadavku (REQUEST_METHOD, HTTP_HOST, HTTP_ORIGIN, HTTP_REFERER, REMOTE_ADDR, SCRIPT_NAME)`)

```php
 * @param array<string, mixed> $server údaje požadavku (REQUEST_METHOD, HTTP_HOST, HTTP_ORIGIN, HTTP_REFERER, REMOTE_ADDR, SCRIPT_NAME)
```

tímto:

```php
 * @param array<string, mixed> $server údaje požadavku (REQUEST_METHOD, HTTP_HOST, HTTP_ORIGIN, HTTP_REFERER, REMOTE_ADDR)
```

2) Nahraď blok (kotva: `    $prihlaseni = fn (string $zprava = ''): string => tn_sprava_html_prihlaseni($zprava, $propojeni === null ? '' : $propojeni['odkud'] . '?a=tenerife', $hesla !== []);`)

```php
    $prihlaseni = fn (string $zprava = ''): string => tn_sprava_html_prihlaseni($zprava, $propojeni === null ? '' : $propojeni['odkud'] . '?a=tenerife', $hesla !== []);
    $cesta = rtrim(str_replace('\\', '/', dirname($text($server, 'SCRIPT_NAME'))), '/') . '/';
```

tímto:

```php
    $prihlaseni = fn (string $zprava = ''): string => tn_sprava_html_prihlaseni($zprava, $propojeni === null ? '' : $propojeni['odkud'] . '?a=tenerife', $hesla !== []);
```

3) Nahraď blok (kotva: `            $cookie = tn_sprava_cookie(tn_sprava_relace_zaloz($dir, $kdo, $ted), $cesta);`)

```php
            $cookie = tn_sprava_cookie(tn_sprava_relace_zaloz($dir, $kdo, $ted), $cesta);
```

tímto:

```php
            $cookie = tn_sprava_cookie(tn_sprava_relace_zaloz($dir, $kdo, $ted));
```

4) Nahraď blok (kotva: `            return $presmeruj('seznam', tn_sprava_cookie(tn_sprava_relace_zaloz($dir, $kdo, $ted), $cesta));`)

```php
            return $presmeruj('seznam', tn_sprava_cookie(tn_sprava_relace_zaloz($dir, $kdo, $ted), $cesta));
```

tímto:

```php
            return $presmeruj('seznam', tn_sprava_cookie(tn_sprava_relace_zaloz($dir, $kdo, $ted)));
```

5) Nahraď blok (kotva: `            return $presmeruj('seznam', tn_sprava_cookie('', $cesta));`)

```php
            return $presmeruj('seznam', tn_sprava_cookie('', $cesta));
```

tímto:

```php
            return $presmeruj('seznam', tn_sprava_cookie(''));
```

## Výsledek runneru

- čas: 2026-12-16 10:33:30
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T06-02
- základ: task/T06-01
- commit: 601fff2530381a5fd7b57fd74a5f4e9463de5943
- změněné soubory: public/lib/sprava.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
