---
id: T07-01
nazev: Zmenšování fotek (foto-velikost.php)
soubory:
  - public/lib/foto-velikost.php
akceptace: npx vitest run tests/davka-07/foto-velikost.test.mjs -t "foto-velikost.php"
edit_format: whole
max_pokusu: 2
planovac: claude
---
**Co uvidíš:** Zatím nic; základ pro rychlejší načítání fotek.

Vytvoř nový soubor `public/lib/foto-velikost.php` přesně s tímto obsahem. Nic nepřidávej ani neměň a nepiš žádný vysvětlující text mimo soubor.

```php
<?php
// Zmenšené fotky: adresa s velikostí (foto.php?…&v=karta) a vlastní zmenšení pomocí rozšíření GD. Když zmenšit nejde
// (hosting nemá GD, málo paměti, poškozený soubor), web dál posílá původní fotku.
declare(strict_types=1);

// Velikost => největší šířka v bodech. Jiné hodnoty foto.php odmítne, aby nešlo zaplnit disk.
const TN_FOTO_VELIKOSTI = ['karta' => 720, 'detail' => 1400, 'velka' => 2000];
const TN_FOTO_KVALITA = 78;

/** Adresa fotky z tn_foto() doplněná o velikost; prázdná nebo cizí adresa zůstane beze změny. */
function tn_foto_velikost(string $foto, string $velikost): string
{
    return str_starts_with($foto, 'foto.php?') && isset(TN_FOTO_VELIKOSTI[$velikost]) ? $foto . '&v=' . $velikost : $foto;
}

/** Otočení fotky z mobilu podle značky EXIF (1 = bez otočení). Vlastní čtení, rozšíření exif nemusí být zapnuté. */
function tn_foto_otoceni(string $cesta): int
{
    $data = (string) @file_get_contents($cesta, false, null, 0, 131072);
    $exif = strpos($data, "Exif\0\0");
    if (!str_starts_with($data, "\xFF\xD8") || $exif === false) {
        return 1;
    }
    $tiff = substr($data, $exif + 6);
    $maly = str_starts_with($tiff, 'II');
    if (strlen($tiff) < 14 || (!$maly && !str_starts_with($tiff, 'MM'))) {
        return 1;
    }
    $cislo = fn (int $od, int $bajtu): int => strlen($tiff) < $od + $bajtu
        ? 0
        : (int) unpack($bajtu === 2 ? ($maly ? 'v' : 'n') : ($maly ? 'V' : 'N'), substr($tiff, $od, $bajtu))[1];
    $adresar = $cislo(4, 4);
    $pocet = min(100, $cislo($adresar, 2));
    for ($i = 0; $i < $pocet; $i++) {
        $polozka = $adresar + 2 + 12 * $i;
        if ($cislo($polozka, 2) === 0x0112) {
            $hodnota = $cislo($polozka + 8, 2);
            return $hodnota >= 1 && $hodnota <= 8 ? $hodnota : 1;
        }
    }
    return 1;
}

/** Vejde se rozbalená fotka do paměti PHP? Rezerva počítá 5 bajtů na bod a 16 MB na ostatní práci. */
function tn_foto_vejde_se(int $sirka, int $vyska): bool
{
    $limit = trim((string) ini_get('memory_limit'));
    $bajtu = (int) $limit * (['k' => 1024, 'm' => 1048576, 'g' => 1073741824][strtolower(substr($limit, -1))] ?? 1);
    return $bajtu <= 0 || memory_get_usage() + $sirka * $vyska * 5 + 16777216 < $bajtu;
}

/**
 * Uloží do $cil fotku $zdroj zmenšenou na šířku nejvýš $sirka (JPEG, správně otočenou). Když by zmenšená byla větší než
 * původní, uloží původní. Vrací false, když zmenšit nejde; $cil pak nevznikne.
 */
function tn_foto_zmensi(string $zdroj, string $cil, int $sirka): bool
{
    $info = @getimagesize($zdroj);
    if ($info === false || $sirka < 1 || !function_exists('imagecreatetruecolor') || !tn_foto_vejde_se($info[0], $info[1])) {
        return false;
    }
    $otoceni = tn_foto_otoceni($zdroj);
    $uhel = [1 => 0, 3 => 180, 6 => 270, 8 => 90][$otoceni] ?? null;
    $nacti = [IMAGETYPE_JPEG => 'imagecreatefromjpeg', IMAGETYPE_PNG => 'imagecreatefrompng', IMAGETYPE_WEBP => 'imagecreatefromwebp'][$info[2]] ?? '';
    if ($uhel === null || $nacti === '' || !function_exists($nacti)) {
        return false;
    }
    $puvodni = @$nacti($zdroj);
    if ($puvodni === false) {
        return false;
    }
    // Fotka otočená o 90° má na webu šířku podle své výšky.
    $pomer = min(1, $sirka / ($uhel % 180 === 0 ? $info[0] : $info[1]));
    $novaSirka = max(1, (int) round($info[0] * $pomer));
    $novaVyska = max(1, (int) round($info[1] * $pomer));
    $nova = imagecreatetruecolor($novaSirka, $novaVyska);
    imagefill($nova, 0, 0, (int) imagecolorallocate($nova, 255, 255, 255));
    imagecopyresampled($nova, $puvodni, 0, 0, 0, 0, $novaSirka, $novaVyska, $info[0], $info[1]);
    unset($puvodni);
    if ($uhel !== 0) {
        $nova = imagerotate($nova, $uhel, 0);
    }
    if ($nova === false) {
        return false;
    }
    imageinterlace($nova, true);
    $docasny = $cil . '.' . bin2hex(random_bytes(4)) . '.tmp';
    $ok = @imagejpeg($nova, $docasny, TN_FOTO_KVALITA);
    if ($ok && $otoceni === 1 && (int) @filesize($docasny) >= (int) @filesize($zdroj)) {
        $ok = @copy($zdroj, $docasny);
    }
    if (!$ok || !@rename($docasny, $cil)) {
        @unlink($docasny);
        return is_file($cil);
    }
    return true;
}
```

## Výsledek runneru

- čas: 2026-12-16 14:54:48
- stav: done
- důvod: akceptační test prošel
- pokusy: 1
- minuty: 1.4
- větev: task/T07-01
- základ: main
- commit: addf4ab4e007b067be56056ab1cb905308838e78
- změněné soubory: public/lib/foto-velikost.php
- model: gemma4:12b
- zasah_cloveka: (vyplní člověk: ne | po_oprave | prepsano_claudem)
