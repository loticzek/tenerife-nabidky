// T03-02: public/lib/poptavka-validace.php – ověření údajů z poptávkového formuláře.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const over = (vstup) => runPhp(`require '${libFile('poptavka-validace.php')}'; ${out(`tn_poptavka_over(${php(vstup)})`)}`);
const platna = { jmeno: 'Jana Nováková', email: 'jana@example.cz', telefon: '+420 777 123 456', zprava: 'Dobrý den,\r\nmám zájem o prohlídku.' };

describe('poptavka-validace.php – zdroj', () => {
  it('funkce tn_, bez mbstring a ctype, syntaxe', () => {
    const src = readSource('public/lib/poptavka-validace.php');
    expect(src).toContain('declare(strict_types=1);');
    expect(src).toContain('const TN_POPTAVKA_ZPRAVA_MAX = 2000;');
    for (const fn of ['tn_poptavka_over', 'tn_poptavka_text', 'tn_poptavka_delka']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).not.toMatch(/\bmb_|ctype_/);
    if (phpAvailable) expect(lintPhp(libFile('poptavka-validace.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('poptavka-validace.php – chování', () => {
  it('platná poptávka: oříznuté hodnoty, zpráva s konci řádků \\n', () => {
    expect(over({ ...platna, jmeno: '  Jana Nováková ' })).toEqual({
      ok: true,
      chyby: [],
      cista: { jmeno: 'Jana Nováková', email: 'jana@example.cz', telefon: '+420 777 123 456', zprava: 'Dobrý den,\nmám zájem o prohlídku.' }
    });
  });

  it('telefon a zpráva jsou nepovinné', () => {
    const vysledek = over({ jmeno: 'Petr', email: 'petr@example.com' });
    expect(vysledek.ok).toBe(true);
    expect(vysledek.cista).toEqual({ jmeno: 'Petr', email: 'petr@example.com', telefon: '', zprava: '' });
  });

  it('chyby: jméno, e-mail, telefon, zpráva; při chybě nic čistého', () => {
    expect(over({ ...platna, jmeno: 'J' })).toEqual({ ok: false, chyby: ['jmeno'], cista: [] });
    expect(over({ ...platna, jmeno: 'Ž'.repeat(81) }).chyby).toEqual(['jmeno']);
    expect(over({ ...platna, jmeno: 'Ž'.repeat(80) }).ok).toBe(true);
    expect(over({ ...platna, email: 'neni-email' }).chyby).toEqual(['email']);
    expect(over({ ...platna, email: `${'a'.repeat(115)}@x.cz` }).chyby).toEqual(['email']);
    expect(over({ ...platna, telefon: '12345' }).chyby).toEqual(['telefon']);
    expect(over({ ...platna, telefon: '777 123 456 ext' }).chyby).toEqual(['telefon']);
    expect(over({ ...platna, zprava: 'á'.repeat(2001) }).chyby).toEqual(['zprava']);
    expect(over({ ...platna, zprava: 'á'.repeat(2000) }).ok).toBe(true);
    expect(over({}).chyby).toEqual(['jmeno', 'email']);
  });

  it('řídicí znaky, jiné typy a neplatné UTF-8 se odmítnou', () => {
    expect(over({ ...platna, jmeno: 'Jana\nX' }).chyby).toEqual(['jmeno']);
    expect(over({ ...platna, email: ['a@b.cz'] }).chyby).toEqual(['email']);
    expect(over({ ...platna, zprava: 'ahoj\u0007' }).chyby).toEqual(['zprava']);
    expect(over({ ...platna, telefon: 777123456 }).chyby).toEqual(['telefon']);
    const neplatne = runPhp(`require '${libFile('poptavka-validace.php')}'; ${out(`tn_poptavka_over(['jmeno' => "Jan\\xC3", 'email' => 'a@b.cz'])['chyby']`)}`);
    expect(neplatne).toEqual(['jmeno']);
  });
});
