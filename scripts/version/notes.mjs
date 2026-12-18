import { readVersion } from './parts/versions.mjs';
import { printMessage } from '../shared/output.mjs';
import { readChangelogSection } from './parts/changelog.mjs';

// Functions
/**
 * Prints the current version's CHANGELOG.md section, which becomes the GitHub release's notes.
 * @returns {void}
 */
export function printReleaseNotes() {
	const version = readVersion();
	const notes = readChangelogSection(version);
	if (!notes) throw new Error(`CHANGELOG.md has no "## ${version}" section.`);

	printMessage(notes);
}
