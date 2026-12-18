import { fileURLToPath } from 'node:url';
import { readVersion } from '../version/parts/versions.mjs';
import { buildSite, pushSite } from '../shared/site.mjs';
import { failCommand, printMessage } from '../shared/output.mjs';
import { isTagOnOrigin, listUncommitted, readCommit, runGit } from '../shared/git.mjs';

// Constants
const DRY = '--dry'; // Builds, and puts nothing online.
const args = process.argv.slice(2);

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
// Finishes a release whose site did not go online, so it only ever puts up a released commit.
try {
	if (args.some((argument) => argument !== DRY)) failCommand('Use: pnpm ship:site [--dry]');
	if (listUncommitted().length > 0) failCommand('Commit your changes first, so the site matches a commit.');

	const version = readVersion();
	const isDry = args.includes(DRY);
	if (!isDry) checkReleased(version);

	buildSite();
	if (isDry) printMessage('Dry run: the site is built in dist/.');
	else printMessage(pushSite(version, readCommit()) ? 'The site is on its way to Cloudflare.' : 'Already online.');
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}

// Internals
/**
 * @param {string} version
 * @returns {void}
 */
function checkReleased(version) {
	const tag = `v${version}`;
	if (!isTagOnOrigin(tag)) throw new Error(`${version} is not released yet. Run: pnpm ship`);

	runGit('fetch', '--quiet', 'origin', 'tag', tag);
	if (runGit('rev-parse', `${tag}^{commit}`) !== readCommit()) {
		throw new Error(`This is not the commit ${tag} was released from. Run: git switch --detach ${tag}`);
	}
}
