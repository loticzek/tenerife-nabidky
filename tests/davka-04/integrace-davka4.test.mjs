// Integrace dávky 4 (není akceptací žádného úkolu, běží v celých testech po sloučení): web bez CanarexReal, fotky přes
// náš server, REMAX West výchozí, správa poptávek; staging build a vestavěný server PHP s uloženými odpověďmi API.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildStaging } from '../helpers/staging-build.mjs';
import { fixtureDir, libFile, out, phpAvailable, runPhp, tempDir } from '../helpers/php.mjs';

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
let proc;
let base;

async function server(env) {
  for (let pokus = 0; pokus < 5; pokus += 1) {
    const port = 7000 + Math.floor(Math.random() * 500);
    proc = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', resolve('dist')], { env: { ...process.env, ...env }, stdio: 'ignore' });
    for (let i = 0; i < 40; i += 1) {
      await sleep(150);
      if (proc.exitCode !== null) break;
      try {
        await fetch(`http://127.0.0.1:${port}/robots.txt`);
        return `http://127.0.0.1:${port}`;
      } catch {
        // server ještě neběží
      }
    }
    proc.kill();
  }
  throw new Error('Vestavěný server PHP se nespustil.');
}

const html = async (cesta) => (await fetch(base + cesta)).text();

beforeAll(async () => {
  await buildStaging();
}, 180_000);

afterAll(() => {
  proc?.kill();
});

describe.skipIf(!phpAvailable)('dávka 4 přes PHP', () => {
  beforeAll(async () => {
    const data = tempDir();
    const hash = runPhp(`require '${libFile('poptavka-uloziste.php')}'; tn_uloziste_vloz(tn_uloziste_otevri('${data}/poptavky'), ['jmeno' => 'Jana Testová', 'email' => 'jana@example.cz'], 260244, 'Byt', 'staging', time()); ${out("password_hash('heslo-robert-1', PASSWORD_BCRYPT, ['cost' => 4])")}`);
    const config = `${data}/sprava-test.php`;
    writeFileSync(config, `<?php return ['environment' => 'staging', 'users' => ['robert' => '${hash}']];`);
    base = await server({ TN_CANAREX_FIXTURE: fixtureDir(), TN_DATA_DIR: data, TN_SPRAVA_CONFIG: config });
  }, 30_000);

  it('žádná stránka nezmiňuje CanarexReal, ani v adresách fotek', async () => {
    for (const cesta of ['/?varianta=claude&prodane=1', '/?varianta=remax&prodane=1&strana=2', '/nabidka.php?id=260244&varianta=claude', '/nabidka.php?id=260244&varianta=remax', '/nabidka.php?id=260173&varianta=remax', '/ochrana-osobnich-udaju/', '/404.html']) {
      expect(await html(cesta), cesta).not.toMatch(/canarex/i);
    }
  });

  it('výchozí je REMAX West s vlastním detailem; náhled pro sdílení má celou adresu naší fotky', async () => {
    expect(await html('/')).toContain('<h1 class="rw-nadpis">');
    const detail = await html('/nabidka.php?id=260244');
    expect(detail).toContain('<article class="rd">');
    expect(detail).toContain('<span>Prodej prostorného apartmánu s terasou a bazénem v srdci Puerto de Santiago</span>');
    expect(detail).toContain(`property="og:image" content="${base}/foto.php?id=260244&amp;f=`);
    expect(detail).not.toContain('%%TN_');
  });

  it('foto.php: obrázek s hlavičkami, podruhé 304, neznámá 404', async () => {
    const adresa = `${base}/${(await html('/')).match(/src="(foto\.php[^"]+)"/)[1].replace('&amp;', '&')}`;
    const foto = await fetch(adresa);
    expect(foto.status).toBe(200);
    expect(foto.headers.get('content-type')).toBe('image/jpeg');
    expect(foto.headers.get('cache-control')).toContain('max-age=2592000');
    expect((await foto.arrayBuffer()).byteLength).toBeGreaterThan(1000);
    expect((await fetch(adresa, { headers: { 'If-None-Match': foto.headers.get('etag') } })).status).toBe(304);
    for (const spatna of ['foto.php', 'foto.php?id=260244&f=../seznam.json', 'foto.php?id=999999&f=a.jpg', 'foto.php?id[]=1&f[]=a']) {
      expect((await fetch(`${base}/${spatna}`)).status, spatna).toBe(404);
    }
  });

  it('správa: bez přihlášení jen formulář, po přihlášení seznam poptávek', async () => {
    const sprava = `${base}/sprava/index.php`;
    const formular = await fetch(sprava);
    expect(formular.headers.get('content-security-policy')).toContain("default-src 'none'");
    expect(await formular.text()).not.toContain('Jana');
    const prihlaseni = await fetch(`${sprava}?a=prihlasit`, { method: 'POST', redirect: 'manual', headers: { Origin: base }, body: new URLSearchParams({ jmeno: 'robert', heslo: 'heslo-robert-1' }) });
    expect(prihlaseni.status).toBe(303);
    const cookie = prihlaseni.headers.get('set-cookie').split(';')[0];
    expect(await (await fetch(sprava, { headers: { Cookie: cookie } })).text()).toContain('Jana Testová');
  });
});
