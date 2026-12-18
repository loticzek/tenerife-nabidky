---
id: T07-03
nazev: Velikost v adrese fotky (foto.php)
soubory:
  - public/foto.php
akceptace: npx vitest run tests/davka-07/foto-velikost.test.mjs -t "veřejný foto.php" && npx vitest run tests/davka-04/foto-php.test.mjs
zavisi_na: T07-02
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Zatím nic; fotku jde otevřít i zmenšenou.

Uprav `public/foto.php`, počet změn níže: 3. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `// Fotka nabídky z mezipaměti na našem serveru: foto.php?id=<číslo nabídky>&f=<soubor>. Logika je v lib/foto.php.`)

```php
// Fotka nabídky z mezipaměti na našem serveru: foto.php?id=<číslo nabídky>&f=<soubor>. Logika je v lib/foto.php.
```

tímto:

```php
// Fotka nabídky z mezipaměti na našem serveru: foto.php?id=<číslo nabídky>&f=<soubor>, volitelně
// &v=karta|detail|velka pro zmenšenou fotku. Logika je v lib/foto.php.
```

2) Nahraď blok (kotva: `$foto = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) === 1 && is_string($soubor)`)

```php
$foto = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) === 1 && is_string($soubor)
    ? tn_foto_nacti((int) $id, $soubor, time())
```

tímto:

```php
$velikost = $_GET['v'] ?? '';
$foto = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) === 1 && is_string($soubor) && is_string($velikost)
    ? tn_foto_nacti((int) $id, $soubor, time(), $velikost)
```

3) Nahraď blok (kotva: `$etag = '"' . $id . '-' . $soubor . '"';`)

```php
$etag = '"' . $id . '-' . $soubor . '"';
```

tímto:

```php
$etag = '"' . $id . '-' . $soubor . ($velikost !== '' ? '-' . $velikost : '') . '"';
```

## Výsledek runneru

- čas: 2026-12-16 14:56:01
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T07-03
- základ: task/T07-02
- commit: 97ce9a0cfea11d1074deb6b1ec939773770cf6d8
- změněné soubory: public/foto.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
