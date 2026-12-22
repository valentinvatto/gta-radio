import { readFileSync, writeFileSync } from 'node:fs';

// Constants
const CHANGELOG = 'CHANGELOG.md';
const UNRELEASED_HEADING = /^## Unreleased[ \t]*(\r?\n)/m;

/**
 * The text under "## <title>", up to the next "## " heading, trimmed; empty when there is none. A
 * version's heading carries its date after the title ("## 1.0.1 - 2026-12-15").
 * @param {string} title
 * @returns {string}
 */
export function readChangelogSection(title) {
	const lines = readFileSync(CHANGELOG, 'utf8').split(/\r?\n/);
	const start = lines.findIndex((line) => line === `## ${title}` || line.startsWith(`## ${title} `));
	if (start === -1) return '';

	const rest = lines.slice(start + 1);
	const end = rest.findIndex((line) => line.startsWith('## '));

	return (end === -1 ? rest : rest.slice(0, end)).join('\n').trim();
}

/**
 * Whether something is written under "## Unreleased"; headings such as "### New" alone don't count.
 * @returns {boolean}
 */
export function hasUnreleasedNotes() {
	return readChangelogSection('Unreleased')
		.split('\n')
		.some((line) => line.trim() !== '' && !line.startsWith('#'));
}

/**
 * Moves the notes under "## Unreleased" into a dated section for the version.
 * @param {string} version
 * @param {string} date
 * @returns {void}
 */
export function releaseUnreleasedNotes(version, date) {
	const text = readFileSync(CHANGELOG, 'utf8');
	writeFileSync(CHANGELOG, text.replace(UNRELEASED_HEADING, `## Unreleased$1$1## ${version} - ${date}$1`));
}
