import { describe, expect, it } from 'vitest';
import type { RadioStation } from '@radio/libs/catalogue/types';
import { findNeighbour } from '@radio/libs/catalogue/parts/lists';
import { games, stations } from '@radio/libs/catalogue/parts/stations';

const [firstGame, secondGame] = games;
const ofFirst = stations.filter(({ game }) => game === firstGame);
const ofSecond = stations.filter(({ game }) => game === secondGame);

describe('what plays next', () => {
	it('stays in the game it was started from, round and round', () => {
		const last = ofFirst[ofFirst.length - 1];

		expect(findNeighbour(last, 1, firstGame, [])).toBe(ofFirst[0]);
		expect(findNeighbour(ofFirst[0], -1, firstGame, [])).toBe(last);
	});

	it('goes on to the next game when it was started from all stations', () => {
		expect(findNeighbour(ofFirst[ofFirst.length - 1], 1, 'all', [])).toBe(ofSecond[0]);
		expect(findNeighbour(stations[stations.length - 1], 1, 'all', [])).toBe(stations[0]);
	});

	it('stays in the favorites, across games', () => {
		const favorites = keysOf(ofFirst[1], ofSecond[2]);

		expect(findNeighbour(ofFirst[1], 1, 'favorites', favorites)).toBe(ofSecond[2]);
		expect(findNeighbour(ofSecond[2], 1, 'favorites', favorites)).toBe(ofFirst[1]);
	});

	it('goes on to the next favorite when the one playing just lost its heart', () => {
		const favorites = keysOf(ofFirst[0], ofSecond[2]);

		expect(findNeighbour(ofFirst[1], 1, 'favorites', favorites)).toBe(ofSecond[2]);
	});
});

function keysOf(...loved: RadioStation[]): string[] {
	return loved.map(({ key }) => key);
}
