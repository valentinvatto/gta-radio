import { createStoredValue } from '@radio/storage';

/** On: a station is where the clock says and goes round for ever. Off: it plays like a recording. */
export const liveSetting = createStoredValue('live', true, parseSwitch);

/** Plays the same station again at its end. Counts only when live is off. */
export const loopSetting = createStoredValue('loop', false, parseSwitch);

// Internals
function parseSwitch(saved: unknown): boolean | null {
	return typeof saved === 'boolean' ? saved : null;
}
