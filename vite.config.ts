import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			'@radio': fileURLToPath(new URL('./src', import.meta.url)),
			'@assets': fileURLToPath(new URL('./assets', import.meta.url)),
		},
	},
	server: { port: 5180 },
	build: {
		assetsInlineLimit: 0, // Covers stay files of their own, so a page doesn't carry them all in its script.
		rolldownOptions: {
			output: { codeSplitting: { groups: [{ name: 'libraries', test: /node_modules/ }] } },
		},
	},
});
