import { canRunProgram } from '../../shared/run.mjs';
import { fetchOrigin, listUncommitted, readOriginTag, readOriginTip, readRepo } from '../parts/git.mjs';
import { isGhInstalled, isLoggedIn, mayRelease, readWorkflowResult } from '../parts/github.mjs';

/** @typedef {import('../types').CheckResult} CheckResult */
/** @typedef {import('../types').ShipContext} ShipContext */
/** @typedef {import('../types').StepName} StepName */

/**
 * Everything that can be known before anything changes. A hint says how to fix a failure.
 * @param {ShipContext} context
 * @param {StepName[]} steps
 * @returns {CheckResult[]}
 */
export function runChecks(context, steps) {
	fetchOrigin();
	if (!steps.includes('release')) return [checkCommitted(), checkReleased(context)];

	return [checkCommitted(), ...checkBranch(context), ...checkVersion(context), ...checkGithub(context)];
}

/** @returns {CheckResult} */
function checkCommitted() {
	const uncommitted = listUncommitted();

	return {
		label: 'Everything is committed',
		ok: uncommitted.length === 0,
		hint: `Commit these first:\n    ${uncommitted.slice(0, 5).join('\n    ')}`,
	};
}

/**
 * Without the release step, only what was already released may go online.
 * @param {ShipContext} context
 * @returns {CheckResult}
 */
function checkReleased({ version, commit }) {
	const tag = `v${version}`;
	const released = readOriginTag(tag);

	return {
		label: `This is the commit ${tag} was released from`,
		ok: released === commit,
		hint: released ? `Run: git switch --detach ${tag}` : `${version} is not released yet. Run: pnpm ship`,
	};
}

/**
 * The release must be exactly what is on the official branch at GitHub.
 * @param {ShipContext} context
 * @returns {CheckResult[]}
 */
function checkBranch({ branch, commit, config: { official } }) {
	return [
		{
			label: `This is the ${official} branch`,
			ok: branch === official,
			hint: `Run: git switch ${official}`,
		},
		{
			label: `This commit is the last one of ${official} on GitHub`,
			ok: readOriginTip(official) === commit,
			hint: `On ${official}, run: git pull (or git push, when your commits are not there yet)`,
		},
	];
}

/**
 * The version must be new, with notes to release it with.
 * @param {ShipContext} context
 * @returns {CheckResult[]}
 */
function checkVersion({ version }) {
	return [
		{
			label: `${version} was not released before`,
			ok: readOriginTag(`v${version}`) === '',
			hint: 'Run pnpm bump with the next version.',
		},
		{
			label: `CHANGELOG.md has notes for ${version}`,
			ok: canRunProgram(process.execPath, ['scripts/version/index.mjs', 'notes']),
			hint: 'pnpm bump writes the section.',
		},
	];
}

/**
 * Stops at the first failure of gh itself, because the other checks need it.
 * @param {ShipContext} context
 * @returns {CheckResult[]}
 */
function checkGithub({ commit, config: { official, workflow } }) {
	const installed = {
		label: 'The gh command is installed',
		ok: isGhInstalled(),
		hint: 'Run: winget install GitHub.cli (or see cli.github.com), then open a new terminal.',
	};
	if (!installed.ok) return [installed];

	const loggedIn = { label: 'gh is logged in to GitHub', ok: isLoggedIn(), hint: 'Run: gh auth login' };
	if (!loggedIn.ok) return [installed, loggedIn];

	const repo = readRepo();
	const result = readWorkflowResult(repo, { workflow, branch: official, commit });

	return [
		installed,
		loggedIn,
		{
			label: `You may release ${repo}`,
			ok: mayRelease(repo),
			hint: 'Ask an owner of the repo for write access.',
		},
		{
			label: `The checks on GitHub passed for this commit on ${official}`,
			ok: result === 'success',
			hint: result
				? `They say "${result}": wait for them, or fix what failed. See https://github.com/${repo}/actions`
				: `They never ran for it. See https://github.com/${repo}/actions`,
		},
	];
}
