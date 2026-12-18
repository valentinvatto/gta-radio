import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Logic only; no browser is needed.
export default defineConfig({
	resolve: {
		alias: { '@radio': fileURLToPath(new URL('./src', import.meta.url)) },
	},
	test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
