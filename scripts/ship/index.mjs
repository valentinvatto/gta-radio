import { fileURLToPath } from 'node:url';
import config from './config.mjs';
import { runChecks } from './steps/check.mjs';
import { makeRelease } from './steps/release.mjs';
import { readVersion } from '../version/parts/versions.mjs';
import { buildSite, pushSite } from '../shared/site.mjs';
import { failCommand, printMessage } from '../shared/output.mjs';
import { readBranch, readCommit, readRepo } from '../shared/git.mjs';

// Constants
const DRY = '--dry'; // Runs the checks and prints the plan; changes nothing.
const args = process.argv.slice(2);

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
try {
	if (args.some((argument) => argument !== DRY)) failCommand('Use: pnpm ship [--dry]');

	const version = readVersion();
	const context = { config, version, repo: readRepo(), branch: readBranch(), commit: readCommit() };

	printMessage(`${config.releaseName} ${version}, from ${context.branch} (${context.commit.slice(0, 8)})\n`);
	const results = runChecks(context);
	for (const { ok, label, hint } of results) printMessage(ok ? `✓ ${label}` : `✗ ${label}\n    ${hint}`);
	if (results.some(({ ok }) => !ok)) failCommand('\nNothing was changed: fix the lines marked ✗ first.');

	if (args.includes(DRY)) {
		printMessage(`\nDry run: pnpm ship would release v${version} and push the built site to the dist branch.`);
	} else {
		buildSite(); // Before the release, because a build can fail and a release cannot be undone.
		printMessage(`\nReleased: ${makeRelease(context)}`);
		putSiteOnline(context);
	}
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}

// Internals
/**
 * The release is out by now, so a failure here says how to finish instead of looking like a failed
 * release.
 * @param {{ version: string, commit: string }} context
 * @returns {void}
 */
function putSiteOnline({ version, commit }) {
	try {
		pushSite(version, commit);
		printMessage('The site is on its way to Cloudflare.');
	} catch (error) {
		const reason = error instanceof Error ? error.message : String(error);
		failCommand(`Released, but the site is not online. Run: pnpm ship:site\n${reason}`);
	}
}
