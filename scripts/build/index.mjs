import path from 'node:path';
import { build } from 'vite';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { failCommand, printMessage } from '../shared/output.mjs';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

// Constants
const SITE = 'dist'; // What goes online.
const RENDERER = 'dist-prerender'; // The app built for Node, only to write the pages with.

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
// Every page is written as a finished HTML file, so search engines and link previews read it without
// running the app.
try {
	await build({ logLevel: 'warn' });
	await build({
		logLevel: 'warn',
		publicDir: false,
		build: { ssr: 'src/prerender.tsx', outDir: RENDERER, emptyOutDir: true },
	});

	/** @type {typeof import('../../src/prerender')} */
	const { renderFiles } = await import(pathToFileURL(path.resolve(RENDERER, 'prerender.js')).href);
	const files = await renderFiles(readFileSync(path.join(SITE, 'index.html'), 'utf8'));
	for (const { name, content } of files) writeSiteFile(name, content);

	printMessage(`Built ${files.length} pages and search engine files into ${SITE}/.`);
} catch (error) {
	failCommand(error instanceof Error ? (error.stack ?? error.message) : String(error));
} finally {
	rmSync(RENDERER, { recursive: true, force: true });
}

// Internals
/**
 * @param {string} name
 * @param {string} content
 * @returns {void}
 */
function writeSiteFile(name, content) {
	const file = path.join(SITE, name);
	mkdirSync(path.dirname(file), { recursive: true });
	writeFileSync(file, content);
}
