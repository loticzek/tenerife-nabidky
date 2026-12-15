// T04-19: public/lib/poptavka-uloziste.php – čtení, změna stavu s historií a výmaz pro správu poptávek.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const T = 1_800_000_000;
const call = (code) => runPhp(`require '${libFile('poptavka-uloziste.php')}';
  $pdo = tn_uloziste_otevri('${tempDir()}/poptavky');
  $vloz = fn (string $jmeno, string $prostredi, int $cas) => tn_uloziste_vloz($pdo, ['jmeno' => $jmeno, 'email' => 'x@example.cz'], 260244, 'Byt', $prostredi, $cas);
  $a = $vloz('Stará', 'staging', ${T - 100}); $b = $vloz('Nová', 'staging', ${T}); $c = $vloz('Ostrá', 'production', ${T});
  ${code}`);

describe('poptavka-uloziste.php – správa, zdroj', () => {
  it('stavy a funkce', () => {
    const src = readSource('public/lib/poptavka-uloziste.php');
    expect(src).toContain("const TN_POPTAVKA_STAVY = ['NEW', 'CONTACTED', 'VIEWING', 'SOLD', 'NO_INTEREST', 'NO_RESPONSE'];");
    for (const fn of ['tn_uloziste_seznam', 'tn_uloziste_najdi', 'tn_uloziste_historie', 'tn_uloziste_zmen_stav', 'tn_uloziste_smaz']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    if (phpAvailable) expect(lintPhp(libFile('poptavka-uloziste.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('poptavka-uloziste.php – správa, chování', () => {
  it('seznam a detail jen z daného prostředí, nejnovější nahoře', () => {
    expect(call(out(`[array_column(tn_uloziste_seznam($pdo, 'staging'), 'jmeno'), tn_uloziste_najdi($pdo, $a, 'staging')['jmeno'], tn_uloziste_najdi($pdo, $c, 'staging'), tn_uloziste_najdi($pdo, 99, 'staging')]`)))
      .toEqual([['Nová', 'Stará'], 'Stará', null, null]);
  });

  it('změna stavu s historií; cizí prostředí a neznámý stav nic nezmění', () => {
    expect(call(`
      $r = [tn_uloziste_zmen_stav($pdo, $a, 'staging', 'CONTACTED', 'robert', ${T + 1}), tn_uloziste_zmen_stav($pdo, $a, 'staging', 'VIEWING', 'martin', ${T + 2}), tn_uloziste_zmen_stav($pdo, $c, 'staging', 'SOLD', 'robert', ${T + 3})];
      try { tn_uloziste_zmen_stav($pdo, $a, 'staging', 'X', 'robert', ${T + 4}); $r[] = 'prošlo'; } catch (InvalidArgumentException $e) { $r[] = $e->getMessage(); }
      ${out(`[$r, tn_uloziste_najdi($pdo, $a, 'staging')['status'], tn_uloziste_najdi($pdo, $c, 'production')['status'], tn_uloziste_historie($pdo, $a), tn_uloziste_historie($pdo, $c)]`)}`))
      .toEqual([[true, true, false, 'stav'], 'VIEWING', 'NEW', [{ status: 'VIEWING', changed_at: T + 2, kdo: 'martin' }, { status: 'CONTACTED', changed_at: T + 1, kdo: 'robert' }], []]);
  });

  it('výmaz a mazání po 12 měsících smaže i historii', () => {
    expect(call(`
      foreach ([$a, $b] as $id) { tn_uloziste_zmen_stav($pdo, $id, 'staging', 'SOLD', 'robert', ${T + 1}); }
      $smaz = [tn_uloziste_smaz($pdo, $c, 'staging'), tn_uloziste_smaz($pdo, $a, 'staging'), tn_uloziste_smaz($pdo, $a, 'staging')];
      $h1 = [count(tn_uloziste_historie($pdo, $a)), count(tn_uloziste_historie($pdo, $b))];
      $procisteno = tn_uloziste_procisti($pdo, ${T + 400 * 86400});
      ${out('[$smaz, $h1, $procisteno, count(tn_uloziste_historie($pdo, $b))]')}`)).toEqual([[false, true, false], [0, 1], 2, 0]);
  });
});
