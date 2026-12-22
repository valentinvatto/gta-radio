import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
	},
	server: { port: 5180 },
	build: {
		assetsDir: 'build', // Apart from the pictures in public/assets, whose names carry no hash.
		rolldownOptions: {
			output: { codeSplitting: { groups: [{ name: 'libraries', test: /node_modules/ }] } },
		},
	},
	test: { include: ['tests/unit/**/*.test.ts'], environment: 'node' },
});
