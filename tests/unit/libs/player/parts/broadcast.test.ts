import { describe, expect, it } from 'vitest';
import { getBroadcastPosition } from '@radio/libs/player/parts/broadcast';

describe('where a station is right now', () => {
	it('moves with the clock', () => {
		expect(getBroadcastPosition(3600, 90_000)).toBe(90);
	});

	it('starts over when the recording ends', () => {
		expect(getBroadcastPosition(60, 60_000)).toBe(0);
		expect(getBroadcastPosition(60, 150_000)).toBe(30);
	});

	it('starts at the beginning when the browser cannot tell the length', () => {
		expect(getBroadcastPosition(Number.NaN, 90_000)).toBe(0);
		expect(getBroadcastPosition(Number.POSITIVE_INFINITY, 90_000)).toBe(0);
	});
});
