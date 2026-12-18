---
id: T07-08
nazev: Nový formulář a menší fotky v detailu REMAX West (render-remax-detail.php)
soubory:
  - public/lib/render-remax-detail.php
akceptace: npx vitest run tests/davka-07/formular.test.mjs -t "render-remax-detail.php" && npx vitest run tests/davka-04/render-remax-detail.test.mjs && npx vitest run tests/davka-05/makler.test.mjs -t "render-remax-detail.php"
zavisi_na: T07-07
edit_format: diff
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** V detailu nabídky je Robertův kontakt a formulář se stejnými texty jako na remax-west.cz.

Uprav `public/lib/render-remax-detail.php`, počet změn níže: 3. Každý blok najdi přesně (je v souboru jen jednou) a nahraď ho uvedeným textem. Nic jiného v souboru neměň a nepiš žádný vysvětlující text mimo úpravy.

1) Nahraď blok (kotva: `require_once __DIR__ . '/prosemirror.php';`)

```php
require_once __DIR__ . '/prosemirror.php';
require_once __DIR__ . '/render-mapa.php';
require_once __DIR__ . '/render-poptavka.php';
require_once __DIR__ . '/render-remax-karta.php';

const TN_MAKLER_TELEFON = '+420 777 990 303';
```

tímto:

```php
require_once __DIR__ . '/foto-velikost.php';
require_once __DIR__ . '/prosemirror.php';
require_once __DIR__ . '/render-mapa.php';
require_once __DIR__ . '/render-remax-karta.php';
require_once __DIR__ . '/render-remax-makler.php';
```

2) Nahraď blok (kotva: `    $html .= '<div class="rd-vpravo"><section class="rd-makler"><h2>Kontaktujte makléře nemovitosti</h2>'`)

```php
    $html .= '<div class="rd-vpravo"><section class="rd-makler"><h2>Kontaktujte makléře nemovitosti</h2>'
        . '<div class="rd-makler-foto" role="img" aria-label="Robert Benoni"></div>'
        . '<p class="rd-makler-jmeno">Robert Benoni</p>'
        . '<p><a href="tel:' . str_replace(' ', '', TN_MAKLER_TELEFON) . '">' . TN_MAKLER_TELEFON . '</a></p>'
        . '<p><a href="mailto:' . TN_KONTAKT_EMAIL . '">' . TN_KONTAKT_EMAIL . '</a></p></section>'
        . tn_poptavka_html($id, $ted, $poptavka, 'Potřebujete poradit / máte zájem o prohlídku?') . '</div>';
    $html .= '</div></div>';
```

tímto:

```php
    $html .= tn_remax_makler_html($id, $ted, $poptavka) . '</div></div>';
```

3) Nahraď blok (kotva: `        $html .= '<a class="rd-foto" href="' . tn_e($foto) . '"><img src="' . tn_e($foto) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'`)

```php
        $html .= '<a class="rd-foto" href="' . tn_e($foto) . '"><img src="' . tn_e($foto) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'
```

tímto:

```php
        $html .= '<a class="rd-foto" href="' . tn_e(tn_foto_velikost($foto, 'velka')) . '"><img src="' . tn_e(tn_foto_velikost($foto, $i === 0 ? 'detail' : 'karta')) . '" alt="' . tn_e($alt) . '" width="1200" height="800"'
```

## Výsledek runneru

- čas: 2026-12-16 14:58:44
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 0.6
- větev: task/T07-08
- základ: task/T07-07
- commit: d4450888e993d4f4eabf2cd124a268165ee0ba38
- změněné soubory: public/lib/render-remax-detail.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
