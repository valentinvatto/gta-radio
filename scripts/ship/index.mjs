import path from 'node:path';

// Steps
import { buildSite } from './steps/build.mjs';
import { runChecks } from './steps/check.mjs';
import { makeRelease } from './steps/release.mjs';
import { pushSite } from './steps/site.mjs';

// Parts
import { failCommand, printMessage } from '../shared/output.mjs';
import { readVersion } from '../version/parts/versions.mjs';
import { readBranch, readCommit } from './parts/git.mjs';

// Settings
import config from './config.mjs';

/** @typedef {import('./types').ShipContext} ShipContext */
/** @typedef {import('./types').ShipStep} ShipStep */
/** @typedef {import('./types').StepName} StepName */

// Constants
const DRY = '--dry'; // Runs the checks and prints the plan; changes nothing
const USAGE = `Use: pnpm ship [${config.steps.join(' | ')}] [${DRY}]. With no step, all of them run in this order.`;
/** @type {Record<StepName, ShipStep>} */
const STEPS = {
	release: { plan: 'make the release and its tag on GitHub', run: makeRelease },
	site: { plan: `push the built site to the ${config.site.branch} branch`, run: pushSite },
};

// Main
process.chdir(path.resolve(import.meta.dirname, '../..')); // Paths are the repo root's
const args = process.argv.slice(2);
const named = args.filter((argument) => argument !== DRY);
const steps = config.steps.filter((step) => named.length === 0 || named.includes(step));

try {
	if (named.length > 1 || steps.length === 0) failCommand(USAGE);

	const context = { config, version: readVersion(), branch: readBranch(), commit: readCommit() };

	const from = context.branch || 'a detached HEAD';
	printMessage(`${config.releaseName} ${context.version}, from ${from} (${context.commit.slice(0, 8)})\n`);
	const results = runChecks(context, steps);
	for (const { ok, label, hint } of results) {
		printMessage(ok ? `✓ ${label}` : `✗ ${label}\n    ${hint}`);
	}
	if (results.some(({ ok }) => !ok)) {
		failCommand('\nNothing was changed: fix the lines marked ✗ first.');
	}

	if (args.includes(DRY)) {
		const plans = steps.map((step) => STEPS[step].plan).join(', then ');
		printMessage(`\nDry run: this would build ${context.version}, then ${plans}.`);
	} else {
		buildSite(context); // Before every step, because a build can fail and a release can't be undone
		printMessage('');
		for (const step of steps) printMessage(runStep(step, context));
	}
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}

/**
 * Once the release is out, a failure says how to finish instead of looking like a failed release.
 * @param {StepName} step
 * @param {ShipContext} context
 * @returns {string}
 */
function runStep(step, context) {
	try {
		return STEPS[step].run(context);
	} catch (error) {
		const isReleased = steps.indexOf(step) > steps.indexOf('release') && steps.includes('release');
		if (!isReleased) throw error;

		const reason = error instanceof Error ? error.message : String(error);
		throw new Error(
			`${context.version} is released, but not everything after it worked. Finish with: pnpm ship ${step}\n${reason}`,
			{ cause: error }
		);
	}
}
