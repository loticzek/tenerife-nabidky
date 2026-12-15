---
id: T04-02
nazev: Fotky přes náš server a texty přes filtr (nabidky-model.php)
soubory:
  - public/lib/nabidky-model.php
akceptace: npx vitest run tests/davka-04/model.test.mjs && npx vitest run tests/davka-01/model.test.mjs
zavisi_na: T04-01
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Adresy fotek vedou na náš web (foto.php) a v textech nabídek není CanarexReal.

Uprav `public/lib/nabidky-model.php`, počet změn níže: 6. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `const TN_STAVY = [1 => 'na-prodej', 2 => 'prodano', 3 => 'rezervovano'];`)

```php
const TN_STAVY = [1 => 'na-prodej', 2 => 'prodano', 3 => 'rezervovano'];
const TN_FOTO_PREFIX = 'https://media.canarexreal.com/';
```

tímto:

```php
require_once __DIR__ . '/bez-partnera.php';

const TN_STAVY = [1 => 'na-prodej', 2 => 'prodano', 3 => 'rezervovano'];
const TN_FOTO_PREFIX = 'https://media.canarexreal.com/';
const TN_FOTO_SOUBOR = '/^[A-Za-z0-9][A-Za-z0-9_-]{0,100}\.(?:jpe?g|png|webp)$/i';
```

2) Nahraď blok (kotva: `/** Adresa fotky jen z media.canarexreal.com, jinak prázdný řetězec. */`)

```php
/** Adresa fotky jen z media.canarexreal.com, jinak prázdný řetězec. */
function tn_foto(mixed $url): string
{
    return is_string($url) && str_starts_with($url, TN_FOTO_PREFIX) && !preg_match('/[\s"\'<>]/', $url) ? $url : '';
```

tímto:

```php
/**
 * Adresa fotky přes náš server (foto.php?id=<nabídka>&f=<soubor>); původní adresu web neukazuje. Fotka odjinud než
 * z úložiště API nebo s nečekaným jménem souboru = prázdný řetězec.
 */
function tn_foto(mixed $url, int $index): string
{
    if (!is_string($url) || !str_starts_with($url, TN_FOTO_PREFIX)) {
        return '';
    }
    $soubor = substr($url, (int) strrpos($url, '/') + 1);
    return preg_match(TN_FOTO_SOUBOR, $soubor) === 1 ? 'foto.php?id=' . $index . '&f=' . $soubor : '';
```

3) Nahraď blok (kotva: `        'titulek' => is_string($titulek) ? trim($titulek) : '',`)

```php
        'titulek' => is_string($titulek) ? trim($titulek) : '',
```

tímto:

```php
        'titulek' => is_string($titulek) ? tn_bez_partnera(trim($titulek)) : '',
```

4) Nahraď blok (kotva: `        'foto' => tn_foto($obrazky[0]['url'] ?? null),`)

```php
        'foto' => tn_foto($obrazky[0]['url'] ?? null),
```

tímto:

```php
        'foto' => tn_foto($obrazky[0]['url'] ?? null, $index),
```

5) Nahraď blok (kotva: `    $fotky = array_values(array_filter(array_map(fn (array $o): string => tn_foto($o['url'] ?? null), $obrazky)));`)

```php
    $fotky = array_values(array_filter(array_map(fn (array $o): string => tn_foto($o['url'] ?? null), $obrazky)));
    $vybaveni = [];
    foreach ((is_array($l['inzeraty_piktogramy'] ?? null) ? $l['inzeraty_piktogramy'] : []) as $piktogram) {
        $nazev = is_array($piktogram) && is_string($piktogram['name'] ?? null) ? trim($piktogram['name']) : '';
```

tímto:

```php
    $fotky = array_values(array_filter(array_map(fn (array $o): string => tn_foto($o['url'] ?? null, $zaklad['id']), $obrazky)));
    $vybaveni = [];
    foreach ((is_array($l['inzeraty_piktogramy'] ?? null) ? $l['inzeraty_piktogramy'] : []) as $piktogram) {
        $nazev = is_array($piktogram) && is_string($piktogram['name'] ?? null) ? tn_bez_partnera(trim($piktogram['name'])) : '';
```

6) Nahraď blok (kotva: `        'popis' => is_array($popis) ? $popis : null,`)

```php
        'popis' => is_array($popis) ? $popis : null,
```

tímto:

```php
        'popis' => is_array($popis) ? tn_popis_bez_partnera($popis) : null,
```

## Výsledek runneru

- čas: 2026-12-15 22:34:03
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T04-02
- základ: task/T04-01
- commit: 14cce1b36037fe13b55bfd848b21be17f82a3940
- změněné soubory: public/lib/nabidky-model.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
