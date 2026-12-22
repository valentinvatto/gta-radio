import { runProgram } from '../../shared/run.mjs';
import { readRepo } from '../parts/git.mjs';
import { createRelease } from '../parts/github.mjs';

/** @typedef {import('../types').ShipContext} ShipContext */

/**
 * Makes the vX.Y.Z tag on this commit and the release, with the CHANGELOG section as its notes.
 * @param {ShipContext} context
 * @returns {string}
 */
export function makeRelease({ config, version, commit }) {
	const notes = runProgram(process.execPath, ['scripts/version/index.mjs', 'notes']);
	const title = `${config.releaseName} ${version}`;

	return `Released: ${createRelease(readRepo(), { tag: `v${version}`, commit, title, notes })}`;
}
