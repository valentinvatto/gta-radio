import { execFileSync } from 'node:child_process';

/**
 * Runs a program and returns what it printed. A failure says what the program itself said. `input` is
 * what the program reads from its standard input; `env` is added to this process's own.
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
 * Whether the program runs and succeeds.
 * @param {string} program
 * @param {string[]} args
 * @returns {boolean}
 */
export function canRunProgram(program, args) {
	try {
		runProgram(program, args);

		return true;
	} catch {
		return false; // The caller asks only whether it works, not why
	}
}
