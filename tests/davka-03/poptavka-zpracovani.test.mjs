// T03-07: public/lib/poptavka.php – zpracování poptávky: prostředí, původ, ochrany, uložení, upozornění, výsledek.
import { existsSync, writeFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';
import { libFile, lintPhp, out, php, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const TED = 1_800_000_000;
const server = { REQUEST_METHOD: 'POST', HTTP_HOST: 'staging.martinkosar.cz', HTTP_ORIGIN: 'https://staging.martinkosar.cz', REMOTE_ADDR: '203.0.113.9' };
const post = { nabidka: '260244', t: String(TED - 20), web: '', jmeno: 'Jana', email: 'jana@example.cz', telefon: '', zprava: 'Prohlídka?' };

/** Zavolá tn_poptavka_zpracuj; vrací [výsledek, odeslané e-maily, řádky v úložišti]. */
function zpracuj({ srv = server, data = post, cfg = {}, dir = `${tempDir()}/poptavky`, mail = 'true' } = {}) {
  return runPhp(`require '${libFile('poptavka.php')}'; $poslano = [];
    $cfg = ${php({ dir, ...cfg })};
    $cfg['notify_send'] = function (string $komu, string $predmet, string $telo, string $hlavicky) use (&$poslano): bool { $poslano[] = [$komu, base64_decode(substr($predmet, 10, -2)), $telo]; ${mail === 'throw' ? "throw new RuntimeException('smtp');" : `return ${mail};`} };
    $titulek = fn (int $id): ?string => $id === 260244 ? 'Apartmán s terasou' : null;
    $v = tn_poptavka_zpracuj(${php(srv)}, ${php(data)}, $cfg, ${TED}, $titulek, 'https://staging.martinkosar.cz/tenerife-nabidky/');
    $radky = is_file($cfg['dir'] . '/poptavky.sqlite') ? (new PDO('sqlite:' . $cfg['dir'] . '/poptavky.sqlite'))->query('SELECT nabidka, nabidka_titulek, jmeno, environment FROM poptavky')->fetchAll(PDO::FETCH_ASSOC) : [];
    ${out('[$v, $poslano, $radky]')}`);
}

describe('poptavka.php (lib) – zdroj', () => {
  it('načte validaci, ochrany, úložiště a upozornění; funkce tn_', () => {
    const src = readSource('public/lib/poptavka.php');
    for (const f of ['poptavka-validace.php', 'poptavka-ochrana.php', 'poptavka-uloziste.php', 'poptavka-upozorneni.php']) {
      expect(src).toContain(`require_once __DIR__ . '/${f}';`);
    }
    expect(src).toMatch(/function tn_poptavka_prostredi\(/);
    expect(src).toMatch(/function tn_poptavka_zpracuj\(/);
    if (phpAvailable) expect(lintPhp(libFile('poptavka.php'))).toBeNull();
  });
});

describe.skipIf(!phpAvailable)('poptavka.php (lib) – chování', () => {
  it('prostředí: staging.* hostitel, nebo nastavené v konfiguraci; jinak vypnuto', () => {
    const call = (cfg, host) => runPhp(`require '${libFile('poptavka.php')}'; ${out(`tn_poptavka_prostredi(${php(cfg)}, '${host}')`)}`);
    expect(call({}, 'staging.martinkosar.cz')).toBe('staging');
    expect(call({}, '127.0.0.1')).toBeNull();
    expect(call({ environment: 'production' }, 'www.example.cz')).toBe('production');
    expect(call({ environment: 'demo' }, 'www.example.cz')).toBeNull();
  });

  it('platná poptávka: uloží se, Robert dostane e-mail s odkazem na nabídku, výsledek odeslano', () => {
    const dir = `${tempDir()}/poptavky`;
    const [v, poslano, radky] = zpracuj({ dir, cfg: { notify_to: 'robert@example.cz', notify_from: 'web@martinkosar.cz' } });
    expect(v).toEqual({ stav: 303, vysledek: 'odeslano', nabidka: 260244 });
    expect(radky).toEqual([{ nabidka: 260244, nabidka_titulek: 'Apartmán s terasou', jmeno: 'Jana', environment: 'staging' }]);
    expect(poslano).toHaveLength(1);
    expect(poslano[0][0]).toBe('robert@example.cz');
    expect(poslano[0][1]).toBe('[STAGING] Poptávka k nabídce 260244: Jana');
    expect(existsSync(`${dir}/limit`)).toBe(true);
  });

  it('bez nastaveného upozornění nebo při chybě e-mailu poptávka zůstane uložená', () => {
    expect(zpracuj()[0].vysledek).toBe('odeslano');
    expect(zpracuj()[2]).toHaveLength(1);
    const cfg = { notify_to: 'robert@example.cz', notify_from: 'web@martinkosar.cz' };
    for (const mail of ['false', 'throw']) {
      const [v, , radky] = zpracuj({ cfg, mail });
      expect(v.vysledek).toBe('odeslano');
      expect(radky).toHaveLength(1);
    }
  });

  it('jen POST; neznámá nabídka zpět na výpis', () => {
    expect(zpracuj({ srv: { ...server, REQUEST_METHOD: 'GET' } })[0]).toEqual({ stav: 405, vysledek: 'metoda', nabidka: 0 });
    expect(zpracuj({ data: { ...post, nabidka: '999' } })[0]).toEqual({ stav: 303, vysledek: 'nenalezeno', nabidka: 0 });
    expect(zpracuj({ data: { ...post, nabidka: '26x' } })[0]).toEqual({ stav: 303, vysledek: 'nenalezeno', nabidka: 0 });
  });

  it('vypnuto mimo staging bez konfigurace; cizí původ = chyba; nic se neuloží', () => {
    const [v1, , r1] = zpracuj({ srv: { ...server, HTTP_HOST: '127.0.0.1:4322', HTTP_ORIGIN: 'http://127.0.0.1:4322' } });
    expect(v1).toEqual({ stav: 303, vysledek: 'vypnuto', nabidka: 260244 });
    expect(r1).toEqual([]);
    const [v2, , r2] = zpracuj({ srv: { ...server, HTTP_ORIGIN: 'https://zly.example' } });
    expect(v2.vysledek).toBe('chyba');
    expect(r2).toEqual([]);
  });

  it('robot (past, příliš rychle) dostane „odeslano“, ale nic se neuloží ani neodešle', () => {
    const cfg = { notify_to: 'robert@example.cz', notify_from: 'web@martinkosar.cz' };
    for (const data of [{ ...post, web: 'http://spam' }, { ...post, t: String(TED - 1) }, { ...post, t: undefined }]) {
      const [v, poslano, radky] = zpracuj({ data, cfg });
      expect(v.vysledek).toBe('odeslano');
      expect(poslano).toEqual([]);
      expect(radky).toEqual([]);
    }
  });

  it('neplatné údaje = chyba; šestý pokus z jedné IP za hodinu = limit', () => {
    expect(zpracuj({ data: { ...post, email: 'x' } })[0].vysledek).toBe('chyba');
    const dir = `${tempDir()}/poptavky`;
    const vysledky = [1, 2, 3, 4, 5, 6].map(() => zpracuj({ dir })[0].vysledek);
    expect(vysledky).toEqual(['odeslano', 'odeslano', 'odeslano', 'odeslano', 'odeslano', 'limit']);
  });

  it('úložiště nejde vytvořit = server', () => {
    expect(zpracuj({ dir: '' })[0].vysledek).toBe('server');
    const soubor = `${tempDir()}/soubor`;
    writeFileSync(soubor, 'x');
    expect(zpracuj({ dir: `${soubor}/poptavky` })[0].vysledek).toBe('server');
  });
});
