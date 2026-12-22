import path from 'node:path';
import { failCommand } from '../shared/output.mjs';
import { bumpVersion } from './bump.mjs';
import { checkVersion } from './check.mjs';
import { printReleaseNotes } from './notes.mjs';

// Constants
const USAGE = 'Use one of: pnpm bump <version>, pnpm version:check [base branch].';

// Main
process.chdir(path.resolve(import.meta.dirname, '../..')); // Paths are the repo root's
const [command, argument] = process.argv.slice(2);

try {
	switch (command) {
		case 'bump':
			bumpVersion(argument);
			break;
		case 'check':
			checkVersion(argument ?? 'origin/main');
			break;
		case 'notes': // Used by `pnpm ship`
			printReleaseNotes();
			break;
		default:
			failCommand(USAGE);
	}
} catch (error) {
	failCommand(error instanceof Error ? error.message : String(error));
}
