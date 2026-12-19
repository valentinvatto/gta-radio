import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			'@radio': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
	server: { port: 5180 },
	build: {
		assetsDir: 'build', // Apart from the pictures in public/assets, whose names carry no hash.
		rolldownOptions: {
			output: { codeSplitting: { groups: [{ name: 'libraries', test: /node_modules/ }] } },
		},
	},
});
