// T03-09: public/lib/render-poptavka.php – poptávkový formulář u nabídky a zprávy po odeslání.
import { describe, expect, it } from 'vitest';
import { plainText, readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('render-poptavka.php')}'; ${out(expr)}`);

describe('render-poptavka.php – zdroj', () => {
  it('konstanty, funkce, e-mail kanceláře', () => {
    const src = readSource('public/lib/render-poptavka.php');
    expect(src).toContain("const TN_KONTAKT_EMAIL = 'west@re-max.cz';");
    expect(src).toContain('const TN_POPTAVKA_ZPRAVY = [');
    expect(src).toMatch(/function tn_poptavka_vysledek\(/);
    expect(src).toMatch(/function tn_poptavka_html\(/);
    expect(src).toContain("require_once __DIR__ . '/format.php';");
    if (phpAvailable) expect(lintPhp(libFile('render-poptavka.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('render-poptavka.php – chování', () => {
  it('výsledek z adresy jen ze známých hodnot', () => {
    for (const v of ['odeslano', 'chyba', 'limit', 'vypnuto', 'server']) expect(call(`tn_poptavka_vysledek('${v}')`)).toBe(v);
    expect(call(`tn_poptavka_vysledek('<x>')`)).toBe('');
    expect(call(`tn_poptavka_vysledek(['odeslano'])`)).toBe('');
    expect(call('tn_poptavka_vysledek(null)')).toBe('');
  });

  it('formulář: POST na poptavka.php, číslo nabídky, čas, past, povinná pole, odkaz na ochranu údajů', () => {
    const html = call(`tn_poptavka_html(260244, 1800000000)`);
    expect(html).toMatch(/^<aside class="detail-zajem" id="zajem" aria-labelledby="zajem-nadpis"><h2 id="zajem-nadpis">Máte o tuto nemovitost zájem\?<\/h2>/);
    expect(html).toContain('<form class="poptavka" method="post" action="poptavka.php">');
    expect(html).toContain('<input type="hidden" name="nabidka" value="260244">');
    expect(html).toContain('<input type="hidden" name="t" value="1800000000">');
    expect(html).toContain('<div class="poptavka-past" aria-hidden="true">');
    expect(html).toContain('name="web" type="text" tabindex="-1" autocomplete="off"');
    expect(html).toMatch(/<label for="poptavka-jmeno">Jméno a příjmení<\/label><input id="poptavka-jmeno" name="jmeno" type="text" required/);
    expect(html).toMatch(/<input id="poptavka-email" name="email" type="email" required/);
    expect(html).toMatch(/<input id="poptavka-telefon" name="telefon" type="tel"(?![^>]*required)/);
    expect(html).toMatch(/<textarea id="poptavka-zprava" name="zprava"[^>]*maxlength="2000"/);
    expect(html).not.toMatch(/pattern=/);
    expect(html).toContain('<a href="ochrana-osobnich-udaju/">Jak s nimi zacházíme</a>');
    expect(html).toContain('<button class="tlacitko" type="submit">Odeslat poptávku</button>');
    expect(html).toContain('href="mailto:west@re-max.cz?subject=Z%C3%A1jem%20o%20nab%C3%ADdku%20260244">west@re-max.cz</a>');
    expect(plainText(html)).toContain('Raději e-mailem? Napište na west@re-max.cz a uveďte číslo nabídky 260244.');
    expect(html.endsWith('</aside>')).toBe(true);
  });

  it('po odeslání poděkování bez formuláře', () => {
    const html = call(`tn_poptavka_html(260244, 1800000000, 'odeslano')`);
    expect(html).toContain('<p class="poptavka-zprava poptavka-zprava--ok" role="status">Děkujeme, poptávka je odeslaná. Robert se vám brzy ozve.</p>');
    expect(html).not.toContain('<form');
    expect(html).toContain('mailto:west@re-max.cz');
  });

  it('při chybě zpráva (role alert) a formulář znovu', () => {
    for (const [v, text] of [['chyba', 'Zkontrolujte prosím jméno, e-mail a telefon'], ['limit', 'Zkuste to prosím za hodinu'], ['vypnuto', 'Formulář teď nefunguje.'], ['server', 'nepodařilo uložit']]) {
      const html = call(`tn_poptavka_html(1, 1, '${v}')`);
      expect(html).toContain('<p class="poptavka-zprava poptavka-zprava--chyba" role="alert">');
      expect(html).toContain(text);
      expect(html).toContain('<form class="poptavka"');
    }
    expect(call(`tn_poptavka_html(1, 1, 'nesmysl')`)).not.toContain('class="poptavka-zprava');
  });
});
