import { describe, expect, it } from 'vitest';
import { GAMES, STATIONS } from '@/libs/catalogue';
import { findNeighbour } from '@/libs/catalogue/lists';
import type { RadioStation } from '@/libs/catalogue/types';

const [firstGame, secondGame] = GAMES;
const ofFirst = STATIONS.filter(({ game }) => game === firstGame);
const ofSecond = STATIONS.filter(({ game }) => game === secondGame);

describe('what plays next', () => {
	it('stays in the game it was started from, round and round', () => {
		const last = ofFirst[ofFirst.length - 1];

		// Forward from the last, and back from the first.
		expect(findNeighbour(last, 1, firstGame, [])).toBe(ofFirst[0]);
		expect(findNeighbour(ofFirst[0], -1, firstGame, [])).toBe(last);
	});

	it('goes on to the next game when it was started from all stations', () => {
		// From one game into the next, and from the very last station to the first.
		expect(findNeighbour(ofFirst[ofFirst.length - 1], 1, 'all', [])).toBe(ofSecond[0]);
		expect(findNeighbour(STATIONS[STATIONS.length - 1], 1, 'all', [])).toBe(STATIONS[0]);
	});

	it('stays in the favorites, across games', () => {
		// Two favorites, each from another game.
		const favorites = keysOf(ofFirst[1], ofSecond[2]);

		// One leads to the other, and back.
		expect(findNeighbour(ofFirst[1], 1, 'favorites', favorites)).toBe(ofSecond[2]);
		expect(findNeighbour(ofSecond[2], 1, 'favorites', favorites)).toBe(ofFirst[1]);
	});

	it('goes on to the next favorite when the one playing just lost its heart', () => {
		// The station between them is playing, and is no favorite any more.
		const favorites = keysOf(ofFirst[0], ofSecond[2]);

		// It still knows its place, so the next one is the favorite after it.
		expect(findNeighbour(ofFirst[1], 1, 'favorites', favorites)).toBe(ofSecond[2]);
	});
});

function keysOf(...loved: RadioStation[]): string[] {
	return loved.map(({ key }) => key);
}
