import { runProgram } from '../../shared/run.mjs';

// Constants
const GITHUB_REMOTE = /^(?:https:\/\/(?:[^@/]+@)?|ssh:\/\/git@|git@)github\.com[/:](.+?\/.+?)(?:\.git)?\/?$/;

/**
 * Empty when HEAD is detached.
 * @returns {string}
 */
export function readBranch() {
	return runGit('branch', '--show-current');
}

/** @returns {string} */
export function readCommit() {
	return runGit('rev-parse', 'HEAD');
}

/**
 * The owner and name of the GitHub repo behind `origin`.
 * @returns {string}
 */
export function readRepo() {
	const remote = runGit('remote', 'get-url', 'origin');
	const match = GITHUB_REMOTE.exec(remote);
	if (!match) throw new Error('The origin remote is not on github.com, where releases are made.');

	return match[1];
}

/** @returns {void} */
export function fetchOrigin() {
	runGit('fetch', '--quiet', 'origin');
}

/** @returns {string[]} */
export function listUncommitted() {
	return runGit('status', '--porcelain').split('\n').filter(Boolean);
}

/**
 * The last commit of a branch, asked from origin itself; empty when it has no such branch.
 * @param {string} branch
 * @returns {string}
 */
export function readOriginTip(branch) {
	return runGit('ls-remote', 'origin', `refs/heads/${branch}`).split('\t')[0];
}

/**
 * The commit a tag points to, asked from origin itself; empty when it has no such tag.
 * @param {string} tag
 * @returns {string}
 */
export function readOriginTag(tag) {
	const ref = `refs/tags/${tag}`;
	const lines = runGit('ls-remote', 'origin', ref, `${ref}^{}`).split('\n');

	// A tag with a message of its own has a second line, and that one names the commit
	return lines[lines.length - 1].split('\t')[0];
}

/**
 * @param {...string} args
 * @returns {string}
 */
export function runGit(...args) {
	return runProgram('git', args).trimEnd();
}
