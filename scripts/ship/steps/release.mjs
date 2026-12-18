import { runProgram } from '../../shared/run.mjs';

/** @typedef {import('../types').ShipContext} ShipContext */

// Functions
/**
 * Makes the vX.Y.Z tag on this commit and the release, with the CHANGELOG section as its notes.
 * @param {ShipContext} context
 * @returns {string} The release's address.
 */
export function makeRelease({ config, version, commit, repo }) {
	const notes = runProgram(process.execPath, ['scripts/version/index.mjs', 'notes']);

	return runProgram(
		'gh',
		[
			'release',
			'create',
			`v${version}`,
			`--repo=${repo}`,
			`--target=${commit}`,
			`--title=${config.releaseName} ${version}`,
			'--notes-file=-', // Read from the standard input, so no file is written.
		],
		{ input: notes }
	).trim();
}
