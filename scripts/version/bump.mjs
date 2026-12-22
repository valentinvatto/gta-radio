import { printMessage } from '../shared/output.mjs';
import { hasUnreleasedNotes, releaseUnreleasedNotes } from './parts/changelog.mjs';
import { compareVersions, isVersion, nextVersion, readVersion, writeVersion } from './parts/versions.mjs';

/**
 * Sets the version and dates its changelog section. Refuses to run without notes under
 * "## Unreleased": they become the release notes.
 * @param {string | undefined} version
 * @returns {void}
 */
export function bumpVersion(version) {
	const current = readVersion();
	if (!isVersion(version)) {
		throw new Error(`Give the new version as major.minor.patch, such as pnpm bump ${nextVersion(current)}`);
	}
	if (compareVersions(version, current) <= 0) {
		throw new Error(`${version} must be bigger than the current ${current}.`);
	}
	if (!hasUnreleasedNotes()) {
		throw new Error(
			'Write what changed under "## Unreleased" in CHANGELOG.md first: it becomes the release notes.'
		);
	}

	writeVersion(version);
	releaseUnreleasedNotes(version, readToday());

	printMessage(`Grand Theft Radio is now ${version}: package.json and CHANGELOG.md updated.`);
}

/**
 * Today where the developer is, as YYYY-MM-DD. `toISOString` would give the day in UTC.
 * @returns {string}
 */
function readToday() {
	const now = new Date();
	const month = String(now.getMonth() + 1).padStart(2, '0');
	const day = String(now.getDate()).padStart(2, '0');

	return `${now.getFullYear()}-${month}-${day}`;
}
