---
id: T04-04
nazev: Odeslání fotky návštěvníkovi (foto.php, nový)
soubory:
  - public/foto.php
akceptace: npx vitest run tests/davka-04/foto-php.test.mjs
zavisi_na: T04-03
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Fotky nabídek se načítají z našeho webu, ne z media.canarexreal.com.

Vytvoř nový soubor `public/foto.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Fotka nabídky z mezipaměti na našem serveru: foto.php?id=<číslo nabídky>&f=<soubor>. Logika je v lib/foto.php.
declare(strict_types=1);

// Chyby PHP nikdy do odpovědi (poškodily by obrázek); zápis do logu hostingu zůstává.
ini_set('display_errors', '0');

require_once __DIR__ . '/lib/foto.php';

header('X-Content-Type-Options: nosniff');

$id = $_GET['id'] ?? '';
$soubor = $_GET['f'] ?? '';
$foto = is_string($id) && preg_match('/^[1-9]\d{0,8}$/', $id) === 1 && is_string($soubor)
    ? tn_foto_nacti((int) $id, $soubor, time())
    : null;
if ($foto === null) {
    http_response_code(404);
    header('Cache-Control: no-store');
    header('Content-Type: text/plain; charset=utf-8');
    echo 'Fotka není k dispozici.';
    return;
}

// Jméno souboru je u každé fotky jiné, obsah se proto nemění a prohlížeč ji může držet 30 dní.
$etag = '"' . $id . '-' . $soubor . '"';
header('Cache-Control: public, max-age=2592000, immutable');
header('ETag: ' . $etag);
if (($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag) {
    http_response_code(304);
    return;
}
header('Content-Type: ' . $foto['typ']);
header('Content-Length: ' . filesize($foto['cesta']));
readfile($foto['cesta']);
```

## Výsledek runneru

- čas: 2026-12-15 22:35:13
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.4
- větev: task/T04-04
- základ: task/T04-03
- commit: 85e8e8a940f351c5755a7b2a459d70467141e1e5
- změněné soubory: public/foto.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
