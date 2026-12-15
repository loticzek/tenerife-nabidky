// T04-01: public/lib/bez-partnera.php – z textů z API zmizí zmínky o partnerovi (rozhodnutí PO 2026-12-15).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('bez-partnera.php')}'; require '${libFile('prosemirror.php')}'; ${out(expr)}`);
const t = (text, ...znacky) => ({ type: 'text', text, marks: znacky.map((type) => ({ type })) });
const p = (...content) => ({ type: 'paragraph', content });
const br = { type: 'hardBreak' };
const html = (...content) => call(`tn_popis_html(tn_popis_bez_partnera(${php({ type: 'doc', content })}))`);

describe('bez-partnera.php – zdroj', () => {
  it('funkce pro krátký text a pro popis', () => {
    const src = readSource('public/lib/bez-partnera.php');
    expect(src).toContain('function tn_bez_partnera(string $text): string');
    expect(src).toContain('function tn_popis_bez_partnera(array $uzel): array');
    if (phpAvailable) expect(lintPhp(libFile('bez-partnera.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('bez-partnera.php – chování', () => {
  it('krátký text: zmizí jméno i s předložkou nebo oddělovačem, ostatní texty beze změny', () => {
    const vstup = ['Byt | CanarexReal', 'Vila od Canarex Real s bazénem', 'CanarexReal: Byt v Adeje', 'Byt (CANAREXREAL) u moře', 'Prodej bytu | Los Cristianos', ''];
    expect(call(`array_map('tn_bez_partnera', ${php(vstup)})`)).toEqual(['Byt', 'Vila s bazénem', 'Byt v Adeje', 'Byt u moře', 'Prodej bytu | Los Cristianos', '']);
  });

  it('popis: zmizí jen věta se zmínkou, i když jde přes tučný text nebo obsahuje web', () => {
    expect(html(p(t('Krásný byt u moře. Volejte Cana'), t('rexReal', 'bold'), t(' na www.canarexreal.com ještě dnes. Těšíme se! Má 3.5 pokoje.')))).toBe('<p>Krásný byt u moře. Těšíme se! Má 3.5 pokoje.</p>');
  });

  it('popis: řádky oddělené zalomením, prázdný odstavec a položka seznamu zmizí', () => {
    expect(html(p(t('A'), br, t('info@canarexreal.com'), br, t('B')))).toBe('<p>A<br>B</p>');
    expect(html(p(t('Nabízí CanarexReal')), p(t('Terasa')))).toBe('<p>Terasa</p>');
    const seznam = { type: 'bulletList', content: [{ type: 'listItem', content: [p(t('Canarex'))] }, { type: 'listItem', content: [p(t('bazén'))] }] };
    expect(html(seznam)).toBe('<ul><li><p>bazén</p></li></ul>');
  });

  it('popis bez zmínky zůstane přesně stejný', () => {
    const doc = { type: 'doc', content: [p(t('Byt. '), t('Terasa', 'bold')), { type: 'horizontalRule' }, p()] };
    expect(call(`tn_popis_bez_partnera(${php(doc)})`)).toEqual(doc);
  });
});
