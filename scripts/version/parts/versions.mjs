import { readFileSync, writeFileSync } from 'node:fs';

// Constants
const PACKAGE = 'package.json';
const VERSION_LINE = /("version":\s*")[^"]*(")/; // The first match is the package's own version.
const VERSION_FORMAT = /^(\d+)\.(\d+)\.(\d+)$/; // A release never carries a pre-release suffix.

// Functions
/** @returns {string} */
export function readVersion() {
	return JSON.parse(readFileSync(PACKAGE, 'utf8')).version;
}

/**
 * Replaces only the version, so the file keeps its own formatting.
 * @param {string} version
 * @returns {void}
 */
export function writeVersion(version) {
	writeFileSync(PACKAGE, readFileSync(PACKAGE, 'utf8').replace(VERSION_LINE, `$1${version}$2`));
}

/**
 * @param {unknown} text
 * @returns {text is string}
 */
export function isVersion(text) {
	return typeof text === 'string' && VERSION_FORMAT.test(text);
}

/**
 * Negative when a is older than b, zero when they are equal, positive when a is newer.
 * @param {string} a
 * @param {string} b
 * @returns {number}
 */
export function compareVersions(a, b) {
	const [left, right] = [splitVersion(a), splitVersion(b)];
	const index = left.findIndex((part, i) => part !== right[i]);

	return index === -1 ? 0 : left[index] - right[index];
}

/**
 * The smallest step up, used to suggest a version.
 * @param {string} version
 * @returns {string}
 */
export function nextVersion(version) {
	const [major, minor, patch] = splitVersion(version);

	return `${major}.${minor}.${patch + 1}`;
}

// Internals
/**
 * @param {string} version
 * @returns {number[]}
 */
function splitVersion(version) {
	const match = VERSION_FORMAT.exec(version);
	if (!match) throw new Error(`"${version}" is not a major.minor.patch version.`);

	return match.slice(1).map(Number);
}
