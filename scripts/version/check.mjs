import { printMessage } from '../shared/output.mjs';
import { readChangelogSection } from './parts/changelog.mjs';
import { listShippedChanges, readVersionAt } from './parts/changes.mjs';
import { compareVersions, nextVersion, readVersion } from './parts/versions.mjs';

// Constants
const SHOWN_FILES = 5;

// Functions
/**
 * Passes when a change to what ships has a bigger version than base, and that version has its
 * CHANGELOG.md section.
 * @param {string} base
 * @returns {void}
 */
export function checkVersion(base) {
	const version = readVersion();
	const released = readVersionAt(base);
	const order = compareVersions(version, released);
	const shipped = listShippedChanges(base);
	const suggestion = `pnpm bump ${nextVersion(released)} (or a bigger step, see Versioning in AGENTS.md)`;

	if (order < 0) throw new Error(`Version ${version} is lower than ${released} on ${base}. Run ${suggestion}.`);
	if (order === 0 && shipped.length > 0) {
		throw new Error(
			`This changes what ships (${summarizeFiles(shipped)}) but keeps ${base}'s version ${version}. Run ${suggestion}.`
		);
	}
	if (order > 0 && !readChangelogSection(version)) {
		throw new Error(
			`CHANGELOG.md has no "## ${version}" section. Set the version with pnpm bump, which writes it.`
		);
	}

	printMessage(
		order > 0
			? `Version ${version} is ready to release (${base} has ${released}).`
			: `Nothing that ships changed; the version stays ${version}.`
	);
}

// Internals
/**
 * @param {string[]} files
 * @returns {string}
 */
function summarizeFiles(files) {
	const shown = files.slice(0, SHOWN_FILES).join(', ');

	return files.length > SHOWN_FILES ? `${shown} and ${files.length - SHOWN_FILES} more` : shown;
}
