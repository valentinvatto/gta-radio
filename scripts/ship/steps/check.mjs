import { canRunProgram } from '../../shared/run.mjs';
import { isTagOnOrigin, listUncommitted, readOriginTip } from '../../shared/git.mjs';
import { didChecksPass, isGhInstalled, isLoggedIn, mayRelease } from '../parts/github.mjs';

/** @typedef {import('../types').CheckResult} CheckResult */
/** @typedef {import('../types').ShipContext} ShipContext */

// Functions
/**
 * Everything that can be known before anything is released. A hint says how to fix a failure.
 * @param {ShipContext} context
 * @returns {CheckResult[]}
 */
export function runChecks(context) {
	return [...checkCommit(context), ...checkVersion(context), ...checkGithub(context)];
}

// Internals
/**
 * @param {ShipContext} context
 * @returns {CheckResult[]}
 */
function checkCommit({ branch, commit, config: { official } }) {
	const uncommitted = listUncommitted();

	return [
		{ label: `This is the ${official} branch`, ok: branch === official, hint: `Run: git switch ${official}` },
		{
			label: 'Everything is committed',
			ok: uncommitted.length === 0,
			hint: `Commit these first:\n    ${uncommitted.slice(0, 5).join('\n    ')}`,
		},
		{
			label: `${official} is the same on GitHub`,
			ok: readOriginTip(official) === commit,
			hint: `Pull or push first: git push -u origin ${official}`,
		},
	];
}

/**
 * @param {ShipContext} context
 * @returns {CheckResult[]}
 */
function checkVersion({ version }) {
	return [
		{
			label: `${version} was not released before`,
			ok: !isTagOnOrigin(`v${version}`),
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
 * Stops at the first failure, because each check needs the one before it.
 * @param {ShipContext} context
 * @returns {CheckResult[]}
 */
function checkGithub({ repo, commit }) {
	const installed = {
		label: 'The gh command is installed',
		ok: isGhInstalled(),
		hint: 'Run: winget install GitHub.cli (or see cli.github.com), then open a new terminal.',
	};
	if (!installed.ok) return [installed];

	const loggedIn = { label: 'gh is logged in to GitHub', ok: isLoggedIn(), hint: 'Run: gh auth login' };
	if (!loggedIn.ok) return [installed, loggedIn];

	return [
		installed,
		loggedIn,
		{
			label: `You may release ${repo}`,
			ok: mayRelease(repo),
			hint: 'Ask an owner of the repo for write access.',
		},
		{
			label: "GitHub's checks passed for this commit",
			ok: didChecksPass(repo, commit),
			hint: `See https://github.com/${repo}/actions and wait for them, or fix what failed.`,
		},
	];
}
