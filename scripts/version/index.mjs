import { fileURLToPath } from 'node:url';
import { bumpVersion } from './bump.mjs';
import { checkVersion } from './check.mjs';
import { printReleaseNotes } from './notes.mjs';
import { failCommand } from '../shared/output.mjs';

// Constants
const USAGE = 'Use one of: pnpm bump <version>, pnpm version:check [base branch].';
const [command, argument] = process.argv.slice(2);

process.chdir(fileURLToPath(new URL('../..', import.meta.url))); // Paths are the repo root's.

// Main
try {
	switch (command) {
		case 'bump':
			bumpVersion(argument);
			break;
		case 'check':
			checkVersion(argument ?? 'origin/main');
			break;
		case 'notes': // Used by `pnpm ship`.
			printReleaseNotes();
			break;
		default:
			failCommand(USAGE);
	}
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}
