import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { runProgram } from '../../shared/run.mjs';
import { readOriginTip, runGit } from '../parts/git.mjs';

/** @typedef {import('../types').ShipContext} ShipContext */

/**
 * Commits the built site to its own branch, on top of what is there, which Cloudflare Pages then
 * serves. The working tree, the current branch and what is staged stay as they are.
 * @param {ShipContext} context
 * @returns {string}
 */
export function pushSite({ config: { site }, version, commit }) {
	const parent = readOriginTip(site.branch);
	if (parent) runGit('fetch', '--quiet', 'origin', parent);

	const tree = writeFolderTree(site.folder);
	if (parent && runGit('rev-parse', `${parent}^{tree}`) === tree) {
		return `The ${site.branch} branch already has exactly this site.`;
	}

	const message = `Site ${version}, built from ${commit.slice(0, 8)}`;
	const built = runGit('commit-tree', tree, '-m', message, ...(parent ? ['-p', parent] : []));
	runGit('push', '--quiet', 'origin', `${built}:refs/heads/${site.branch}`);

	return `The site is on the ${site.branch} branch; Cloudflare Pages puts it online in a minute or so.`;
}

/**
 * Stores a folder's files in git and returns the tree's id. It has an index of its own, so what is
 * staged stays as it is.
 * @param {string} folder
 * @returns {string}
 */
function writeFolderTree(folder) {
	const temporary = mkdtempSync(path.join(tmpdir(), 'gta-radio-site-'));
	const env = {
		GIT_DIR: runGit('rev-parse', '--absolute-git-dir'),
		GIT_WORK_TREE: path.resolve(folder),
		GIT_INDEX_FILE: path.join(temporary, 'index'),
	};
	const place = ['-C', folder, '-c', 'core.autocrlf=false']; // The files go online exactly as they were built
	try {
		runProgram('git', [...place, 'add', '--all', '--force', '.'], { env });

		return runProgram('git', [...place, 'write-tree'], { env }).trim();
	} finally {
		rmSync(temporary, { recursive: true });
	}
}
