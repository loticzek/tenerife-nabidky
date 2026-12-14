---
id: T02-01
nazev: Víc lokalit najednou a řazení od nejstarší (nabidky-filtr.php)
soubory:
  - public/lib/nabidky-filtr.php
akceptace: npx vitest run tests/davka-02/filtr-lokality.test.mjs tests/davka-01/filtr.test.mjs tests/davka-01/filtry-formular.test.mjs tests/davka-01/vypis.test.mjs
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Ve variantě Claude přibude v Řazení volba „Nejstarší“; jinak zatím nic (víc lokalit najednou použije varianta REMAX West).

Uprav `public/lib/nabidky-filtr.php` sedmi změnami níže. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď řádek (kotva: `    'nejnovejsi' => 'Nejnovější',`)

```php
    'nejnovejsi' => 'Nejnovější',
```

tímto:

```php
    'nejnovejsi' => 'Nejnovější',
    'nejstarsi' => 'Nejstarší',
```

2) Nahraď řádek (kotva: `    $razeni = $text('razeni', 20);`)

```php
    $razeni = $text('razeni', 20);
```

tímto:

```php
    // Víc lokalit najednou (zaškrtávátka lokalita[] ve variantě REMAX West): jen platné texty, bez opakování.
    $lokality = [];
    foreach (is_array($get['lokalita'] ?? null) ? array_slice($get['lokalita'], 0, 50) : [] as $hodnota) {
        $hodnota = is_string($hodnota) ? trim((string) preg_replace('/[\x00-\x1F\x7F]/u', '', $hodnota)) : '';
        if (preg_match('/^.{1,60}$/us', $hodnota) === 1 && !in_array($hodnota, $lokality, true)) {
            $lokality[] = $hodnota;
        }
    }
    $razeni = $text('razeni', 20);
```

3) Nahraď řádek (kotva: `        'lokalita' => $text('lokalita', 60),`)

```php
        'lokalita' => $text('lokalita', 60),
```

tímto:

```php
        'lokalita' => $text('lokalita', 60),
        'lokality' => $lokality,
```

4) Nahraď řádek (kotva: `        return $p['loznice'] === 0 || $n['loznice'] >= $p['loznice'];`)

```php
        return $p['loznice'] === 0 || $n['loznice'] >= $p['loznice'];
```

tímto:

```php
        if (($p['lokality'] ?? []) !== [] && !in_array($n['lokalita'], $p['lokality'], true)) {
            return false;
        }
        return $p['loznice'] === 0 || $n['loznice'] >= $p['loznice'];
```

5) Nahraď řádek (kotva: `        default => fn (array $a, array $b): int => $b['poradi'] <=> $a['poradi'],`)

```php
        default => fn (array $a, array $b): int => $b['poradi'] <=> $a['poradi'],
```

tímto:

```php
        'nejstarsi' => fn (array $a, array $b): int => $a['poradi'] <=> $b['poradi'],
        default => fn (array $a, array $b): int => $b['poradi'] <=> $a['poradi'],
```

6) Nahraď řádek (kotva: `    foreach (['typ', 'lokalita', 'cena_od', 'cena_do', 'loznice', 'prodane', 'razeni', 'strana'] as $klic) {`)

```php
    foreach (['typ', 'lokalita', 'cena_od', 'cena_do', 'loznice', 'prodane', 'razeni', 'strana'] as $klic) {
```

tímto:

```php
    foreach (['typ', 'lokalita', 'lokality', 'cena_od', 'cena_do', 'loznice', 'prodane', 'razeni', 'strana'] as $klic) {
```

7) Nahraď řádek (kotva: `        $dotaz[$klic] = is_bool($p[$klic]) ? '1' : (string) $p[$klic];`)

```php
        $dotaz[$klic] = is_bool($p[$klic]) ? '1' : (string) $p[$klic];
```

tímto:

```php
        if ($klic === 'lokality') {
            $dotaz['lokalita'] = array_values($p[$klic]);
            continue;
        }
        $dotaz[$klic] = is_bool($p[$klic]) ? '1' : (string) $p[$klic];
```

## Výsledek runneru

- čas: 2026-12-14 22:15:51
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.3
- větev: task/T02-01
- základ: main
- commit: 37e6e88d1df622e9d270c00671ed561a35c0adcd
- změněné soubory: public/lib/nabidky-filtr.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
