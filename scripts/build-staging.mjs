// Build pro staging (podsložka /tenerife-nabidky/, noindex). Převzato z realitnisuperhrdina.
import { build } from 'astro';

process.env.TN_ENV = 'staging';

await build({
  root: process.cwd()
});
