import { describe, expect, it } from 'vitest';
import { stations } from '@radio/libs/catalogue/parts/stations';

describe('the catalogue', () => {
	it('gives every station a key of its own, so a click never plays another one', () => {
		const keys = stations.map(({ key }) => key);

		expect(new Set(keys).size).toBe(keys.length);
	});

	it('never lists the same recording twice', () => {
		const addresses = stations.map(({ streamUrl }) => streamUrl);

		expect(new Set(addresses).size).toBe(addresses.length);
	});
});
