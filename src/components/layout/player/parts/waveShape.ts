// Constants
const LOWEST = 0.12;

/**
 * How high each bar stands, from 0 to 1. Drawn from the station's key, not from its sound: every station has
 * a shape of its own that is the same on every visit.
 */
export function buildWaveShape(key: string, bars: number): number[] {
	let seed = 2166136261;
	for (const letter of key) seed = Math.imul(seed ^ (letter.codePointAt(0) ?? 0), 16777619);

	return Array.from({ length: bars }, (_, index) => {
		// A slow swell under the noise, so loud and quiet parts follow each other like in music
		const swell = 0.6 + 0.4 * Math.sin(index / 5 + (seed % 7));

		return LOWEST + (1 - LOWEST) * swell * getNoise(seed + index);
	});
}

/** The same number between 0 and 1 for the same seed, unlike Math.random. */
function getNoise(seed: number): number {
	let mixed = Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d);
	mixed = Math.imul(mixed ^ (mixed >>> 12), 0x297a2d39);

	return ((mixed ^ (mixed >>> 15)) >>> 0) / 2 ** 32;
}
