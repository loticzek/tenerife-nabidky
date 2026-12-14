// T02-05: public/lib/varianta.php – volba varianty vzhledu (adresa, cookie, výchozí) a lišta s přepínačem.
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('varianta.php')}'; ${out(expr)}`);

describe('varianta.php – zdroj', () => {
  it('konstanty, funkce a cookie jen pro tento web (HttpOnly, SameSite=Lax)', () => {
    const src = readSource('public/lib/varianta.php');
    expect(src).toContain("const TN_VARIANTY = ['claude' => 'Claude', 'remax' => 'REMAX West'];");
    expect(src).toContain("const TN_VARIANTA_VYCHOZI = 'claude';");
    expect(src).toContain("const TN_VARIANTA_COOKIE = 'tn_varianta';");
    for (const fn of ['tn_varianta', 'tn_varianta_z_pozadavku', 'tn_prepinac_html']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toContain("header('Vary: Cookie');");
    expect(src).toContain("'httponly' => true,");
    expect(src).toContain("'samesite' => 'Lax',");
    expect(src).toContain("require_once __DIR__ . '/format.php';");
    if (phpAvailable) expect(lintPhp(libFile('varianta.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('varianta.php – chování', () => {
  it('volba z adresy má přednost a uloží se, jen když se liší od cookie', () => {
    expect(call(`tn_varianta(${php({})}, ${php({})})`)).toEqual({ varianta: 'claude', ulozit: false });
    expect(call(`tn_varianta(${php({ varianta: 'remax' })}, ${php({})})`)).toEqual({ varianta: 'remax', ulozit: true });
    expect(call(`tn_varianta(${php({ varianta: 'remax' })}, ${php({ tn_varianta: 'remax' })})`)).toEqual({ varianta: 'remax', ulozit: false });
    expect(call(`tn_varianta(${php({ varianta: 'claude' })}, ${php({ tn_varianta: 'remax' })})`)).toEqual({ varianta: 'claude', ulozit: true });
  });

  it('bez volby v adrese platí cookie; neplatné hodnoty se ignorují', () => {
    expect(call(`tn_varianta(${php({})}, ${php({ tn_varianta: 'remax' })})`)).toEqual({ varianta: 'remax', ulozit: false });
    expect(call(`tn_varianta(${php({ varianta: 'jina' })}, ${php({ tn_varianta: 'remax' })})`)).toEqual({ varianta: 'remax', ulozit: false });
    expect(call(`tn_varianta(${php({ varianta: ['remax'] })}, ${php({ tn_varianta: ['x'] })})`)).toEqual({ varianta: 'claude', ulozit: false });
  });

  it('lišta: obě varianty, aktivní označená, adresa stránky zachovaná', () => {
    const html = call(`tn_prepinac_html('remax', './?typ=Vila')`);
    expect(html).toMatch(/^<nav class="prepinac" aria-label="Varianta vzhledu">/);
    expect(html).toContain('<span class="prepinac-popis">Varianta vzhledu:</span>');
    expect(html).toContain('<a class="prepinac-volba" href="./?typ=Vila&amp;varianta=claude">Claude</a>');
    expect(html).toContain('<a class="prepinac-volba prepinac-volba--aktivni" href="./?typ=Vila&amp;varianta=remax" aria-current="true">REMAX West</a>');
    expect(html.indexOf('>Claude<')).toBeLessThan(html.indexOf('>REMAX West<'));
    const detail = call(`tn_prepinac_html('claude', 'nabidka.php?id=260244')`);
    expect(detail).toContain('href="nabidka.php?id=260244&amp;varianta=remax"');
    expect(detail).toContain('aria-current="true">Claude</a>');
    expect(call(`tn_prepinac_html('claude', './')`)).toContain('href="./?varianta=remax"');
  });

  it('adresa se escapuje', () => {
    expect(call(`tn_prepinac_html('claude', './?typ=%22%3E')`)).not.toContain('">"');
    expect(call(`tn_prepinac_html('claude', './?a="<x>')`)).toContain('./?a=&quot;&lt;x&gt;&amp;varianta=claude');
  });
});
