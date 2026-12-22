import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GAMES, STATIONS, getBackgroundUrl, getLogoUrl } from '@/libs/catalogue';

describe('the catalogue', () => {
	it('gives every station a key of its own, so a press never plays another one', () => {
		const keys = STATIONS.map(({ key }) => key);

		expect(new Set(keys).size).toBe(keys.length);
	});

	it('never lists the same recording twice', () => {
		const addresses = STATIONS.map(({ streamUrl }) => streamUrl);

		expect(new Set(addresses).size).toBe(addresses.length);
	});

	it('has a picture for every station and game', () => {
		const pictures = [
			...STATIONS.map(({ coverUrl }) => coverUrl),
			...GAMES.flatMap((game) => [getLogoUrl(game), getBackgroundUrl(game)]),
		];

		const missing = pictures.filter((url) => !existsSync(`public${url}`));

		expect(missing).toEqual([]);
	});
});
