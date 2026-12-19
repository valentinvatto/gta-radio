import { describe, expect, it } from 'vitest';
import { stations } from '@radio/libs/catalogue/parts/stations';
import { matchesSearch } from '@radio/libs/catalogue/parts/search';

function search(query: string) {
	return stations.filter((station) => matchesSearch(station, query));
}

describe('searching the stations', () => {
	it('finds a station however someone types its dashes, spaces and capitals', () => {
		for (const query of ['K-DST', 'kdst', 'k dst ']) {
			expect(search(query).map(({ name }) => name)).toEqual(['K-DST']);
		}
	});

	it('finds one game without the games whose name looks like it', () => {
		const found = new Set(search('gta v').map(({ game }) => game.id));

		expect([...found]).toEqual(['gta-v']);
	});
});
