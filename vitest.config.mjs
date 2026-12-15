// Nastavení testů (Vitest). Testy, které spouštějí PHP nebo build, trvají na vytíženém PC déle než výchozích 5 s
// (dávka 2: B2 neprošlo jen kvůli zátěži po pre-review), proto delší limit na jeden test.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    testTimeout: 30000
  }
});
