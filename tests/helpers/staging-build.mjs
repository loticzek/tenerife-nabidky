// Společný staging build pro integrační testy (píše Claude, agent je nemění). Převzato z realitnisuperhrdina.
// Dva testové soubory staví do stejné složky dist a vitest je spouští souběžně; Windows pak při mazání dist/.prerender
// skončí chybou EPERM. Proto se buildy řadí za sebe zámkem (atomický mkdir) a při přechodné chybě se zkusí znovu.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function acquireLock(lockDir) {
  const started = Date.now();
  for (;;) {
    try {
      mkdirSync(lockDir);
      return;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      try {
        if (Date.now() - statSync(lockDir).mtimeMs > 120_000) rmSync(lockDir, { recursive: true, force: true });
      } catch {
        // zámek mezitím zmizel, zkusíme znovu
      }
      if (Date.now() - started > 170_000) throw new Error('Čekání na zámek stagingového buildu trvalo příliš dlouho.');
      await sleep(250);
    }
  }
}

function cleanEnv(extra) {
  // Vitest nastavuje BASE_URL/MODE/... do process.env; build musí běžet s čistým prostředím jako `npm run build:staging`.
  const env = { ...process.env, NODE_ENV: 'production', ...extra };
  for (const key of ['BASE_URL', 'MODE', 'DEV', 'PROD', 'SSR', 'VITEST', 'VITEST_MODE', 'VITEST_POOL_ID', 'VITEST_WORKER_ID', 'TEST']) {
    delete env[key];
  }
  return env;
}

async function lockedBuild(args, env) {
  const lockDir = join(tmpdir(), `tn-build-${createHash('sha1').update(process.cwd()).digest('hex').slice(0, 12)}.lock`);
  await acquireLock(lockDir);
  try {
    for (let attempt = 1; ; attempt += 1) {
      try {
        execFileSync(process.execPath, args, { cwd: process.cwd(), env, stdio: 'pipe' });
        return;
      } catch (error) {
        if (attempt >= 3) {
          // Výstup buildu do chyby, aby bylo v testech (i v dashboardu) vidět, proč build neprošel.
          const tail = (value) => String(value ?? '').trim().split('\n').slice(-15).join('\n');
          throw new Error(`Build selhal (${args.slice(1).join(' ') || args[0]}):\n${tail(error.stderr)}\n${tail(error.stdout)}`);
        }
        await sleep(1500);
      }
    }
  } finally {
    rmSync(lockDir, { recursive: true, force: true });
  }
}

export async function buildStaging() {
  await lockedBuild([resolve('scripts/build-staging.mjs')], cleanEnv({ TN_ENV: 'staging' }));
}

/**
 * Build jako ostrý web (bez TN_ENV) s vlastními proměnnými, např. zapnutým měřením, do vlastní složky mimo dist.
 * Od dávky 12; stejný zámek jako staging build.
 */
export async function buildPreview(outDir, extraEnv = {}) {
  const env = cleanEnv(extraEnv);
  delete env.TN_ENV;
  await lockedBuild([resolve('node_modules/astro/bin/astro.mjs'), 'build', '--outDir', outDir], env);
}
