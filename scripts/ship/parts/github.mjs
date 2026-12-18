import { canRunProgram, runProgram } from '../../shared/run.mjs';

// Functions
/** @returns {boolean} */
export function isGhInstalled() {
	return canRunProgram('gh', ['--version']);
}

/** @returns {boolean} */
export function isLoggedIn() {
	return canRunProgram('gh', ['auth', 'status', '--hostname', 'github.com']);
}

/**
 * @param {string} repo
 * @returns {boolean}
 */
export function mayRelease(repo) {
	return callApi(`repos/${repo}`).permissions?.push === true;
}

/**
 * Whether the workflows that ran for a commit all ended well. None at all counts as not passed.
 * @param {string} repo
 * @param {string} commit
 * @returns {boolean}
 */
export function didChecksPass(repo, commit) {
	/** @type {{ conclusion: string | null }[]} */
	const runs = callApi(`repos/${repo}/commits/${commit}/check-runs`).check_runs;

	return runs.length > 0 && runs.every(({ conclusion }) => conclusion === 'success' || conclusion === 'skipped');
}

// Internals
/**
 * Reads GitHub's API as the person `gh` is logged in as.
 * @param {string} path
 * @returns {any}
 */
function callApi(path) {
	return JSON.parse(runProgram('gh', ['api', path]));
}
