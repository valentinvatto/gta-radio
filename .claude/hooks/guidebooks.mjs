import { readFileSync } from 'node:fs';

// Constants
// The skill that must be loaded before a file is edited, by the file's path in this repo.
const RULES = [
	{ skill: 'guidebook-tests', paths: /^tests\/|\.test\.tsx?$/ },
	{ skill: 'guidebook-web', paths: /^(src|assets|public)\/(?!.*\.test\.tsx?$)|^index\.html$/ },
	{ skill: 'guidebook-scripts', paths: /^(scripts|\.github)\// },
];

// Main
// Blocks an edit (exit code 2) until every matching skill shows up in the session's transcript.
// Lets it through when the input or the transcript cannot be read, so it never locks a session.
try {
	const input = JSON.parse(readFileSync(0, 'utf8'));
	const file = readRepoPath(String(input.tool_input?.file_path ?? input.tool_input?.notebook_path ?? ''));
	const transcript = input.transcript_path ? readFileSync(input.transcript_path, 'utf8') : null;
	if (!file || transcript === null) process.exit(0);

	const missing = RULES.filter(({ skill, paths }) => paths.test(file) && !wasLoaded(transcript, skill));
	if (missing.length === 0) process.exit(0);

	const names = missing.map(({ skill }) => `\`${skill}\``).join(' and ');
	process.stderr.write(
		`Blocked: ${file} is covered by ${names}, which this session has not loaded yet. Load it with ` +
			'the Skill tool, read the section for your task, then retry the edit.'
	);
	process.exit(2);
} catch {
	process.exit(0);
}

// Internals
/**
 * The path from the repo's root with forward slashes, or an empty string for a file outside it.
 * @param {string} file
 * @returns {string}
 */
function readRepoPath(file) {
	const root = `${(process.env.CLAUDE_PROJECT_DIR ?? process.cwd()).replaceAll('\\', '/').replace(/\/$/, '')}/`;
	const normal = file.replaceAll('\\', '/');
	if (!/^([a-z]:)?\//i.test(normal)) return normal; // Already relative

	return normal.toLowerCase().startsWith(root.toLowerCase()) ? normal.slice(root.length) : '';
}

/**
 * @param {string} transcript
 * @param {string} skill
 * @returns {boolean}
 */
function wasLoaded(transcript, skill) {
	return new RegExp(`"skill"\\s*:\\s*"(?:[\\w-]+:)?${skill}"`).test(transcript);
}
