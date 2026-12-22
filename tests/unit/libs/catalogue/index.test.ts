import { describe, expect, it } from 'vitest';
import { STATIONS } from '@/libs/catalogue';

describe('the catalogue', () => {
	it('gives every station a key of its own, so a click never plays another one', () => {
		const keys = STATIONS.map(({ key }) => key);

		expect(new Set(keys).size).toBe(keys.length);
	});

	it('never lists the same recording twice', () => {
		const addresses = STATIONS.map(({ streamUrl }) => streamUrl);

		expect(new Set(addresses).size).toBe(addresses.length);
	});
});
