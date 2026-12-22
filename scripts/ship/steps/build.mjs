import { existsSync } from 'node:fs';
import path from 'node:path';
import { runProgram } from '../../shared/run.mjs';

/** @typedef {import('../types').ShipContext} ShipContext */

/**
 * Builds the site and checks that the host can serve it. Nothing leaves this machine.
 * @param {ShipContext} context
 * @returns {void}
 */
export function buildSite({ config: { site } }) {
	runProgram(process.execPath, ['node_modules/vite/bin/vite.js', 'build', `--outDir=${site.folder}`]);

	if (!existsSync(path.join(site.folder, 'index.html'))) {
		throw new Error(`The build left no index.html in ${site.folder}/, so there is no site to put online.`);
	}
	if (existsSync(path.join(site.folder, '404.html'))) {
		throw new Error(
			`The build has a 404.html in ${site.folder}/. Remove it: with one, Cloudflare Pages stops answering every address with index.html, and shared links break.`
		);
	}
}
