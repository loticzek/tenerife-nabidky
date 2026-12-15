// T01-07: public/lib/render-detail.php (detail nabídky a stránka „nenalezena“).
import { describe, expect, it } from 'vitest';
import { readSource, plainText } from '../helpers/source.mjs';
import { libFile, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const NBSP = ' ';
const call = (expr) => runPhp(`require '${libFile('render-detail.php')}'; ${out(expr)}`);
const foto = (i) => `https://media.canarexreal.com/properties/260244/f${i}.jpg`;
const detail = {
  id: 260244, titulek: 'Apartmán s terasou', cena: 265000, loznice: 2, koupelny: 2, plocha: 76, typ: 'Apartmán', stav: 'na-prodej',
  lokalita: 'Costa del Silencio', obec: 'Arona', lat: 28.2, lng: -16.8, foto: foto(0), poradi: 256,
  fotky: Array.from({ length: 12 }, (_, i) => foto(i)),
  popis: { type: 'doc', content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Krásný byt.' }] }] },
  vybaveni: ['terasa', 'komunitní bazén']
};

describe('render-detail.php – zdroj', () => {
  it('existuje, načítá format.php a prosemirror.php', () => {
    const src = readSource('public/lib/render-detail.php');
    expect(src).toContain("require_once __DIR__ . '/format.php';");
    expect(src).toContain("require_once __DIR__ . '/prosemirror.php';");
    for (const fn of ['tn_detail_html', 'tn_galerie_html', 'tn_nenalezeno_html']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
  });
});

describe.skipIf(!phpAvailable)('render-detail.php – chování', () => {
  it('hlavička: odkaz zpět, stav, nadpis, místo s obcí, cena, parametry', () => {
    const html = call(`tn_detail_html(${php(detail)})`);
    expect(html.startsWith('<p class="detail-zpet"><a href="./">← Všechny nabídky</a></p><article class="detail detail--na-prodej">')).toBe(true);
    expect(html).toContain('<p class="detail-stav">Na prodej</p><h1>Apartmán s terasou</h1>');
    expect(html).toContain('<p class="detail-misto">Apartmán · Costa del Silencio, Arona</p>');
    expect(html).toContain(`<p class="detail-cena">265${NBSP}000${NBSP}€</p>`);
    expect(html).toContain(`<p class="detail-parametry">76${NBSP}m² · 2${NBSP}ložnice · 2${NBSP}koupelny</p>`);
    expect(html.match(/<h1>/g)).toHaveLength(1);
  });

  it('galerie: 9 fotek hned, zbytek v rozbalení; první bez lazy', () => {
    const html = call(`tn_detail_html(${php(detail)})`);
    expect(html).toContain(`<a class="galerie-foto galerie-foto--hlavni" href="${foto(0)}"><img src="${foto(0)}" alt="Apartmán s terasou" width="1200" height="800" fetchpriority="high" decoding="async"></a>`);
    expect(html).toContain(`<img src="${foto(1)}" alt="Fotka 2 z 12" width="1200" height="800" loading="lazy" decoding="async">`);
    expect(html).toContain('<details class="galerie-dalsi"><summary>Další fotky (3)</summary>');
    expect(html.match(/<img /g)).toHaveLength(12);
    const pred = html.slice(0, html.indexOf('<details'));
    expect(pred.match(/<img /g)).toHaveLength(9);
    expect(call(`tn_galerie_html([], 'x')`)).toBe('');
    expect(call(`tn_galerie_html(${php([foto(0), foto(1)])}, 'x')`)).not.toContain('<details');
  });

  it('popis, vybavení s velkým písmenem, zájem s e-mailem a číslem nabídky', () => {
    const html = call(`tn_detail_html(${php(detail)})`);
    expect(html).toContain('<section class="detail-popis" aria-labelledby="popis-nadpis"><h2 id="popis-nadpis">Popis</h2><p>Krásný byt.</p></section>');
    expect(html).toContain('<h2 id="vybaveni-nadpis">Vybavení a okolí</h2><ul><li>Terasa</li><li>Komunitní bazén</li></ul>');
    expect(html).toContain('<aside class="detail-zajem" id="zajem" aria-labelledby="zajem-nadpis"><h2 id="zajem-nadpis">Máte o tuto nemovitost zájem?</h2>');
    // Dávka 3: místo tlačítka „Napsat Robertovi“ je poptávkový formulář, e-mail zůstává jako druhá možnost.
    expect(html).toContain('href="mailto:west@re-max.cz?subject=Z%C3%A1jem%20o%20nab%C3%ADdku%20260244">west@re-max.cz</a>');
    expect(plainText(html)).toContain('Číslo nabídky: 260244');
    expect(html.endsWith('</article>')).toBe(true);
  });

  it('prodaná nabídka bez popisu, vybavení a fotek; escapování', () => {
    const html = call(`tn_detail_html(${php({ ...detail, stav: 'prodano', popis: null, vybaveni: [], fotky: [], titulek: '<b>x</b>', obec: '' })})`);
    expect(html).toContain('<article class="detail detail--prodano">');
    expect(html).toContain('<p class="detail-stav">Prodáno</p><h1>&lt;b&gt;x&lt;/b&gt;</h1>');
    expect(html).toContain('<p class="detail-misto">Apartmán · Costa del Silencio</p>');
    expect(html).not.toMatch(/detail-popis|detail-vybaveni|galerie/);
  });

  it('stránka nenalezena', () => {
    const html = call('tn_nenalezeno_html()');
    expect(html).toContain('<h1>Nabídka nenalezena</h1>');
    expect(html).toContain('<a class="tlacitko" href="./">Zobrazit všechny nabídky</a>');
  });
});
