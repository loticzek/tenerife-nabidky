// T07-01 až T07-06 a T07-10: zmenšené fotky (foto-velikost.php, foto.php, výpisy, detail, náhled pro sdílení).
import { existsSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { fixtureDir, libFile, lintPhp, out, php, phpAvailable, publicFile, runPhp, tempDir } from '../helpers/php.mjs';

const TED = 1800000000;
const PRVNI = 'aa11906c-ae81-4984-9910-66c5a8a68f46.jpg';
const URL = `foto.php?id=260244&f=${PRVNI}`;
const req = (f) => `require '${libFile(f)}';`;
const gd = phpAvailable && runPhp(out("function_exists('imagecreatetruecolor') && function_exists('imagejpeg')"));
/** PHP: fotka 1000 × 500 (levá půlka červená), volitelně se značkou EXIF otočení. */
const obrazek = (cesta, otoceni = 0) => `$o = imagecreatetruecolor(1000, 500); imagefilledrectangle($o, 0, 0, 499, 499, 0xFF0000); ob_start(); imagejpeg($o, null, 95); $j = ob_get_clean();
  if (${otoceni}) { $t = "Exif\\0\\0MM\\0*\\0\\0\\0\\x08\\0\\x01\\x01\\x12\\0\\x03\\0\\0\\0\\x01" . pack('nn', ${otoceni}, 0) . "\\0\\0\\0\\0"; $j = "\\xFF\\xD8\\xFF\\xE1" . pack('n', strlen($t) + 2) . $t . substr($j, 2); }
  file_put_contents('${cesta}', $j);`;

describe('foto-velikost.php', () => {
  it('velikosti, paměť a zápis přes dočasný soubor', () => {
    const src = readSource('public/lib/foto-velikost.php');
    expect(src).toContain("const TN_FOTO_VELIKOSTI = ['karta' => 720, 'detail' => 1400, 'velka' => 2000];");
    for (const t of ["function_exists('imagecreatetruecolor')", "ini_get('memory_limit')", '@rename($docasny, $cil)']) expect(src).toContain(t);
    if (phpAvailable) expect(lintPhp(libFile('foto-velikost.php'))).toBeNull();
  });

  it.skipIf(!phpAvailable)('adresa s velikostí jen pro naše fotky a známé velikosti; paměť', () => {
    expect(runPhp(`${req('foto-velikost.php')} ${out(`[tn_foto_velikost('${URL}', 'karta'), tn_foto_velikost('${URL}', 'x'), tn_foto_velikost('', 'karta'), tn_foto_velikost('https://a/b.jpg', 'karta')]`)}`)).toEqual([`${URL}&v=karta`, URL, '', 'https://a/b.jpg']);
    expect(runPhp(`ini_set('memory_limit', '64M'); ${req('foto-velikost.php')} $a = tn_foto_vejde_se(4080, 3060); ini_set('memory_limit', '256M'); ${out('[$a, tn_foto_vejde_se(4080, 3060)]')}`)).toEqual([false, true]);
  });

  it.skipIf(!gd)('zmenší, otočí podle EXIF, malou nezvětší', () => {
    const d = tempDir();
    const r = runPhp(`${req('foto-velikost.php')} ${obrazek(`${d}/a.jpg`)} ${obrazek(`${d}/b.jpg`, 6)} ${obrazek(`${d}/c.jpg`, 3)}
      $v = fn ($f, $s) => [tn_foto_otoceni("${d}/$f.jpg"), tn_foto_zmensi("${d}/$f.jpg", "${d}/$f.mensi", $s), array_slice(getimagesize("${d}/$f.mensi"), 0, 2)];
      $x = [$v('a', 200), $v('b', 200), $v('c', 200), $v('a', 2000)];
      $c = fn ($f, $px, $py) => imagecolorat(imagecreatefromjpeg("${d}/$f.mensi"), $px, $py) >> 16 > 200;
      ${out("[$x, [$c('c', 20, 50), $c('c', 180, 50), $c('b', 100, 40), $c('b', 100, 360)]]")}`);
    expect(r[0]).toEqual([[1, true, [200, 100]], [6, true, [200, 400]], [3, true, [200, 100]], [1, true, [1000, 500]]]);
    // Otočená o 180°: červená půlka je vpravo. Otočená o 90°: červená půlka je nahoře.
    expect(r[1]).toEqual([false, true, true, false]);
    expect(readdirSync(d).filter((f) => f.endsWith('.tmp'))).toEqual([]);
  });

  it.skipIf(!phpAvailable)('poškozený soubor: false a nic nevznikne', () => {
    const d = tempDir();
    writeFileSync(`${d}/x.jpg`, 'nic');
    expect(runPhp(`${req('foto-velikost.php')} ${out(`[tn_foto_zmensi('${d}/x.jpg', '${d}/y', 100), tn_foto_otoceni('${d}/x.jpg')]`)}`)).toEqual([false, 1]);
    expect(existsSync(`${d}/y`)).toBe(false);
  });
});

describe('lib/foto.php – velikost', () => {
  it('čtvrtý parametr a načtení zmenšování', () => {
    const src = readSource('public/lib/foto.php');
    expect(src).toContain("function tn_foto_nacti(int $id, string $soubor, int $ted, string $velikost = ''): ?array");
    expect(src).toContain("require_once __DIR__ . '/foto-velikost.php';");
    if (phpAvailable) expect(lintPhp(libFile('foto.php'))).toBeNull();
  });

  it.skipIf(!phpAvailable)('zmenšená vedle původní (bez GD původní), neznámá velikost nebo fotka null', () => {
    const data = tempDir();
    const slozka = `${data}/fotky/260244`;
    const r = runPhp(`${req('foto.php')} ${out(`[tn_foto_nacti(260244, '${PRVNI}', ${TED}, 'karta'), tn_foto_nacti(260244, '${PRVNI}', ${TED}, 'x'), tn_foto_nacti(260244, 'x.jpg', ${TED}, 'karta')]`)}`, { TN_DATA_DIR: data, TN_CANAREX_FIXTURE: fixtureDir() });
    const jmeno = gd ? `${PRVNI}.karta.jpg` : PRVNI;
    expect(r).toEqual([{ cesta: `${slozka}/${jmeno}`, typ: 'image/jpeg' }, null, null]);
    expect(readdirSync(slozka).sort()).toEqual(gd ? [PRVNI, jmeno] : [PRVNI]);
    expect(statSync(`${slozka}/${jmeno}`).size).toBeLessThanOrEqual(statSync(`${slozka}/${PRVNI}`).size);
  });
});

describe('veřejný foto.php – velikost', () => {
  it('parametr v, velikost v ETag', () => {
    const src = readSource('public/foto.php');
    expect(src).toContain("$velikost = $_GET['v'] ?? '';");
    expect(src).toContain('is_string($velikost)');
    expect(src).toContain('tn_foto_nacti((int) $id, $soubor, time(), $velikost)');
    expect(src).toContain("($velikost !== '' ? '-' . $velikost : '')");
    if (phpAvailable) expect(lintPhp(publicFile('foto.php'))).toBeNull();
  });
});

const n = { id: 1, titulek: 'Byt', cena: 1, loznice: 1, koupelny: 1, plocha: 1, typ: '', stav: 'na-prodej', lokalita: 'Adeje', obec: '', lat: null, lng: null, foto: 'foto.php?id=1&f=a.jpg' };
for (const [soubor, volani] of [['render-karta.php', 'tn_karta'], ['render-remax-karta.php', 'tn_remax_karta']]) {
  describe(`${soubor} – velikost`, () => {
    it('karta má zmenšenou fotku', () => {
      expect(readSource(`public/lib/${soubor}`)).toContain("tn_foto_velikost($n['foto'], 'karta')");
      if (phpAvailable) expect(runPhp(`${req(soubor)} ${out(`${volani}(${php(n)})`)}`)).toContain('<img src="foto.php?id=1&amp;f=a.jpg&amp;v=karta"');
    });
  });
}

describe('render-detail.php – velikost', () => {
  it('první fotka velikost detail, další karta, odkaz velká', () => {
    expect(readSource('public/lib/render-detail.php')).toContain("tn_foto_velikost($fotky[$i], 'velka')");
    if (!phpAvailable) return;
    const h = runPhp(`${req('render-detail.php')} ${out(`tn_galerie_html(${php(['foto.php?id=1&f=a.jpg', 'foto.php?id=1&f=b.jpg'])}, 'x')`)}`);
    expect(h).toContain('href="foto.php?id=1&amp;f=a.jpg&amp;v=velka"><img src="foto.php?id=1&amp;f=a.jpg&amp;v=detail"');
    expect(h).toContain('href="foto.php?id=1&amp;f=b.jpg&amp;v=velka"><img src="foto.php?id=1&amp;f=b.jpg&amp;v=karta"');
  });
});

describe('nabidka.php – velikost', () => {
  it('náhled pro sdílení velikost detail', () => {
    const src = readSource('public/nabidka.php');
    expect(src).toContain("tn_foto_velikost($detail['foto'], 'detail')");
    expect(src).toContain("require_once __DIR__ . '/lib/foto-velikost.php';");
    if (phpAvailable) expect(lintPhp(publicFile('nabidka.php'))).toBeNull();
  });
});
