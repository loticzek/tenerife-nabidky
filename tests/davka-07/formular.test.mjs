// T07-07 až T07-09 a T07-11 až T07-14: makléř a formulář podle remax-west.cz, odeslání bez ztráty údajů, kontrola buildu.
import { describe, expect, it } from 'vitest';
import { plainText, readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, phpAvailable, runPhp } from '../helpers/php.mjs';

const html = (a = '') => runPhp(`require '${libFile('render-remax-makler.php')}'; ${out(`tn_remax_makler_html(260244, 1800000000${a})`)}`);

describe('render-remax-makler.php', () => {
  it('kontakt, dotaz a syntaxe', () => {
    const src = readSource('public/lib/render-remax-makler.php');
    expect(src).toContain("const TN_MAKLER_EMAIL = 'robert.benoni@re-max.cz';");
    expect(src).toContain("const TN_MAKLER_DOTAZ = 'Dobrý den, zaujala mne tato nemovitost. Mohli bychom se domluvit na prohlídce?';");
    expect(src).toMatch(/const TN_MAKLER_PROFIL = 'https:\/\/www\.remax-west\.cz\/[a-z0-9/-]*';/);
    if (phpAvailable) expect(lintPhp(libFile('render-remax-makler.php'))).toBeNull();
  });

  it.skipIf(!phpAvailable)('pořadí a texty jako předloha, povinná pole s hvězdičkou, telefon bez ní', () => {
    const h = html();
    const casti = ['Kontaktujte makléře nemovitosti</h2>', 'rd-makler-foto', 'Robert Benoni</p>', '+420 777 990 303</a>', 'robert.benoni@re-max.cz</a>', 'Detail makléře', '<h2 id="zajem-nadpis">Potřebujete poradit/máte zájem o prohlídku?</h2>', 'name="jmeno"', 'name="telefon"', 'name="email"', 'name="zprava"', 'Beru na vědomí <a href="ochrana-osobnich-udaju/">zpracování osobních údajů</a>', '<button class="rw-tlacitko" type="submit">Odeslat</button>'];
    const pozice = casti.map((c) => h.indexOf(c));
    expect(pozice.every((i) => i > 0), JSON.stringify(pozice)).toBe(true);
    expect(pozice).toEqual([...pozice].sort((a, b) => a - b));
    for (const pole of ['jmeno', 'email', 'zprava']) expect(h).toMatch(new RegExp(`<label for="poptavka-${pole}">[^<]+ <span class="rd-povinne" aria-hidden="true">\\*</span></label><(?:input|textarea)[^>]* required`));
    expect(h).toMatch(/<label for="poptavka-telefon">Telefon<\/label><input(?![^>]*required)/);
    expect(h).toMatch(/<textarea[^>]*>Dobrý den, zaujala mne tato nemovitost\. Mohli bychom se domluvit na prohlídce\?<\/textarea>/);
    for (const t of ['<form class="poptavka" method="post" action="poptavka.php">', 'name="nabidka" value="260244"', 'name="t" value="1800000000"', 'class="poptavka-past"', 'name="web" type="text" tabindex="-1"', 'subject=Z%C3%A1jem%20o%20nab%C3%ADdku%20260244']) expect(h).toContain(t);
    expect(plainText(h)).not.toContain('west@re-max.cz');
  });

  it.skipIf(!phpAvailable)('po odeslání poděkování bez formuláře, při chybě zpráva a formulář', () => {
    const ok = html(", 'odeslano'");
    expect(ok).toContain('poptavka-zprava--ok" role="status">Děkujeme, poptávka je odeslaná.');
    expect(ok).not.toContain('<form');
    const chyba = html(", 'chyba'");
    expect(chyba).toContain('poptavka-zprava--chyba" role="alert">');
    expect(chyba).toContain('<form');
    for (const h of [ok, chyba, html()]) expect(h.match(/<(div|section)\b/g).length).toBe(h.match(/<\/(div|section)>/g).length);
  });
});

describe('render-remax-detail.php – dávka 7', () => {
  it('makléře a formulář vkládá ze samostatného souboru', () => {
    const src = readSource('public/lib/render-remax-detail.php');
    expect(src).toContain("require_once __DIR__ . '/render-remax-makler.php';");
    expect(src).toContain('tn_remax_makler_html($id, $ted, $poptavka)');
    expect(src).not.toContain('tn_poptavka_html');
    if (phpAvailable) expect(lintPhp(libFile('render-remax-detail.php'))).toBeNull();
  });
});

describe('remax-detail.css – formulář', () => {
  it('rozměry z předlohy, tablet vedle sebe, starý formulář pryč', () => {
    const css = readSource('src/styles/remax-detail.css');
    expect(css).toMatch(/\.rd-zajem h2 \{[^}]*font-size: 1\.375rem;/);
    expect(css).toMatch(/\.rd-zajem \.poptavka input,\s*\.rd-zajem \.poptavka textarea \{[^}]*min-height: 40px;[^}]*border-radius: 0;/);
    expect(css).toMatch(/\.rd-zajem \.poptavka textarea \{\s*min-height: 110px;/);
    expect(css).toMatch(/\.rd-odeslat \{[^}]*text-align: center;/);
    expect(css).toMatch(/@media \(min-width: 651px\) and \(max-width: 991px\) \{\s*\.rd-vpravo \{\s*display: flex;/);
    expect(css).not.toContain('.detail-zajem');
    expect((css.match(/\{/g) ?? []).length).toBe((css.match(/\}/g) ?? []).length);
  });
});

describe('formular.js', () => {
  it('odeslání na pozadí, údaje zůstanou, bez HTML a bez ukládání v prohlížeči', () => {
    const js = readSource('src/scripts/formular.js');
    for (const t of ["document.querySelectorAll('form.poptavka')", 'preventDefault()', "searchParams.get('poptavka')", "vysledek === 'odeslano'", 'tlacitko.disabled = true;', 'zprava.textContent = text;']) expect(js).toContain(t);
    expect(js).not.toMatch(/innerHTML|insertAdjacentHTML|localStorage|sessionStorage|https?:/);
  });
});

for (const kostra of ['RemaxLayout', 'BaseLayout']) {
  describe(`${kostra} – formulář`, () => {
    it('načítá skript formuláře', () => {
      expect(readSource(`src/layouts/${kostra}.astro`)).toContain("import '../scripts/formular.js';");
    });
  });
}

describe('verify-staging-build.mjs – dávka 7', () => {
  it('hlídá nové soubory', () => {
    const src = readSource('scripts/verify-staging-build.mjs');
    for (const t of ["'dist/lib/foto-velikost.php'", "'dist/lib/render-remax-makler.php'"]) expect(src).toContain(t);
  });
});
