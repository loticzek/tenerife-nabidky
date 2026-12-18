---
id: T07-02
nazev: Zmenšená fotka v mezipaměti (lib/foto.php)
soubory:
  - public/lib/foto.php
akceptace: npx vitest run tests/davka-07/foto-velikost.test.mjs -t "lib/foto.php" && npx vitest run tests/davka-04/foto.test.mjs
zavisi_na: T07-01
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Zatím nic; server umí uložit zmenšenou fotku.

Uprav `public/lib/foto.php`, počet změn níže: 3. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `require_once __DIR__ . '/canarex-data.php';`)

```php
require_once __DIR__ . '/canarex-data.php';
```

tímto:

```php
require_once __DIR__ . '/canarex-data.php';
require_once __DIR__ . '/foto-velikost.php';
```

2) Nahraď blok (kotva: ` * nepodařilo stáhnout). Ukládá se jen skutečný obrázek JPEG, PNG nebo WebP.`)

```php
 * nepodařilo stáhnout). Ukládá se jen skutečný obrázek JPEG, PNG nebo WebP.
```

tímto:

```php
 * nepodařilo stáhnout). Ukládá se jen skutečný obrázek JPEG, PNG nebo WebP. S $velikost (klíč TN_FOTO_VELIKOSTI) vrátí
 * zmenšenou fotku uloženou vedle původní; když zmenšit nejde, původní.
```

3) Nahraď blok (kotva: `function tn_foto_nacti(int $id, string $soubor, int $ted): ?array`)

```php
function tn_foto_nacti(int $id, string $soubor, int $ted): ?array
{
```

tímto:

```php
function tn_foto_nacti(int $id, string $soubor, int $ted, string $velikost = ''): ?array
{
    if ($velikost !== '') {
        $puvodni = isset(TN_FOTO_VELIKOSTI[$velikost]) ? tn_foto_nacti($id, $soubor, $ted) : null;
        if ($puvodni === null) {
            return null;
        }
        $mensi = $puvodni['cesta'] . '.' . $velikost . '.jpg';
        if (!is_file($mensi) && !tn_foto_zmensi($puvodni['cesta'], $mensi, TN_FOTO_VELIKOSTI[$velikost])) {
            return $puvodni;
        }
        $typ = TN_FOTO_TYPY[(int) (@getimagesize($mensi)[2] ?? 0)] ?? '';
        return $typ === '' ? $puvodni : ['cesta' => $mensi, 'typ' => $typ];
    }
```

## Výsledek runneru

- čas: 2026-12-16 14:55:35
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.8
- větev: task/T07-02
- základ: task/T07-01
- commit: fa340d1befcd69cce12f31fc318a55b08b71d7d8
- změněné soubory: public/lib/foto.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
