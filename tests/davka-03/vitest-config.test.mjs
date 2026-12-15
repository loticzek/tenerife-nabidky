// T03-01: vitest.config.mjs – delší limit na jeden test (PHP a build na vytíženém PC trvají déle než výchozích 5 s).
import { describe, expect, it } from 'vitest';
import { readSource } from '../helpers/source.mjs';

describe('vitest.config.mjs', () => {
  it('testTimeout aspoň 30 s přes defineConfig z vitest/config', async () => {
    const src = readSource('vitest.config.mjs');
    expect(src).toContain("import { defineConfig } from 'vitest/config';");
    const { default: config } = await import('../../vitest.config.mjs');
    expect(config.test.testTimeout).toBeGreaterThanOrEqual(30000);
  });
});
