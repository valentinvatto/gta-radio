import path from 'node:path';
import { tmpdir } from 'node:os';
import { runProgram } from './run.mjs';
import { mkdtempSync, rmSync } from 'node:fs';
import { readOriginTip, runGit } from './git.mjs';

// Constants
const BRANCH = 'dist'; // What Cloudflare Pages serves. Only this file writes to it.
const FOLDER = 'dist';

// Functions
/** @returns {void} */
export function buildSite() {
	runProgram(process.execPath, ['node_modules/vite/bin/vite.js', 'build']);
}

/**
 * Commits the built site to its own branch, on top of what is there. It goes through an index of its
 * own, so the working tree, the current branch and what is staged stay as they are.
 * @param {string} version
 * @param {string} commit The commit it was built from.
 * @returns {boolean} False when the branch already holds exactly this.
 */
export function pushSite(version, commit) {
	const parent = readOriginTip(BRANCH);
	if (parent) runGit('fetch', '--quiet', 'origin', parent);

	const tree = writeFolderTree();
	if (parent && runGit('rev-parse', `${parent}^{tree}`) === tree) return false;

	const message = `Site ${version}, built from ${commit.slice(0, 8)}`;
	const built = runGit('commit-tree', tree, '-m', message, ...(parent ? ['-p', parent] : []));
	runGit('push', '--quiet', 'origin', `${built}:refs/heads/${BRANCH}`);

	return true;
}

// Internals
/** @returns {string} */
function writeFolderTree() {
	const folder = mkdtempSync(path.join(tmpdir(), 'gta-radio-site-'));
	const env = { GIT_INDEX_FILE: path.join(folder, 'index') };
	const place = ['-C', FOLDER, `--git-dir=${path.resolve('.git')}`, '--work-tree=.', '-c', 'core.autocrlf=false'];
	try {
		runProgram('git', [...place, 'add', '--all', '--force', '.'], { env });

		return runProgram('git', [...place, 'write-tree'], { env }).trim();
	} finally {
		rmSync(folder, { recursive: true });
	}
}
