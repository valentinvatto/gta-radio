// Functions
/**
 * @param {string} message
 * @returns {void}
 */
export function printMessage(message) {
	process.stdout.write(`${message}\n`);
}

/**
 * Exits with code 1, which fails the pnpm script and the workflow that ran it.
 * @param {string} message
 * @returns {never}
 */
export function failCommand(message) {
	console.error(message);
	process.exit(1);
}
