import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';

// Astro staví vzhled: stránky v src/pages/sablony/ jsou šablony s místy %%TN_…%%, které vyplní PHP
// (public/index.php = výpis, public/nabidka.php = detail) daty z API Canarex. Žádná stránka nesmí vzniknout jako
// dist/index.html, jinak by na hostingu přebila index.php.
// Staging: podsložka /tenerife-nabidky/ a nikdy se neindexuje. Ostrý web: robots.txt zakáže jen šablony.
const isStaging = process.env.TN_ENV === 'staging';

export default defineConfig({
  base: isStaging ? '/tenerife-nabidky/' : '/',
  integrations: [
    {
      name: 'tn-robots',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          const robots = isStaging ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nDisallow: /sablony/\n';
          await writeFile(new URL('robots.txt', dir), robots);
        }
      }
    }
  ]
});
