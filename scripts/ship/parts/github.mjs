import { canRunProgram, runProgram } from '../../shared/run.mjs';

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
	const { permissions } = /** @type {{ permissions?: { push: boolean } }} */ (callApi(`repos/${repo}`));

	return permissions?.push === true;
}

/**
 * How the workflow ended for a commit on a branch, or where it is when it still runs. Null when it
 * never ran for it.
 * @param {string} repo
 * @param {{ workflow: string, branch: string, commit: string }} run
 * @returns {string | null}
 */
export function readWorkflowResult(repo, { workflow, branch, commit }) {
	const query = new URLSearchParams({ branch, head_sha: commit, event: 'push' });
	const answer = callApi(`repos/${repo}/actions/workflows/${workflow}/runs?${query}`);
	const [latest] = /** @type {{ workflow_runs: { status: string, conclusion: string | null }[] }} */ (answer)
		.workflow_runs;

	return latest ? (latest.conclusion ?? latest.status) : null;
}

/**
 * Makes the tag and the release, and returns the release's address.
 * @param {string} repo
 * @param {{ tag: string, commit: string, title: string, notes: string }} release
 * @returns {string}
 */
export function createRelease(repo, { tag, commit, title, notes }) {
	const options = [`--repo=${repo}`, `--target=${commit}`, `--title=${title}`];

	// The notes go through the standard input, so no file is written
	return runProgram('gh', ['release', 'create', tag, ...options, '--notes-file=-'], { input: notes }).trim();
}

/**
 * Reads GitHub's API as the person `gh` is logged in as.
 * @param {string} path
 * @returns {unknown}
 */
function callApi(path) {
	return JSON.parse(runProgram('gh', ['api', path]));
}
