import type { Resume } from '../types';
import { createStoredValue } from '@radio/libs/storage';

/** On: a station is where the clock says and goes round for ever. Off: it plays like a recording. */
export const liveSetting = createStoredValue('live', true, parseSwitch);

/** Plays the same station again at its end. Counts only when live is off. */
export const loopSetting = createStoredValue('loop', false, parseSwitch);

/** From 0 to 1. */
export const volumeSetting = createStoredValue('volume', 1, parseVolume);

/** The station and the place to come back to; null once the player is closed. */
export const resumeSetting = createStoredValue<Resume | null>('resume', null, parseResume);

// Internals
function parseResume(saved: unknown): Resume | null {
	if (typeof saved !== 'object' || saved === null) return null;
	if (!('key' in saved) || typeof saved.key !== 'string') return null;
	if (!('position' in saved) || typeof saved.position !== 'number') return null;

	const list = 'list' in saved && typeof saved.list === 'string' ? saved.list : 'all';

	return { key: saved.key, position: saved.position, list };
}

function parseVolume(saved: unknown): number | null {
	return typeof saved === 'number' && saved >= 0 && saved <= 1 ? saved : null; // The audio element throws on others.
}

function parseSwitch(saved: unknown): boolean | null {
	return typeof saved === 'boolean' ? saved : null;
}
