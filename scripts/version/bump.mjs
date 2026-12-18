import { printMessage } from '../shared/output.mjs';
import { readChangelogSection, releaseUnreleasedNotes } from './parts/changelog.mjs';
import { compareVersions, isVersion, nextVersion, readVersion, writeVersion } from './parts/versions.mjs';

// Functions
/**
 * Sets the version and dates its changelog section. Refuses to run without notes under
 * "## Unreleased": they become the release notes.
 * @param {string | undefined} version
 * @returns {void}
 */
export function bumpVersion(version) {
	const current = readVersion();
	if (!isVersion(version)) {
		throw new Error(`Give the new version as major.minor.patch, e.g. pnpm bump ${nextVersion(current)}`);
	}
	if (compareVersions(version, current) <= 0) {
		throw new Error(`${version} must be bigger than the current ${current}.`);
	}
	if (!readChangelogSection('Unreleased')) {
		throw new Error(
			'Write what changed under "## Unreleased" in CHANGELOG.md first: it becomes the release notes.'
		);
	}

	writeVersion(version);
	releaseUnreleasedNotes(version, new Date().toISOString().slice(0, 10));

	printMessage(`Grand Theft Radio is now ${version}: package.json and CHANGELOG.md updated.`);
}
