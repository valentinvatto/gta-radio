import { games } from './stations';
import type { RadioStation } from './types';

// Constants
const shortNames = new Set(games.map(({ shortName }) => simplify(shortName)));

// Functions
/** Finds a station by its name or game. Spaces and dashes don't count: "kdst" finds K-DST. */
export function matchesSearch({ name, game }: RadioStation, query: string): boolean {
	const wanted = simplify(query);
	if (shortNames.has(wanted)) return simplify(game.shortName) === wanted; // "GTA: VCS" also starts with "GTA V".

	return [name, game.name, game.shortName].some((text) => simplify(text).includes(wanted));
}

// Internals
function simplify(text: string): string {
	return text.toLowerCase().replaceAll(/[^\p{L}\p{N}]/gu, '');
}
