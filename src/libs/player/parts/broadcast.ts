/**
 * Where a station is right now, in seconds from the start of its recording. A station never stops: it
 * goes round and round by the clock, so everyone who tunes in hears the same moment.
 */
export function getBroadcastPosition(duration: number, now: number): number {
	if (!Number.isFinite(duration) || duration <= 0) return 0; // Some browsers can't tell the length at first.

	return (now / 1000) % duration;
}
