import { execFileSync } from 'node:child_process';

// Functions
/**
 * Returns what the program printed. `input` is what it reads from its standard input.
 * @param {string} program
 * @param {string[]} args
 * @param {{ input?: string, env?: Record<string, string> }} [options]
 * @returns {string}
 */
export function runProgram(program, args, { input, env } = {}) {
	try {
		return execFileSync(program, args, {
			encoding: 'utf8',
			input,
			env: { ...process.env, ...env },
			stdio: ['pipe', 'pipe', 'pipe'],
		});
	} catch (error) {
		const failure = /** @type {Error & { stderr?: string }} */ (error);
		throw new Error(`${program} ${args[0]} failed: ${failure.stderr?.trim() || failure.message}`, { cause: error });
	}
}

/**
 * @param {string} program
 * @param {string[]} args
 * @returns {boolean}
 */
export function canRunProgram(program, args) {
	try {
		runProgram(program, args);

		return true;
	} catch {
		return false; // The caller asked whether it works, so the reason is not its concern.
	}
}
