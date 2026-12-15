// T03-04: public/lib/poptavka-uloziste.php – úložiště poptávek v SQLite, zamčená složka, mazání po 12 měsících.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const call = (code) => runPhp(`require '${libFile('poptavka-uloziste.php')}'; ${code}`);
const cista = { jmeno: 'Jana', email: 'jana@example.cz', telefon: '', zprava: 'Prohlídka v březnu?' };

describe('poptavka-uloziste.php – zdroj', () => {
  it('funkce tn_, prostředí, připravené dotazy', () => {
    const src = readSource('public/lib/poptavka-uloziste.php');
    expect(src).toContain("const TN_PROSTREDI = ['staging', 'production'];");
    for (const fn of ['tn_uloziste_otevri', 'tn_uloziste_vloz', 'tn_uloziste_procisti']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toContain('$pdo->prepare(');
    expect(src).not.toMatch(/\$pdo->(exec|query)\([^)]*\$cista/);
    if (phpAvailable) expect(lintPhp(libFile('poptavka-uloziste.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('poptavka-uloziste.php – chování', () => {
  it('uloží poptávku, zamkne složku (.htaccess, web.config) a vrátí id', () => {
    const dir = `${tempDir()}/poptavky`;
    const radky = call(`$pdo = tn_uloziste_otevri('${dir}');
      $a = tn_uloziste_vloz($pdo, ${php(cista)}, 260244, 'Apartmán s terasou', 'staging', 1800000000);
      $b = tn_uloziste_vloz($pdo, ${php({ ...cista, telefon: '777123456' })}, 260255, 'Vila', 'production', 1800000100);
      ${out(`[$a, $b, $pdo->query('SELECT id, created_at, nabidka, nabidka_titulek, jmeno, email, telefon, zprava, environment, status FROM poptavky ORDER BY id')->fetchAll(PDO::FETCH_ASSOC)]`)}`);
    expect(radky[0]).toBe(1);
    expect(radky[1]).toBe(2);
    expect(radky[2][0]).toEqual({ id: 1, created_at: 1800000000, nabidka: 260244, nabidka_titulek: 'Apartmán s terasou', jmeno: 'Jana', email: 'jana@example.cz', telefon: '', zprava: 'Prohlídka v březnu?', environment: 'staging', status: 'NEW' });
    expect(radky[2][1].telefon).toBe('777123456');
    expect(readFileSync(`${dir}/.htaccess`, 'utf8')).toBe('Require all denied\n');
    expect(readFileSync(`${dir}/web.config`, 'utf8')).toContain('<fileExtensions allowUnlisted="false"');
  });

  it('neznámé prostředí odmítne', () => {
    const dir = `${tempDir()}/poptavky`;
    const chyba = call(`$pdo = tn_uloziste_otevri('${dir}');
      try { tn_uloziste_vloz($pdo, ${php(cista)}, 1, 'X', 'demo', 1); $r = 'ulozeno'; } catch (InvalidArgumentException $e) { $r = $e->getMessage(); }
      ${out('$r')}`);
    expect(chyba).toBe('prostredi');
  });

  it('smaže poptávky starší než 12 měsíců, novější nechá', () => {
    const dir = `${tempDir()}/poptavky`;
    const ted = 1_800_000_000;
    const vysledek = call(`$pdo = tn_uloziste_otevri('${dir}');
      tn_uloziste_vloz($pdo, ${php(cista)}, 1, 'Stará', 'staging', ${ted} - 400 * 86400);
      tn_uloziste_vloz($pdo, ${php(cista)}, 2, 'Nová', 'staging', ${ted} - 300 * 86400);
      $smazano = tn_uloziste_procisti($pdo, ${ted});
      ${out(`[$smazano, $pdo->query('SELECT nabidka_titulek FROM poptavky')->fetchAll(PDO::FETCH_COLUMN)]`)}`);
    expect(vysledek).toEqual([1, ['Nová']]);
  });
});
