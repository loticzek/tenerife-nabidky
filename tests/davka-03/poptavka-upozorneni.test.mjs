// T03-06: public/lib/poptavka-upozorneni.php – e-mail Robertovi o nové poptávce (QR kód jen s telefonem).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp } from '../helpers/php.mjs';

const call = (expr) => runPhp(`require '${libFile('poptavka-upozorneni.php')}'; ${out(expr)}`);
const config = { notify_to: 'robert@example.cz', notify_from: 'web@martinkosar.cz' };
const p = { jmeno: 'Jana <Nováková>', email: 'jana@example.cz', telefon: '777 123 456', zprava: 'Dobrý den,\nkdy je prohlídka?' };
const odkaz = 'https://staging.martinkosar.cz/tenerife-nabidky/nabidka.php?id=260244';
const zprava = (osoba, prostredi = 'staging') =>
  call(`tn_upozorneni_zprava(${php(osoba)}, 260244, 'Apartmán s terasou', '${odkaz}', '${prostredi}', 1800000000, ${php(config)})`);

/** Části e-mailu dekódované z base64 (text a HTML). */
function casti(body) {
  return [...body.matchAll(/Content-Type: (text\/plain|text\/html); charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n([A-Za-z0-9+/=\r\n]+)/g)]
    .map((m) => Buffer.from(m[2].replace(/\r\n/g, ''), 'base64').toString('utf8'));
}

describe('poptavka-upozorneni.php – zdroj', () => {
  it('funkce tn_, QR z qr.php, mail() jen v tn_upozorni', () => {
    const src = readSource('public/lib/poptavka-upozorneni.php');
    expect(src).toContain("require_once __DIR__ . '/qr.php';");
    for (const fn of ['tn_upozorneni_tel', 'tn_upozorneni_hlavicka', 'tn_upozorneni_zprava', 'tn_upozorni']) {
      expect(src).toMatch(new RegExp(`function ${fn}\\(`));
    }
    expect(src).toContain('=> mail($komu, $predmet, $telo, $hlavicky)');
    if (phpAvailable) expect(lintPhp(libFile('poptavka-upozorneni.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('poptavka-upozorneni.php – chování', () => {
  it('telefon pro tel: odkaz', () => {
    expect(call(`tn_upozorneni_tel('777 123 456')`)).toBe('+420777123456');
    expect(call(`tn_upozorneni_tel('+34 922 123 456')`)).toBe('+34922123456');
    expect(call(`tn_upozorneni_tel('0034922123456')`)).toBe('+34922123456');
  });

  it('příjemce, předmět se štítkem prostředí, Reply-To zájemce, odesílatel webu', () => {
    const m = zprava(p);
    expect(m.to).toBe('robert@example.cz');
    expect(m.subject).toMatch(/^=\?UTF-8\?B\?/);
    expect(Buffer.from(m.subject.slice(10, -2), 'base64').toString('utf8')).toBe('[STAGING] Poptávka k nabídce 260244: Jana <Nováková>');
    const produkce = zprava(p, 'production');
    expect(Buffer.from(produkce.subject.slice(10, -2), 'base64').toString('utf8')).toBe('Poptávka k nabídce 260244: Jana <Nováková>');
    expect(m.headers).toContain('Reply-To: jana@example.cz');
    expect(m.headers).toContain('<web@martinkosar.cz>');
    expect(m.headers).toContain('Content-Type: multipart/alternative; boundary="tn-alt-');
  });

  it('text i HTML: nabídka s odkazem, údaje, zpráva, QR kód s telefonem; HTML escapované', () => {
    const m = zprava(p);
    const [text, html] = casti(m.body);
    expect(text).toContain('Nabídka: 260244 – Apartmán s terasou');
    expect(text).toContain(`Odkaz na nabídku: ${odkaz}`);
    expect(text).toContain('Telefon: 777 123 456');
    expect(text).toContain('Zpráva:\r\nDobrý den,\r\nkdy je prohlídka?');
    expect(text).toContain('Zavolat: tel:+420777123456');
    expect(html).toContain(`<a href="${odkaz}" style="color:#0043ff">260244 – Apartmán s terasou</a>`);
    expect(html).toContain('Jana &lt;Nováková&gt;');
    expect(html).not.toContain('Jana <Nováková>');
    expect(html).toContain('<a href="tel:+420777123456"');
    expect(html).toContain('src="cid:qr-telefon"');
    expect(m.body).toContain('Content-ID: <qr-telefon>');
    expect(m.body).toContain('Content-Type: image/png; name="qr-telefon.png"');
  });

  it('bez telefonu: „neuvedl“, bez QR kódu a bez přílohy', () => {
    const m = zprava({ ...p, telefon: '', zprava: '' });
    const [text, html] = casti(m.body);
    expect(text).toContain('Telefon: neuvedl');
    expect(text).not.toContain('Zpráva:');
    expect(html).not.toContain('cid:qr-telefon');
    expect(m.body).not.toContain('image/png');
  });

  it('odeslání: vypnuto bez platné adresy, jinak výsledek funkce pro odeslání', () => {
    const odesli = (cfg, vysledek) =>
      runPhp(`require '${libFile('poptavka-upozorneni.php')}'; $poslano = [];
        $cfg = ${php(cfg)}; $cfg['notify_send'] = function (string $komu, string $predmet, string $telo, string $hlavicky) use (&$poslano): bool { $poslano[] = $komu; return ${vysledek}; };
        ${out(`[tn_upozorni($cfg, ${php(p)}, 260244, 'Apartmán', '${odkaz}', 'staging', 1800000000), $poslano]`)}`);
    expect(odesli({}, 'true')).toEqual(['off', []]);
    expect(odesli({ notify_to: 'neplatny', notify_from: 'web@martinkosar.cz' }, 'true')).toEqual(['off', []]);
    expect(odesli(config, 'true')).toEqual(['sent', ['robert@example.cz']]);
    expect(odesli(config, 'false')).toEqual(['failed', ['robert@example.cz']]);
  });
});
