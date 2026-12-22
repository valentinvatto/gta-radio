import { runProgram } from '../../shared/run.mjs';

// Constants
// What a visitor gets is built from these. `dist/` itself is never on main, so it cannot be compared
const SHIPPED = [/^(src|public)\//, /^(index\.html|package\.json|pnpm-lock\.yaml|vite\.config\.ts)$/];

/**
 * The files that differ from base and change what a visitor gets. Counts uncommitted and new files
 * too, so it can be run before committing. CI's checkout is clean, so there it sees only the
 * branch's commits.
 * @param {string} base
 * @returns {string[]}
 */
export function listShippedChanges(base) {
	const since = runProgram('git', ['merge-base', base, 'HEAD']).trim();
	// Without renames, a file moved out of `src/` counts as gone from there. `-z` keeps names as they are
	const tracked = runProgram('git', ['diff', '--name-only', '--no-renames', '-z', since]);
	const untracked = runProgram('git', ['ls-files', '--others', '--exclude-standard', '-z']);
	const changed = `${tracked}\0${untracked}`.split('\0').filter(Boolean);

	return changed.filter((file) => SHIPPED.some((pattern) => pattern.test(file)));
}

/**
 * @param {string} ref
 * @returns {string}
 */
export function readVersionAt(ref) {
	return JSON.parse(runProgram('git', ['show', `${ref}:package.json`])).version;
}
